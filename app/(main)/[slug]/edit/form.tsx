"use client";

import UpdatePost from "@/actions/update-post-action";
import Image from "next/image";
import { useState, type FormEvent } from "react";
import { toast } from "sonner";
import {
  POST_CATEGORIES,
  POST_CATEGORY_LABELS,
  type PostCategory,
} from "@/lib/supabase/schemas";

export default function UpdatePostForm({
  slug,
  title,
  content,
  image,
  category,
}: {
  slug: string;
  title: string;
  content: string;
  image: string | null;
  category: PostCategory;
}) {
  const [isPending, setIsPending] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);
    setIsPending(true);

    try {
      await UpdatePost(formData);
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : "Could not save your changes.",
      );
    } finally {
      setIsPending(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
      <input type="hidden" name="slug" value={slug} />
      <label htmlFor="category">Category</label>
      <select
        id="category"
        name="category"
        defaultValue={category}
        required
        className="rounded-sm bg-blue-50 p-2"
      >
        {POST_CATEGORIES.map((postCategory) => (
          <option key={postCategory} value={postCategory}>
            {POST_CATEGORY_LABELS[postCategory]}
          </option>
        ))}
      </select>
      <label htmlFor="title">Title</label>
      <input
        id="title"
        name="title"
        type="text"
        minLength={3}
        maxLength={150}
        defaultValue={title}
        required
        className="rounded-sm bg-blue-50 p-2"
      />
      <label htmlFor="content">Content</label>
      <textarea
        id="content"
        name="content"
        defaultValue={content}
        required
        className="min-h-48 rounded-sm bg-blue-50 p-2"
      />
      {image && (
        <Image
          src={image}
          alt={`Current image for ${title}`}
          width={800}
          height={600}
          className="max-h-80 w-full rounded-sm object-contain"
        />
      )}
      <label htmlFor="image">
        {image ? "Replace image (optional)" : "Add an image (optional)"}
      </label>
      <input
        id="image"
        name="image"
        type="file"
        accept="image/jpeg,image/png,image/webp,image/gif"
        className="rounded-sm bg-blue-50 p-2"
      />
      <p className="text-sm">
        {image
          ? "Leave empty to keep the current image."
          : "Choose a JPEG, PNG, WebP, or GIF image."}{" "}
        Images must be 5 MB or smaller.
      </p>
      <button
        type="submit"
        disabled={isPending}
        className="cursor-pointer rounded-sm bg-blue-500 p-2 text-white disabled:opacity-50"
      >
        {isPending ? "Saving..." : "Save changes"}
      </button>
    </form>
  );
}
