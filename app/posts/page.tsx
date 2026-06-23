import prisma from "../lib/prisma";
import Image from "next/image";
import PostItem from "./PostItem";

type Post = { id: string; title: string; content?: string | null; published?: boolean };

export default async function PostsPage() {
  const posts: Post[] = await prisma.post.findMany({ where: { published: true }, orderBy: { id: "asc" } });

  return (
    <div className="flex flex-col gap-6">
      <h1 className="text-2xl font-semibold">Posts</h1>

      {posts.length === 0 ? (
        <div className="text-zinc-600">No published posts found.</div>
      ) : (
        <ul className="flex flex-col gap-4">
          {posts.map((p: Post) => (
            <PostItem key={p.id} post={p} />
          ))}
        </ul>
      )}
    </div>
  );
}
