"use client";

import { useEffect, useState } from "react";
import PostCard from "@/components/cards/PostCard";
import LoginForm from "@/components/auth/LoginForm";
import { useAppContext } from "@/components/contexts/AppContext";
import { createClient } from "@/lib/supabase/client";
import { getHomePosts, type HomePostType } from "@/lib/supabase/queries";
import {
  POST_CATEGORIES,
  POST_CATEGORY_LABELS,
  postCategorySchema,
  type PostCategory,
} from "@/lib/supabase/schemas";

export default function HomeContent({
  posts,
  loadError,
}: {
  posts: HomePostType[];
  loadError?: string;
}) {
  const { user, favoriteCategory, setFavoriteCategory } = useAppContext();
  function updateFavoriteCategory(value: string) {
    const parsedCategory = postCategorySchema.safeParse(value);

    if (parsedCategory.success) {
      setFavoriteCategory(parsedCategory.data);
    }
  }

  return (
    <main className="bg-[url(/tree-2.png)] min-h-screen bg-cover bg-repeat-y relative p-6 flex-1 pb-16">
      {!user ? (
        <section className="mx-auto mb-8 max-w-lg rounded bg-white p-6 text-black shadow">
          <h1 className="heading mb-4 text-center">Log in</h1>
          <LoginForm />
        </section>
      ) : (
        <section className="mx-auto mb-8 max-w-lg rounded bg-white p-6 text-black shadow">
          <h1 className="heading mb-4 text-center">
            Welcome, {user.username ?? user.email}
          </h1>
          <label className="mb-2 block" htmlFor="favorite-category">
            Your favorite category
          </label>
          <select
            className="w-full rounded border border-gray-400 bg-white p-2"
            id="favorite-category"
            value={favoriteCategory}
            onChange={(event) =>
              updateFavoriteCategory(event.currentTarget.value)
            }
          >
            {POST_CATEGORIES.map((category) => (
              <option key={category} value={category}>
                {POST_CATEGORY_LABELS[category]}
              </option>
            ))}
          </select>
        </section>
      )}
      <div className="max-w-150 m-auto">

      {user ? (
        <CategoryFeed key={favoriteCategory} category={favoriteCategory} />
      ) : (
        <PostFeed posts={posts} error={loadError} />
      )}
      </div>
    </main>
  );
}

function CategoryFeed({ category }: { category: PostCategory }) {
  const [result, setResult] = useState<Awaited<ReturnType<typeof getHomePosts>>>();

  useEffect(() => {
    const request = new AbortController();
    void getHomePosts(createClient(), category, request.signal).then((response) => {
      if (!request.signal.aborted) setResult(response);
    });
    return () => request.abort();
  }, [category]);

  if (!result) return <p role="status" className="text-center text-white">Loading posts…</p>;

  return (
    <PostFeed
      posts={result.posts}
      error={result.error ? "Could not load posts." : undefined}
      emptyMessage={`No ${POST_CATEGORY_LABELS[category].toLowerCase()} posts found.`}
    />
  );
}

function PostFeed({ posts, error, emptyMessage = "No posts found." }: {
  posts: HomePostType[];
  error?: string;
  emptyMessage?: string;
}) {
  if (error) return <p role="alert" className="text-center text-white">{error}</p>;
  if (!posts.length) return <p className="text-center text-white">{emptyMessage}</p>;

  return (
        <ul className="flex flex-col gap-6">
          {posts.map((post, index) => (
            <li
              className="relative h-full w-full odd:rotate-2 even:-rotate-1 origin-top-center"
              key={post.id}
            >
              <div
                className={`${index % 2 === 0 ? "bg-radial from-red-400 from-40% to-fuchsia-700 mx-[48%]" : "mx-[47.5%] bg-radial from-green-400 from-40% to-green-800"} drop-shadow-sm/50 absolute inset-x-0 top-2 aspect-square rounded-full z-40`}
              />
              <PostCard
                post={{
                  title: post.title,
                  image: post.image,
                  category: post.category,
                  link: post.link,
                }}
                comments={post.comments}
                user={{
                  username: post.username,
                }}
              />
            </li>
          ))}
        </ul>
  );
}
