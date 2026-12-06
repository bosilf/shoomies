import UpdatePostForm from "./form";
import { getSinglePost } from "@/lib/supabase/queries";
import { createClient } from "@/lib/supabase/server";
import { connection } from "next/server";
import { notFound, redirect } from "next/navigation";
import Link from "next/link";
import { Suspense } from "react";

type EditPostPageProps = {
  params: Promise<{
    slug: string;
  }>;
};

export default function EditPostPage({ params }: EditPostPageProps) {
  return (
    <Suspense
      fallback={
        <main className="min-h-screen bg-amber-500 p-6 text-center">
          Loading post editor...
        </main>
      }
    >
      <EditPostContent params={params} />
    </Suspense>
  );
}

async function EditPostContent({ params }: EditPostPageProps) {
  const { slug } = await params;
  await connection();

  const supabase = await createClient();
  const {
    data: { user },
    error: authError,
  } = await supabase.auth.getUser();

  if (authError && authError.name !== "AuthSessionMissingError") {
    console.error("Could not verify post editor:", authError.message);
    throw new Error("Could not verify post editor.");
  }

  if (!user) {
    redirect("/auth/login");
  }

  const { data: post, error } = await getSinglePost(supabase, slug);

  if (error) {
    console.error("Could not fetch post for editing:", error.message);
    throw new Error("Could not load post for editing.");
  }

  if (!post || post.author_id !== user.id) {
    notFound();
  }

  return (
    <main className="bg-[url(/tree-2.png)] min-h-screen bg-cover bg-repeat-y relative p-6 flex-1 flex flex-col gap-6 pb-16">
      <Link
        href={`/${slug}`}
        className="mx-auto w-fit rounded-sm bg-white px-4 py-2 text-black shadow-md hover:underline"
      >
        Cancel
      </Link>
      <section className="bg-white max-w-250 w-full mx-auto m-3 text-black p-4 px-8 drop-shadow-md rounded-sm">
        <h1 className="heading mb-4 text-center">Edit post</h1>
        <UpdatePostForm
          slug={slug}
          title={post.title ?? ""}
          content={post.content ?? ""}
          image={post.image}
          category={post.category}
        />
      </section>
    </main>
  );
}
