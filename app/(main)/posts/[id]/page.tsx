"use client";

import Link from "next/link";
import { use, useEffect, useState } from "react";
import { getPost, type Post } from "@/lib/api/post";

export default function PostPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const [post, setPost] = useState<Post | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    getPost(id)
      .then(setPost)
      .catch(() => setError("โหลดโพสต์ไม่สำเร็จ"))
      .finally(() => setLoading(false));
  }, [id]);

  return (
    <main className="max-w-3xl mx-auto px-4 py-10">
      <Link
        href="/"
        className="inline-flex items-center gap-1 text-sm text-gray-500 hover:text-blue-600 mb-6 transition"
      >
        ← กลับหน้าหลัก
      </Link>

      {loading && <p className="text-gray-500 text-sm">กำลังโหลด...</p>}

      {error && (
        <p className="text-red-600 bg-red-50 rounded-lg px-4 py-3 text-sm">
          {error}
        </p>
      )}

      {post && (
        <article>
          <div className="flex items-center gap-3 mb-2">
            {post.tag && (
              <span className="px-2.5 py-0.5 rounded-full bg-blue-50 text-blue-700 text-xs font-medium">
                {post.tag}
              </span>
            )}
            <span className="text-xs text-gray-400">
              {new Date(post.createdAt).toLocaleDateString("th-TH", {
                year: "numeric",
                month: "long",
                day: "numeric",
              })}
            </span>
          </div>

          <h1 className="text-2xl font-semibold text-gray-900 mb-6">
            {post.title}
          </h1>

          <div
            className="post-content text-gray-800 leading-relaxed"
            dangerouslySetInnerHTML={{ __html: post.content }}
          />
        </article>
      )}
    </main>
  );
}
