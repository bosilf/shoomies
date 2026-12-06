import Link from "next/link";
import Image from "next/image";
import {
  POST_CATEGORY_LABELS,
  type PostCategory,
} from "@/lib/supabase/schemas";

type PostCardProps = {
  user: {
    username: string;
  };
  post: {
    title: string;
    link: string;
    image: string | null;
    category: PostCategory;
  };
  comments: number;
};

export default function PostCard({ user, post, comments }: PostCardProps) {
  return (
    <article className="bg-white text-black p-4 aspect-3/2 grid grid-cols-2 grid-rows-[auto_1fr_auto] drop-shadow-md rounded-sm">
      <p className="text-blue-700 text-xl">
        from: {user.username}
      </p>
      <Link
        href={`/category/${post.category}`}
        className="justify-self-end text-blue-700 hover:underline"
      >
        {POST_CATEGORY_LABELS[post.category]}
      </Link>
      {post.image && (
        <Image
          src={post.image}
          alt={post.title}
          width={800}
          height={450}
          className="col-span-2 h-auto max-h-80 w-full rounded-sm object-cover"
        />
      )}
      <h2 className="col-span-2 heading m-auto">
        <Link href={post.link}>{post.title}</Link>
      </h2>
      <p>{comments} comments</p>
    </article>
  );
}
