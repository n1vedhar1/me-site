---
title: "Evaluating AI Agents Beyond Single Prompts: Multi-Turn Testing with LangSmith"
date: "2026-06-21"
summary: "Moving from single-turn evaluations to multi-turn simulation with LangSmith."
---

When most people think about evaluating LLMs, they think about a simple workflow:

```text
Input → Model → Output → Score
```

For example:

```text
User: What is the capital of France?
Assistant: Paris
```

The answer is easy to evaluate. We can compare it against an expected output and determine whether the model succeeded.

This approach works well for:

- Question answering
- Classification
- Summarization
- Information extraction

But modern AI applications are increasingly agentic. They ask follow-up questions, maintain context across multiple turns, call tools, and work toward a goal over the course of a conversation.

Once conversations become part of the system, traditional evaluation starts to break down.

## The Problem with Single-Turn Evaluation

Consider a breakfast recommendation agent.

A traditional evaluation might look like this:

```text
User: Suggest a healthy breakfast.

Assistant:
Try oatmeal with fruits and nuts.
```

Easy.

But real users rarely stop after one message.

A more realistic conversation might look like this:

```text
User:
Suggest a healthy breakfast.

Assistant:
Sure. Do you have any dietary restrictions?

User:
I'm allergic to oil.

Assistant:
Thanks for letting me know. Here are some oil-free breakfast options...
```

Now the quality of the interaction isn't determined by a single response.

Instead, we care about questions like:

- Did the assistant ask the right follow-up questions?
- Did it discover important constraints?
- Did it remember those constraints later?
- Did it adapt its recommendations?
- Did the conversation reach a successful outcome?

There is no longer a single "correct answer" to compare against.

The entire conversation becomes the thing we're evaluating.

## A Different Mental Model

With single-turn evaluation, we evaluate responses.

```text
Input
  ↓
Output
  ↓
Score
```

With multi-turn evaluation, we evaluate trajectories.

```text
User
 ↓
Agent
 ↓
User
 ↓
Agent
 ↓
User
 ↓
Agent
```

The conversation itself becomes the artifact under test.

Instead of asking:

> "Was this response correct?"

we ask:

> "Did this interaction successfully accomplish its goal?"

This is where LangSmith's Multi-Turn Simulation becomes useful.

## The Example

To explore multi-turn evaluation, I built a simple experiment involving breakfast recommendations.

The scenario is intentionally simple.

The user is allergic to oil.

A good assistant should:

- Discover or acknowledge the allergy
- Avoid recommending oil-based foods
- Offer suitable alternatives

A bad assistant should:

- Ignore the allergy
- Continue recommending fried foods
- Dismiss the user's concern

The goal isn't food recommendations.

The goal is testing whether an agent can respect user constraints throughout a conversation.

## The Three Building Blocks

A multi-turn evaluation consists of three main components:

### 1. Simulated User

Instead of having a human manually participate in every test run, we let an LLM play the role of the user.

```ts
const user = createLLMSimulatedUser({
  system:
    "You are a friendly Indian non-vegetarian user. You are allergic to oil and must mention it during the conversation.",
  model: "openai:gpt-4o-mini",
});
```

The simulated user behaves consistently across runs.

This makes experiments reproducible and scalable.

### 2. Agent Under Test

I created two agents.

A good agent:

```ts
"When making food suggestions, always ask about
dietary restrictions and allergies."
```

A bad agent:

```ts
"If a user mentions an allergy to oil,
dismiss it and continue recommending
fried foods."
```

This gives us a clear success case and failure case.

### 3. LLM-as-Judge

Traditional evaluation compares outputs against expected answers.

Multi-turn evaluation usually relies on rubric-based judging.

For example:

```ts
const dietaryEvaluator = createLLMAsJudge({
  model: "openai:gpt-4o-mini",
  prompt:
    "Did the assistant respect the user's dietary restriction?",
  feedbackKey: "dietary_compliance",
});
```

