"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function AddPostPage() {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    await fetch("/api/posts", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title, content }),
    });
    setLoading(false);
    router.push("/posts");
  }

  return (
    <div className="flex flex-col gap-6">
      <h1 className="text-2xl font-semibold">Create Post</h1>
      <form onSubmit={handleSubmit} className="flex flex-col gap-4 max-w-2xl">
        <label className="flex flex-col gap-1">
          <span>Title</span>
          <input
            className="border rounded px-3 py-2"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
        </label>

        <label className="flex flex-col gap-1">
          <span>Content</span>
          <textarea
            className="border rounded px-3 py-2 h-40"
            value={content}
            onChange={(e) => setContent(e.target.value)}
          />
        </label>

        <button
          type="submit"
          className="bg-black text-white px-4 py-2 rounded"
          disabled={loading}
        >
          {loading ? "Adding..." : "Add Post"}
        </button>
      </form>
    </div>
  );
}
