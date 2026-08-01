import Link from "next/link";
import { getAllPosts } from "@/lib/posts";

export default function WritingPage() {
  const posts = getAllPosts();

  return (
    <div className="mx-auto w-full max-w-2xl px-6 py-20">
      <h1 className="font-display text-2xl font-semibold tracking-tight">Writing</h1>
      <ul className="mt-8 divide-y divide-line border-t border-line">
        {posts.map((post) => (
          <li key={post.slug} className="py-5">
            <Link
              href={`/writing/${post.slug}`}
              className="font-display font-medium underline decoration-accent underline-offset-4"
            >
              {post.title}
            </Link>
            <p className="mt-1 font-meta text-xs text-ink-soft">{post.date}</p>
            <p className="mt-1 text-sm text-ink-soft">{post.summary}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}
