import { getSinglePost } from "@/lib/supabase/queries";
import { createClient } from "@/lib/supabase/server";
import { connection } from "next/server";
import { notFound, redirect } from "next/navigation";
import { Suspense } from "react";

export default function LegacyPostPage({
  params,
}: {
  params: Promise<{
    slug: string;
  }>;
}) {
  return (
    <Suspense
      fallback={
        <main className="min-h-screen bg-amber-500 p-6 text-center">
          Loading post...
        </main>
      }
    >
      <RedirectLegacyPost params={params} />
    </Suspense>
  );
}

async function RedirectLegacyPost({
  params,
}: {
  params: Promise<{
    slug: string;
  }>;
}): Promise<never> {
  const { slug } = await params;
  await connection();

  const supabase = await createClient();
  const { data: post, error } = await getSinglePost(supabase, slug);

  if (error) {
    console.error("Could not fetch post:", error.message);
    throw new Error("Could not fetch post.");
  }

  if (!post) notFound();

  return redirect(`/${post.category}/${post.slug ?? slug}`);
}
