"use server";

import { createClient } from "@/lib/supabase/server";
import { revalidatePath } from "next/cache";

export default async function DeletePost(id: string) {
  const supabase = await createClient();

  const {
    data: { user },
    error: authError,
  } = await supabase.auth.getUser();

  if (authError || !user) {
    throw new Error("You must be logged in.");
  }

  const { data: deletedPost, error } = await supabase
    .from("posts")
    .delete()
    .eq("id", id)
    .eq("author_id", user.id)
    .select("id")
    .maybeSingle();

  if (error) throw new Error(error.message);

  if (!deletedPost) {
    throw new Error("Post not found or you cannot delete it.");
  }

  revalidatePath("/", "layout");

  return deletedPost;
}