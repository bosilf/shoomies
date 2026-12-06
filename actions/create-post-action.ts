"use server";

import { createClient } from "@/lib/supabase/server";
import { getPostImageExtension } from "@/lib/supabase/post-images";
import { postSchema } from "@/lib/supabase/schemas";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import slugify from "slugify";

export default async function CreatePost(formData: FormData) {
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
    throw new Error("You must be logged in to create a post.");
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
      console.error("Could not upload post image:", uploadError.message);
      throw new Error("Could not upload the post image.");
    }

    imageUrl = supabase.storage.from("post-images").getPublicUrl(imagePath)
      .data.publicUrl;
  }

  const slug = slugify(parsedData.data.title, { lower: true, strict: true });
  const { data: createdPost, error } = await supabase
    .from("posts")
    .insert({
      ...parsedData.data,
      slug,
      author_id: user.id,
      image: imageUrl,
    })
    .select("slug")
    .single();

  if (error) {
    console.error("Could not create post:", error.message);

    if (imagePath) {
      const { error: cleanupError } = await supabase.storage
        .from("post-images")
        .remove([imagePath]);

      if (cleanupError) {
        console.error("Could not clean up post image:", cleanupError.message);
      }
    }

    throw new Error("Could not create the post.");
  }

  if (!createdPost.slug) {
    throw new Error("Could not determine the new post URL.");
  }

  revalidatePath("/");
  redirect(`/${parsedData.data.category}/${createdPost.slug}`);
}