import Image from "next/image";
import Link from "next/link";
import DeletePostButton from "@/components/DeletePostButton";
import {
  POST_CATEGORY_LABELS,
  type PostCategory,
} from "@/lib/supabase/schemas";

export default function Post({
  post,
  canEdit,
  commentCount,
  editHref,
  postId,
}: {
  post: {
    title: string;
    content: string;
    image: string | null;
    category: PostCategory;
  };
  canEdit: boolean;
  commentCount: number;
  editHref: string;
  postId: string;
}) {
  return (
    <article className="bg-white max-w-250 w-full mx-auto m-3 text-black p-4 px-8 grid grid-cols-2 grid-rows-[auto_1fr_auto] drop-shadow-md rounded-sm">
      <h2 className="col-span-2 heading m-auto">{post.title}</h2>
      <Link
        href={`/category/${post.category}`}
        className="col-span-2 text-blue-700 hover:underline"
      >
        Category: {POST_CATEGORY_LABELS[post.category]}
      </Link>
      {post.image && (
        <Image
          loading="eager"
          src={post.image}
          alt={post.title}
          width={1200}
          height={800}
          className="col-span-2 h-auto max-h-[60vh] w-full rounded-sm object-contain"
        />
      )}
      <p className="col-span-2">{post.content}</p>
      <p>{commentCount} comments</p>
      {canEdit && (
        <div className="flex gap-4 ml-auto">
          <Link className="cursor-pointer hover:underline" href={editHref}>
            Edit
          </Link>
          <DeletePostButton postId={postId} />
        </div>
      )}
    </article>
  );
}