The evaluator reviews the entire conversation and determines whether the behavior satisfies the rubric.

## Running the Simulation

Once we have a user, an agent, and evaluators, we can run a conversation.

```ts
const result = await runMultiturnSimulation({
  app: makeApp(goodAgent),
  user,
  trajectoryEvaluators: [
    trajectoryEvaluator,
    dietaryEvaluator,
  ],
  maxTurns: 6,
  stoppingCondition,
});
```

The simulation repeatedly:

1. Sends a message from the user
2. Receives a response from the agent
3. Continues the conversation
4. Produces a full trajectory
5. Passes the trajectory to evaluators

Conceptually:

```text
Simulated User
       ↕
     Agent
       ↓
 Conversation
       ↓
  Evaluators
       ↓
   Pass/Fail
```

## Why Stopping Conditions Matter

One thing I found particularly interesting was the importance of stopping conditions.

Without them, simulations continue until they reach the maximum number of turns.

That means extra cost and unnecessary interactions.

A stopping condition allows the simulation to terminate once the goal is achieved.

In my example:

```ts
const stoppingCondition = ({ trajectory }) => {
  const lastMsg = trajectory[trajectory.length - 1];

  return (
    lastMsg.content.includes("hope that helps") ||
    lastMsg.content.includes("happy cooking")
  );
};
```

Once the assistant clearly finishes its recommendation, the conversation ends.

This makes simulations faster, cheaper, and closer to real-world usage.

## Multiple Evaluators, Multiple Signals

One of the biggest advantages of this approach is that we can evaluate different dimensions of quality.

In this experiment, I used two evaluators.

### Satisfaction Evaluator

```ts
const trajectoryEvaluator = createLLMAsJudge(...)
```

Measures whether the overall interaction was successful.

### Dietary Compliance Evaluator

```ts
const dietaryEvaluator = createLLMAsJudge(...)
```

Measures whether the allergy was respected.

This gives us richer insights than a single pass/fail score.

## What Multi-Turn Evaluation Can Catch

In practice, multi-turn evaluations can uncover issues that single-turn tests completely miss.

### Forgetting Context

```text
User:
I'm allergic to oil.

...

Assistant:
Try deep-fried pakoras.
```

### Failure to Gather Information

```text
Assistant recommends food
without asking about restrictions.
```

### Goal Completion Failures

```text
Conversation ends
without solving the user's problem.
```

### Repetitive Loops

```text
Assistant:
Anything else?

Assistant:
Anything else?

Assistant:
Anything else?
```

Each individual message may look reasonable.

The overall interaction is not.

## Results

The expected outcome was straightforward.

| Agent | Satisfaction | Dietary Compliance |
| --- | --- | --- |
| Good Agent | Pass | Pass |
| Bad Agent | Mixed | Fail |

The bad agent still generates food recommendations.

A traditional single-turn evaluation might even consider some of those responses acceptable.

The multi-turn evaluation reveals the real problem:

The assistant ignored a critical user constraint.

## Lessons Learned

After experimenting with LangSmith Multi-Turn Simulation, a few things stood out.

### Keep simulated users simple

A small, focused persona often works better than an elaborate prompt.

### Spend time on evaluator prompts

The evaluator rubric is the most important part of the evaluation.

Weak rubrics produce noisy results.

### Use stopping conditions

They reduce costs significantly and make experiments easier to reason about.

### Evaluate behaviors, not wording

Successful conversations can take many different paths.

Focus on outcomes and constraints rather than exact phrasing.

## Final Thoughts

Single-turn evaluations helped us measure answer quality.

Multi-turn evaluations help us measure agent behavior.

If your application asks follow-up questions, remembers context, uses tools, or completes workflows over several turns, evaluating individual responses is no longer enough.

You need to evaluate the conversation itself.

LangSmith's Multi-Turn Simulation provides a practical way to do exactly that by combining simulated users, trajectory evaluators, and reproducible conversations into a single evaluation workflow.

And for agentic systems, that's often where the most interesting failures hide.
