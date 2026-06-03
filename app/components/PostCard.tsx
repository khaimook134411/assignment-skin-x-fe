import { Post } from "@/lib/api/post";
import Link from "next/dist/client/link";

export default function PostCard(post: Post) {
  const tags = post.tag
    .split(",")
    .map((t) => t.trim())
    .filter(Boolean);
  return (
    <Link
      key={post.id}
      href={`/posts/${post.id}`}
      className="block bg-white rounded-2xl border border-gray-200 shadow-sm px-6 py-5 hover:border-primary hover:shadow-md transition"
    >
      <div className="flex items-start justify-between gap-4">
        <p className="text-2xl font-semibold text-gray-900 leading-snug">
          {post.title}
        </p>
      </div>
      <p className="mt-1 text-xs text-gray-400">
        {new Date(post.createdAt).toLocaleDateString("th-TH", {
          year: "numeric",
          month: "long",
          day: "numeric",
        })}
      </p>
      <div className="mt-3 flex flex-wrap gap-2">
        {tags.length > 0 &&
          tags.map((tag) => (
            <span className="shrink-0 px-3 py-1 rounded-full bg-primary/20 text-primary text-sm font-medium">
              {tag}
            </span>
          ))}
      </div>
    </Link>
  );
}
