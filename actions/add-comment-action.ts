"use server";

import { commentSchema } from "@/lib/supabase/schemas";
import { createClient } from "@/lib/supabase/server";
import { revalidatePath } from "next/cache";

export default async function AddCommentAction(
postId: string,
slug: string,
formData: FormData,
) {
const parsedData = commentSchema.safeParse({
  content: formData.get("content"),
});

if (!parsedData.success) {
  throw new Error(parsedData.error.issues[0]?.message ?? "Invalid comment.");
}

const supabase = await createClient();
const {
  data: { user },
  error: authError,
} = await supabase.auth.getUser();

if (authError || !user) {
  throw new Error("You must be logged in to comment.");
}

const { error } = await supabase.from("comments").insert({
  post_id: postId,
  author_id: user.id,
  content: parsedData.data.content,
  status: "published",
});

if (error) {
  console.error("Could not add comment:", error.message);
  throw new Error("Could not add comment.");
}

revalidatePath(`/${slug}`);
}