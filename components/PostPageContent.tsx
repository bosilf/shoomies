import { getSinglePost, getPostComments } from "@/lib/supabase/queries";
import { createClient } from "@/lib/supabase/server";
import { notFound } from "next/navigation";
import { connection } from "next/server";
import Post from "@/components/Post";
import SavePostButton from "@/components/SavePostButton";
import Comment from "@/components/Comment";
import CommentList from "@/components/CommentList";
import Link from "next/link";
import type { PostCategory } from "@/lib/supabase/schemas";

export default async function PostPageContent({
  category,
  slug,
}: {
  category: PostCategory;
  slug: string;
}) {
  await connection();

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  const { data, error } = await getSinglePost(supabase, slug, category);

  if (error) {
    console.error("Could not fetch post:", error.message);
    throw new Error("Could not fetch post");
  }

  if (!data) notFound();

  const { data: comments, error: commentsError } = await getPostComments(
    supabase,
    data.id,
  );

  if (commentsError) {
    console.error("Could not fetch comments:", commentsError.message);
    throw new Error("Could not fetch comments.");
  }

  const postPath = `${data.category}/${data.slug ?? slug}`;

  return (
    <main className="bg-[url(/tree-2.png)] min-h-screen bg-cover bg-repeat-y relative p-6 flex-1 flex flex-col gap-6 pb-16">
      <Link
        href="/"
        className="mx-auto w-fit rounded-sm bg-white px-4 py-2 text-black shadow-md hover:underline"
      >
        Back to posts
      </Link>
      <Post
        postId={data.id}
        post={{
          title: data.title ?? "",
          content: data.content ?? "",
          image: data.image,
          category: data.category,
        }}
        canEdit={user?.id === data.author_id}
        commentCount={comments.length}
        editHref={`/${data.slug ?? slug}/edit`}
      />
      <SavePostButton post={{
        id: data.id,
        title: data.title ?? "Untitled post",
        href: `/${postPath}`,
      }} />
      <Comment
        isLoggedIn={Boolean(user)}
        postId={data.id}
        slug={postPath}
      />
      <section>
        <ul>
          {comments.map((comment) => (
            <li key={comment.id}>
              <CommentList
                id={comment.id}
                author={comment.profiles?.username ?? "Unknown user"}
                comment={comment.content}
                canDelete={user?.id === comment.author_id}
                slug={postPath}
              />
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}
