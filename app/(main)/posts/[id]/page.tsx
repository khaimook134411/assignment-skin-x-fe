"use client";

import Link from "next/link";
import { use, useEffect, useState } from "react";
import { getPost, type Post } from "@/lib/api/post";
import { IconChevronLeft } from "@tabler/icons-react";
import { formatDate } from "@/lib/utils";
import { PostPageSkeleton } from "@/app/components/Skeleton";

export default function PostPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const [post, setPost] = useState<Post | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const tags = post?.tag ? post.tag.split(",").map((t) => t.trim()) : [];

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
        className="inline-flex items-center gap-1 text-sm text-primary hover:text-gray-500 mb-6 transition"
      >
        <IconChevronLeft /> Back
      </Link>

      {loading && <PostPageSkeleton />}

      {error && (
        <p className="text-red-600 bg-red-50 rounded-lg px-4 py-3 text-sm">
          {error}
        </p>
      )}

      {post && (
        <article>
          <h1 className="text-2xl font-semibold text-gray-900">{post.title}</h1>
          <span className="text-xs text-gray-400">
            {formatDate(post.createdAt)}
          </span>
          <div className="flex items-center gap-3 mt-2 mb-6">
            {tags.length > 0 &&
              tags.map((tag) => (
                <span className="shrink-0 px-3 py-1 rounded-full bg-primary/20 text-primary text-sm font-medium">
                  {tag}
                </span>
              ))}
          </div>

          <div
            className="post-content text-gray-800 leading-relaxed border-t border-primary/50 pt-6"
            dangerouslySetInnerHTML={{ __html: post.content }}
          />
        </article>
      )}
    </main>
  );
}
