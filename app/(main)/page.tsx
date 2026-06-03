"use client";

import Link from "next/link";
import { useSearchParams, useRouter } from "next/navigation";
import { useEffect, useState, Suspense } from "react";
import { listPosts, type Post } from "@/lib/api/post";

function HomeContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const activeTag = searchParams.get("tag") ?? "";

  const [posts, setPosts] = useState<Post[]>([]);
  const [allTags, setAllTags] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    setLoading(true);
    setError(null);
    listPosts({ tag: activeTag || undefined })
      .then((data) => {
        setPosts(data);
        if (!activeTag) {
          const tags = Array.from(new Set(data.map((p) => p.tag).filter(Boolean)));
          setAllTags(tags);
        }
      })
      .catch(() => setError("โหลดโพสต์ไม่สำเร็จ"))
      .finally(() => setLoading(false));
  }, [activeTag]);

  useEffect(() => {
    if (!activeTag) return;
    listPosts({})
      .then((data) => {
        const tags = Array.from(new Set(data.map((p) => p.tag).filter(Boolean)));
        setAllTags(tags);
      })
      .catch(() => {});
  }, []);

  function selectTag(tag: string) {
    const params = new URLSearchParams(searchParams.toString());
    if (tag) {
      params.set("tag", tag);
    } else {
      params.delete("tag");
    }
    router.push(`/?${params.toString()}`);
  }

  return (
    <main className="max-w-3xl mx-auto px-4 py-10">
      <h1 className="text-2xl font-semibold text-gray-900 mb-6">โพสต์ทั้งหมด</h1>

      {allTags.length > 0 && (
        <div className="flex flex-wrap gap-2 mb-6">
          <button
            onClick={() => selectTag("")}
            className={`px-3 py-1 rounded-full text-sm border transition ${
              !activeTag
                ? "bg-blue-600 text-white border-blue-600"
                : "bg-white text-gray-600 border-gray-300 hover:border-blue-400"
            }`}
          >
            ทั้งหมด
          </button>
          {allTags.map((tag) => (
            <button
              key={tag}
              onClick={() => selectTag(tag)}
              className={`px-3 py-1 rounded-full text-sm border transition ${
                activeTag === tag
                  ? "bg-blue-600 text-white border-blue-600"
                  : "bg-white text-gray-600 border-gray-300 hover:border-blue-400"
              }`}
            >
              {tag}
            </button>
          ))}
        </div>
      )}

      {loading && (
        <p className="text-gray-500 text-sm">กำลังโหลด...</p>
      )}

      {error && (
        <p className="text-red-600 bg-red-50 rounded-lg px-4 py-3 text-sm">{error}</p>
      )}

      {!loading && !error && posts.length === 0 && (
        <p className="text-gray-500 text-sm">ไม่พบโพสต์</p>
      )}

      <div className="flex flex-col gap-4">
        {posts.map((post) => (
          <Link
            key={post.id}
            href={`/posts/${post.id}`}
            className="block bg-white rounded-2xl border border-gray-200 shadow-sm px-6 py-5 hover:border-blue-400 hover:shadow-md transition"
          >
            <div className="flex items-start justify-between gap-4">
              <h2 className="text-base font-medium text-gray-900 leading-snug">
                {post.title}
              </h2>
              {post.tag && (
                <span className="shrink-0 px-2.5 py-0.5 rounded-full bg-blue-50 text-blue-700 text-xs font-medium">
                  {post.tag}
                </span>
              )}
            </div>
            <p className="mt-1 text-xs text-gray-400">
              {new Date(post.createdAt).toLocaleDateString("th-TH", {
                year: "numeric",
                month: "long",
                day: "numeric",
              })}
            </p>
          </Link>
        ))}
      </div>
    </main>
  );
}

export default function Home() {
  return (
    <Suspense fallback={<div className="max-w-3xl mx-auto px-4 py-10">กำลังโหลด...</div>}>
      <HomeContent />
    </Suspense>
  );
}
