"use server";

import { createClient } from "@/lib/supabase/server";
import { revalidatePath } from "next/cache";

export default async function DeleteCommentAction(
  commentId: string,
  slug: string,
) {
  const supabase = await createClient();
  const {
    data: { user },
    error: authError,
  } = await supabase.auth.getUser();

  if (authError || !user) {
    throw new Error("You must be logged in to delete a comment.");
  }

  const { data: deletedComment, error } = await supabase
    .from("comments")
    .delete()
    .eq("id", commentId)
    .eq("author_id", user.id)
    .select("id")
    .maybeSingle();

  if (error) {
    console.error("Could not delete comment:", error.message);
    throw new Error("Could not delete comment.");
  }

  if (!deletedComment) {
    throw new Error("Comment not found or you cannot delete it.");
  }

  revalidatePath(`/${slug}`);
}