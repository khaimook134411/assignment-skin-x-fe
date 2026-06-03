"use client";

import Link from "next/link";
import { useSearchParams, useRouter } from "next/navigation";
import { useEffect, useState, useRef, Suspense } from "react";
import { listPosts, type Post } from "@/lib/api/post";
import PostCard from "../components/PostCard";
import { PostCardSkeleton } from "../components/Skeleton";
import ChipButton from "../components/ChipButton";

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
      <h1 className="text-2xl font-semibold text-gray-900 mb-6">Posts</h1>

      {allTags.length > 0 && (
        <div className="flex flex-wrap gap-2 mb-6">
          <ChipButton
            label="All"
            state={!activeTag ? "active" : "standard"}
            onClick={() => selectTag("")}
          />
          {allTags.map((tag) => (
            <ChipButton
              key={tag}
              label={tag}
              state={activeTag === tag ? "active" : "standard"}
              onClick={() => selectTag(tag)}
            />
          ))}
        </div>
      )}

      {error && (
        <p className="text-red-600 bg-red-50 rounded-lg px-4 py-3 text-sm">
          {error}
        </p>
      )}

      {!loading && !error && posts.length === 0 && (
        <p className="text-gray-500 text-sm">No posts found</p>
      )}

      <div className="flex flex-col gap-4">
        {loading
          ? Array.from({ length: 5 }).map((_, i) => (
              <PostCardSkeleton key={i} />
            ))
          : posts.map((post) => <PostCard key={post.id} {...post} />)}
      </div>

      {nextCursor && (
        <div className="mt-6 flex justify-center">
          <button
            onClick={loadMore}
            disabled={loadingMore}
            className="px-6 py-2 rounded-full border border-gray-300 text-sm text-gray-600 hover:border-primary hover:text-primary transition disabled:opacity-50"
          >
            {loadingMore ? "Loading..." : "Show more"}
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
        <div className="max-w-3xl mx-auto px-4 py-10 flex flex-col gap-4">
          {Array.from({ length: 5 }).map((_, i) => (
            <PostCardSkeleton key={i} />
          ))}
        </div>
      }
    >
      <HomeContent />
    </Suspense>
  );
}
