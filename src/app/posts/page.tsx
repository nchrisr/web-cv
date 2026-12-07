import type { Metadata } from "next";
import { PostList } from "@/components/site/posts";
import { PageShell } from "@/components/site/shell";

export const metadata: Metadata = { title: "Posts" };

export default function Posts() {
  return (
    <PageShell
      href="/posts"
      title="Posts"
      intro="Writing and content, grouped by what it's about."
    >
      <PostList />
    </PageShell>
  );
}
