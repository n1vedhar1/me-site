import type { Metadata } from "next";
import { getAllPosts, getPost } from "@/lib/posts";

export function generateStaticParams() {
  return getAllPosts().map((post) => ({ slug: post.slug }));
}

export async function generateMetadata(props: PageProps<"/writing/[slug]">): Promise<Metadata> {
  const { slug } = await props.params;
  const post = getAllPosts().find((candidate) => candidate.slug === slug);

  return {
    title: post?.title ?? "Writing",
    description: post?.summary,
  };
}

export default async function PostPage(props: PageProps<"/writing/[slug]">) {
  const { slug } = await props.params;
  const post = await getPost(slug);

  return (
    <article className="mx-auto w-full max-w-2xl px-6 py-20">
      <h1 className="font-display text-2xl font-semibold tracking-tight">{post.title}</h1>
      <p className="mt-2 font-meta text-xs text-ink-soft">{post.date}</p>
      <div
        className="prose-content mt-8 space-y-4 leading-relaxed text-ink
        [&_a]:text-accent [&_a]:underline
        [&_h2]:mt-8 [&_h2]:font-display [&_h2]:text-xl [&_h2]:font-semibold
        [&_h3]:mt-6 [&_h3]:font-display [&_h3]:text-lg [&_h3]:font-semibold
        [&_h4]:mt-4 [&_h4]:font-display [&_h4]:text-base [&_h4]:font-semibold
        [&_blockquote]:border-l-2 [&_blockquote]:border-accent [&_blockquote]:pl-4 [&_blockquote]:italic [&_blockquote]:text-ink-soft
        [&_code]:rounded [&_code]:bg-surface [&_code]:px-1 [&_code]:py-0.5 [&_code]:font-meta [&_code]:text-[0.9em]
        [&_pre]:overflow-x-auto [&_pre]:rounded-lg [&_pre]:border [&_pre]:border-line [&_pre]:bg-surface [&_pre]:p-4 [&_pre]:font-meta [&_pre]:text-sm [&_pre_code]:bg-transparent [&_pre_code]:p-0
        [&_table]:w-full [&_table]:border-collapse [&_table]:text-sm
        [&_th]:border-b [&_th]:border-line [&_th]:py-2 [&_th]:text-left [&_th]:font-display
        [&_td]:border-b [&_td]:border-line [&_td]:py-2
        [&_ul]:list-disc [&_ul]:pl-5 [&_li]:mt-1
        [&_img]:my-6 [&_img]:w-full [&_img]:rounded-lg [&_img]:border [&_img]:border-line"
        dangerouslySetInnerHTML={{ __html: post.contentHtml }}
      />
    </article>
  );
}
