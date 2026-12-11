"use client";

import Link from "next/link";
import { useAppContext } from "@/components/contexts/AppContext";

export default function SavePostButton({ post }: {
  post: { id: string; title: string; href: string };
}) {
  const { user, savedPosts, toggleSavedPost } = useAppContext();
  const className = "mx-auto w-fit rounded bg-white px-4 py-2 text-black shadow hover:underline";

  if (!user) {
    return <Link href="/auth/login" className={className}>Log in to save this post</Link>;
  }

  return (
    <button type="button" className={className} onClick={() => toggleSavedPost(post)}>
      {savedPosts.some((saved) => saved.id === post.id) ? "Unsave post" : "Save post"}
    </button>
  );
}
