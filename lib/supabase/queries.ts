import type { createClient as createServerClient } from "./server";
import type { PostCategory } from "./schemas";
import slugify from "slugify";

export async function getHomePosts(
  supabase: Awaited<ReturnType<typeof createServerClient>>,
  category?: PostCategory,
  signal?: AbortSignal,
) {
  let query = supabase
    .from("posts")
    .select("id, title, slug, image, category, author:profiles!posts_author_id_fkey(username), comments(count)")
    .eq("comments.status", "published")
    .order("created_at", { ascending: false, nullsFirst: false });

  if (category) query = query.eq("category", category);
  if (signal) query = query.abortSignal(signal);

  const { data, error } = await query;
  return {
    error,
    posts: (data ?? []).map((post) => ({
      id: post.id,
      title: post.title ?? "Untitled post",
      image: post.image,
      category: post.category,
      link: `/${post.category}/${post.slug ?? slugify(post.title ?? "#", { lower: true, strict: true })}`,
      comments: post.comments[0]?.count ?? 0,
      username: post.author?.username ?? "Unknown user",
    })),
  };
}

export async function getSinglePost(
  supabase: Awaited<ReturnType<typeof createServerClient>>,
  slug: string,
  category?: PostCategory,
) {
  let query = supabase
    .from("posts")
    .select("id, title, content, slug, author_id, image, category")
    .eq("slug", slug);

  if (category) {
    query = query.eq("category", category);
  }

  return await query.maybeSingle();
}

export async function getPostComments(
  supabase: Awaited<ReturnType<typeof createServerClient>>,
  postId: string,
) {
  return await supabase
    .from("comments")
    .select("id, content, author_id, created_at, profiles(username)")
    .eq("post_id", postId)
    .eq("status", "published")
    .order("created_at", { ascending: true });
}

export type HomePostType = Awaited<ReturnType<typeof getHomePosts>>["posts"][number];
