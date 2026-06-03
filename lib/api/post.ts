import apiClient from "../apiClient";

export interface Post {
  id: string;
  title: string;
  content: string;
  tag: string;
  createdAt: string;
  updatedAt: string;
}

export interface ListPostsResponse {
  data: Post[];
  nextCursor?: string | null;
}

interface listPostParams {
  limit?: number;
  cursor?: string;
  tag?: string;
}

export async function listPosts(
  params: listPostParams
): Promise<{ posts: Post[]; nextCursor: string | null }> {
  const { data } = await apiClient.get<ListPostsResponse>(`/posts`, { params });
  return { posts: data.data, nextCursor: data.nextCursor ?? null };
}

export async function getPost(id: string): Promise<Post> {
  const { data } = await apiClient.get<Post>(`/posts/${id}`);
  return data;
}
