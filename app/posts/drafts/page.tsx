"use client";

import { useEffect, useState } from "react";

type Post = { id: string; title: string; content?: string | null; published?: boolean };

export default function DraftsPage() {
  const [drafts, setDrafts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(false);

  async function fetchDrafts() {
    const res = await fetch(`/api/posts?published=false`);
    const data = await res.json();
    setDrafts(data || []);
  }

  useEffect(() => {
    fetchDrafts();
  }, []);

  async function publish(id: string) {
    setLoading(true);
    await fetch(`/api/posts/publish`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id }),
    });
    await fetchDrafts();
    setLoading(false);
  }

  async function deletePost(id: string) {
    if (!confirm("Delete this draft?")) return;
    setLoading(true);
    await fetch(`/api/posts/${id}`, { method: "DELETE" });
    await fetchDrafts();
    setLoading(false);
  }

  return (
    <div className="flex flex-col gap-6">
      <h1 className="text-2xl font-semibold">Drafts</h1>
      {drafts.length === 0 ? (
        <div className="text-zinc-600">No drafts found.</div>
      ) : (
        <ul className="flex flex-col gap-4">
          {drafts.map((d: Post) => (
            <li key={d.id} className="border p-4 rounded">
              <h2 className="font-medium">{d.title}</h2>
              <p className="text-sm text-zinc-700 mt-2">{d.content}</p>
              <div className="mt-3 flex gap-2">
                <button
                  className="px-3 py-1 bg-white border rounded"
                  onClick={() => publish(d.id)}
                  disabled={loading}
                >
                  Publish
                </button>
                <button
                  className="px-3 py-1 bg-white border rounded"
                  onClick={() => deletePost(d.id)}
                  disabled={loading}
                >
                  Delete
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
