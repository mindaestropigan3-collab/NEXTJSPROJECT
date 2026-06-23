"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

type Post = { id: string; title: string; content?: string | null };

export default function PostItem({ post }: { post: Post }) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  async function handleDelete() {
    if (!confirm("Delete this post?")) return;
    setLoading(true);
    await fetch(`/api/posts/${post.id}`, { method: "DELETE" });
    setLoading(false);
    router.refresh();
  }

  return (
    <li className="border p-4 rounded">
      <h2 className="font-medium">{post.title}</h2>
      <p className="text-sm text-zinc-700 mt-2">{post.content}</p>
      <div className="mt-3">
        <button
          className="px-3 py-1 bg-white border rounded"
          onClick={handleDelete}
          disabled={loading}
        >
          {loading ? "Deleting..." : "Delete"}
        </button>
      </div>
    </li>
  );
}
