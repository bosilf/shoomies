"use client";

import Link from "next/link";
import { useAppContext } from "@/components/contexts/AppContext";

export default function SavePostButton({ postId }: { postId: string }) {
  const { user, savedPostIds, toggleSavedPost } = useAppContext();
  const className = "mx-auto w-fit rounded bg-white px-4 py-2 text-black shadow hover:underline";

  if (!user) {
    return <Link href="/auth/login" className={className}>Log in to save this post</Link>;
  }

  return (
    <button type="button" className={className} onClick={() => toggleSavedPost(postId)}>
      {savedPostIds.has(postId) ? "Unsave post" : "Save post"}
    </button>
  );
}
