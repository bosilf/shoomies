"use client";

import { useTransition } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import DeletePost from "@/actions/delete-post-action";

export default function DeletePostButton({ postId }: { postId: string }) {
  const router = useRouter();
  const [pending, startTransition] = useTransition();

  function handleDelete() {
    if (!window.confirm("Delete this post? This cannot be undone.")) return;

    startTransition(async () => {
      try {
        await DeletePost(postId);
        router.replace("/");
      } catch {
        toast.error("Could not delete the post.");
      }
    });
  }

  return (
    <button
      type="button"
      className="cursor-pointer hover:underline"
      disabled={pending}
      onClick={handleDelete}
    >
      {pending ? "Deleting…" : "Delete"}
    </button>
  );
}
