"use client";

import Link from "next/link";
import { useSearchParams, useRouter } from "next/navigation";
import { useEffect, useState, useRef, Suspense } from "react";
import { listPosts, type Post } from "@/lib/api/post";
import PostCard from "../components/PostCard";

function HomeContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const activeTag = searchParams.get("tag") ?? "";

  const [posts, setPosts] = useState<Post[]>([]);
  const [allTags, setAllTags] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [nextCursor, setNextCursor] = useState<string | null>(null);

  // Track the tag for which we've already fetched all-tags to avoid redundant calls
  const tagsFetchedRef = useRef(false);

  useEffect(() => {
    setLoading(true);
    setError(null);
    setPosts([]);
    setNextCursor(null);
    listPosts({ tag: activeTag || undefined })
      .then(({ posts: data, nextCursor: cursor }) => {
        setPosts(data);
        setNextCursor(cursor);
        if (!tagsFetchedRef.current) {
          tagsFetchedRef.current = true;
          if (!activeTag) {
            const tags = Array.from(
              new Set(
                data
                  .flatMap((p) => (p.tag ? p.tag.split(",") : []))
                  .map((tag) => tag.trim())
                  .filter(Boolean),
              ),
            );

            setAllTags(tags);
          }
        }
      })
      .catch(() => setError("โหลดโพสต์ไม่สำเร็จ"))
      .finally(() => setLoading(false));
  }, [activeTag]);

  useEffect(() => {
    if (!activeTag) return;
    listPosts({})
      .then(({ posts: data }) => {
        const tags = Array.from(
          new Set(data.map((p) => p.tag).filter(Boolean)),
        );
        setAllTags(tags);
      })
      .catch(() => {});
  }, []);

  function selectTag(tag: string) {
    tagsFetchedRef.current = false;
    const params = new URLSearchParams(searchParams.toString());
    if (tag) {
      params.set("tag", tag);
    } else {
      params.delete("tag");
    }
    router.push(`/?${params.toString()}`);
  }

  async function loadMore() {
    if (!nextCursor || loadingMore) return;
    setLoadingMore(true);
    try {
      const { posts: more, nextCursor: cursor } = await listPosts({
        tag: activeTag || undefined,
        cursor: nextCursor,
      });
      setPosts((prev) => [...prev, ...more]);
      setNextCursor(cursor);
    } catch {
      setError("โหลดเพิ่มเติมไม่สำเร็จ");
    } finally {
      setLoadingMore(false);
    }
  }

  return (
    <main className="max-w-3xl mx-auto px-4 py-10">
      <h1 className="text-2xl font-semibold text-gray-900 mb-6">
        โพสต์ทั้งหมด
      </h1>

      {allTags.length > 0 && (
        <div className="flex flex-wrap gap-2 mb-6">
          <button
            onClick={() => selectTag("")}
            className={`px-3 py-1 rounded-full text-sm border transition ${
              !activeTag
                ? "bg-primary text-white border-primary"
                : "bg-white text-gray-600 border-gray-300 hover:border-primary"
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
                  ? "bg-primary text-white border-primary"
                  : "bg-white text-gray-600 border-gray-300 hover:text-primary hover:border-primary"
              }`}
            >
              {tag}
            </button>
          ))}
        </div>
      )}

      {loading && <p className="text-gray-500 text-sm">กำลังโหลด...</p>}

      {error && (
        <p className="text-red-600 bg-red-50 rounded-lg px-4 py-3 text-sm">
          {error}
        </p>
      )}

      {!loading && !error && posts.length === 0 && (
        <p className="text-gray-500 text-sm">ไม่พบโพสต์</p>
      )}

      <div className="flex flex-col gap-4">
        {posts.map((post) => (
          <PostCard key={post.id} {...post} />
        ))}
      </div>

      {nextCursor && (
        <div className="mt-6 flex justify-center">
          <button
            onClick={loadMore}
            disabled={loadingMore}
            className="px-6 py-2 rounded-full border border-gray-300 text-sm text-gray-600 hover:border-blue-400 hover:text-blue-600 transition disabled:opacity-50"
          >
            {loadingMore ? "กำลังโหลด..." : "แสดงเพิ่มเติม"}
          </button>
        </div>
      )}
    </main>
  );
}

export default function Home() {
  return (
    <Suspense
      fallback={
        <div className="max-w-3xl mx-auto px-4 py-10">กำลังโหลด...</div>
      }
    >
      <HomeContent />
    </Suspense>
  );
}
