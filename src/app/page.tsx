import Link from "next/link";
import { getAllPosts } from "@/lib/posts";

const contributions = [
  {
    name: "codemancers/rapidfire",
    description: "Ruby gem for building dynamic surveys in Rails. Added support for per-attempt results and cleaned up legacy Rails version checks.",
    href: "https://github.com/codemancers/rapidfire",
  },
];

export default function Home() {
  const posts = getAllPosts().slice(0, 3);

  return (
    <div className="relative mx-auto w-full max-w-2xl px-6 py-20 sm:pl-16">
      {/* signature: a single connecting line runs behind every section, */}
      {/* each heading a node on it — the shape of a small pipeline */}
      <div
        className="absolute top-24 bottom-20 left-6 hidden w-px bg-line sm:block"
        aria-hidden
      >
        <div className="draw-in h-full w-px bg-accent/40" />
      </div>

      <header className="fade-up">
        <h1 className="font-display text-3xl font-semibold tracking-tight">Nived Hari</h1>
        <p className="mt-3 max-w-md text-ink-soft">
          Software developer working in Rails and JavaScript, building AI-powered
          tools with LangChain and LangGraph.
        </p>
      </header>

      <section
        className="fade-up relative mt-16 rounded-lg border border-line bg-surface p-6 shadow-[0_1px_0_rgba(43,38,32,0.04)]"
        style={{ animationDelay: "0.1s" }}
      >
        <span
          className="absolute top-8 -left-[45px] hidden h-2.5 w-2.5 rounded-full border-2 border-accent bg-bg sm:block"
          aria-hidden
        />
        <h2 className="font-display text-lg font-semibold">Writing</h2>
        <ul className="mt-4 space-y-4">
          {posts.map((post) => (
            <li key={post.slug}>
              <Link
                href={`/writing/${post.slug}`}
                className="font-medium underline decoration-accent underline-offset-4"
              >
                {post.title}
              </Link>
              <p className="mt-1 text-sm text-ink-soft">{post.summary}</p>
            </li>
          ))}
        </ul>
        <Link
          href="/writing"
          className="mt-5 inline-block font-meta text-sm text-ink-soft underline decoration-accent underline-offset-4 hover:text-ink"
        >
          All posts →
        </Link>
      </section>

      <section
        className="fade-up relative mt-8 rounded-lg border border-line bg-surface p-6 shadow-[0_1px_0_rgba(43,38,32,0.04)]"
        style={{ animationDelay: "0.2s" }}
      >
        <span
          className="absolute top-8 -left-[45px] hidden h-2.5 w-2.5 rounded-full border-2 border-accent bg-bg sm:block"
          aria-hidden
        />
        <h2 className="font-display text-lg font-semibold">Open Source</h2>
        <ul className="mt-4 space-y-4">
          {contributions.map((c) => (
            <li key={c.name}>
              <a
                href={c.href}
                target="_blank"
                rel="noreferrer"
                className="font-medium underline decoration-accent underline-offset-4"
              >
                {c.name}
              </a>
              <p className="mt-1 text-sm text-ink-soft">{c.description}</p>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
