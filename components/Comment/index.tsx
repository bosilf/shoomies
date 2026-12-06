import CommentForm from "./form";
import Link from "next/link";

export default function Comment({
  isLoggedIn,
  postId,
  slug,
}: {
  isLoggedIn: boolean;
  postId: string;
  slug: string;
}) {
  return (
    <div className="bg-white text-black p-4 grid-rows-[auto_1fr_auto] drop-shadow-md rounded-sm">
      {isLoggedIn ? (
        <CommentForm postId={postId} slug={slug} />
      ) : (
        <p className="p-4">
          <Link className="underline" href="/auth/login">
            Sign in
          </Link>{" "}
          to add a comment.
        </p>
      )}
    </div>
  );
}
