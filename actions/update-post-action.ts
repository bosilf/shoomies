"use server";

import { createClient } from "@/lib/supabase/server";
import { getPostImageExtension } from "@/lib/supabase/post-images";
import { postSchema } from "@/lib/supabase/schemas";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

export default async function UpdatePost(formData: FormData) {
  const slug = formData.get("slug");
  if (typeof slug !== "string" || !slug) {
    throw new Error("Invalid post.");
  }

  const parsedData = postSchema.safeParse({
    category: formData.get("category") ?? undefined,
    title: formData.get("title"),
    content: formData.get("content"),
  });

  if (!parsedData.success) {
    throw new Error(parsedData.error.issues[0]?.message ?? "Invalid post.");
  }

  const imageValue = formData.get("image");
  if (typeof imageValue === "string") {
    throw new Error("Invalid image file.");
  }

  const imageFile = imageValue && imageValue.size > 0 ? imageValue : null;
  const imageExtension = imageFile
    ? getPostImageExtension(imageFile)
    : undefined;

  const supabase = await createClient();
  const {
    data: { user },
    error: authError,
  } = await supabase.auth.getUser();

  if (authError || !user) {
    throw new Error("You must be logged in to edit a post.");
  }

  const { data: existingPost, error: existingPostError } = await supabase
    .from("posts")
    .select("id, image")
    .eq("slug", slug)
    .eq("author_id", user.id)
    .maybeSingle();

  if (existingPostError) {
    console.error("Could not load post for editing:", existingPostError.message);
    throw new Error("Could not load post for editing.");
  }

  if (!existingPost) {
    throw new Error("Post not found or you do not have permission to edit it.");
  }

  let imagePath: string | null = null;
  let imageUrl: string | null = null;

  if (imageFile && imageExtension) {
    imagePath = `${user.id}/${crypto.randomUUID()}.${imageExtension}`;

    const { error: uploadError } = await supabase.storage
      .from("post-images")
      .upload(imagePath, imageFile, {
        contentType: imageFile.type,
        upsert: false,
      });

    if (uploadError) {
      console.error("Could not upload replacement post image:", uploadError.message);
      throw new Error("Could not upload the replacement image.");
    }

    imageUrl = supabase.storage.from("post-images").getPublicUrl(imagePath)
      .data.publicUrl;
  }

  const updatedFields = imageUrl
    ? { ...parsedData.data, image: imageUrl }
    : parsedData.data;
  const { data: updatedPost, error } = await supabase
    .from("posts")
    .update(updatedFields)
    .eq("id", existingPost.id)
    .eq("author_id", user.id)
    .select("slug, category")
    .maybeSingle();

  if (error || !updatedPost) {
    if (error) {
      console.error("Could not update post:", error.message);
    }

    if (imagePath) {
      const { error: cleanupError } = await supabase.storage
        .from("post-images")
        .remove([imagePath]);

      if (cleanupError) {
        console.error(
          "Could not clean up replacement post image:",
          cleanupError.message,
        );
      }
    }

    if (!error) {
      throw new Error("Post not found or you do not have permission to edit it.");
    }

    throw new Error("Could not save your changes.");
  }

  if (!updatedPost.slug) {
    throw new Error("Could not determine the updated post URL.");
  }

  if (imageUrl && existingPost.image) {
    const marker = "__post_image_prefix_marker__";
    const storagePrefix = supabase.storage
      .from("post-images")
      .getPublicUrl(marker)
      .data.publicUrl.slice(0, -marker.length);

    if (existingPost.image.startsWith(storagePrefix)) {
      const oldImagePath = existingPost.image.slice(storagePrefix.length);

      if (oldImagePath.startsWith(`${user.id}/`)) {
        const { error: removeError } = await supabase.storage
          .from("post-images")
          .remove([oldImagePath]);

        if (removeError) {
          console.error("Could not remove replaced post image:", removeError.message);
        }
      }
    }
  }

  revalidatePath("/");
  redirect(`/${updatedPost.category}/${updatedPost.slug}`);
}
