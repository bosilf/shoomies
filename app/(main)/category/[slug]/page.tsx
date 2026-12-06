import Link from "next/link";
import PostCard from "@/components/cards/PostCard";
import { createClient } from "@/lib/supabase/server";
import {
  POST_CATEGORY_LABELS,
  postCategorySchema,
} from "@/lib/supabase/schemas";
import { connection } from "next/server";
import { notFound } from "next/navigation";
import { getHomePosts } from "@/lib/supabase/queries";
import { Suspense } from "react";

type CategoryPageProps = {
  params: Promise<{
    slug: string;
  }>;
};

export default function CategoryPage({ params }: CategoryPageProps) {
  return (
    <Suspense
      fallback={
        <main className="min-h-screen bg-amber-500 p-6 text-center">
          Loading category...
        </main>
      }
    >
      <CategoryContent params={params} />
    </Suspense>
  );
}

async function CategoryContent({ params }: CategoryPageProps) {
  const { slug } = await params;
  const parsedCategory = postCategorySchema.safeParse(slug);

  if (!parsedCategory.success) {
    notFound();
  }

  const category = parsedCategory.data;
  await connection();

  const supabase = await createClient();
  const { posts, error } = await getHomePosts(supabase, category);

  if (error) {
    console.error("Could not load category posts:", error.message);
    throw new Error("Could not load category posts.");
  }

  return (
    <main className="bg-[url(/tree-2.png)] min-h-screen bg-cover bg-repeat-y relative p-6 flex-1 pb-16">
      <Link
        href="/"
        className="mx-auto mb-6 block w-fit rounded-sm bg-white px-4 py-2 text-black shadow-md hover:underline"
      >
        Back to posts
      </Link>
      <h1 className="heading mb-6 text-center">
        {POST_CATEGORY_LABELS[category]} posts
      </h1>
      {posts.length ? (
        <ul className="flex flex-col gap-6">
          {posts.map((post) => (
            <li
              className="relative h-full w-full odd:rotate-2 even:-rotate-1 origin-top-center"
              key={post.id}
            >
              <PostCard
                post={post}
                comments={post.comments}
                user={{ username: post.username }}
              />
            </li>
          ))}
        </ul>
      ) : (
        <p className="text-center text-white">
          No {POST_CATEGORY_LABELS[category].toLowerCase()} posts yet.
        </p>
      )}
    </main>
  );
}
