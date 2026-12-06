"use client";

import { useState, type FormEvent } from "react";
import { toast } from "sonner";
import CreatePost from "@/actions/create-post-action";
import { POST_CATEGORIES, POST_CATEGORY_LABELS } from "@/lib/supabase/schemas";

export default function Form() {
  const [isPending, setIsPending] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);
    setIsPending(true);

    try {
      await CreatePost(formData);
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : "Could not create the post.",
      );
    } finally {
      setIsPending(false);
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="flex p-6
     text-black bg-amber-50 rounded-xl flex-col"
    >
      <label htmlFor="category">Category</label>
      <select
        id="category"
        name="category"
        defaultValue="general"
        required
        className="bg-blue-50 p-2 rounded-sm mb-5"
      >
        {POST_CATEGORIES.map((category) => (
          <option key={category} value={category}>
            {POST_CATEGORY_LABELS[category]}
          </option>
        ))}
      </select>
      <label htmlFor="title">Add a title:</label>
      <input
        id="title"
        name="title"
        className="bg-blue-50 p-2 rounded-sm mb-5"
        type="text"
        minLength={3}
        maxLength={150}
        required
      />

      <label htmlFor="content">Add content</label>
      <textarea
        id="content"
        name="content"
        className="bg-blue-50 p-2 rounded-sm mb-5"
        required
      />

      <label htmlFor="image">Add an image</label>
      <input
        name="image"
        className="bg-white p-2 w-fit cursor-pointer text-black rounded-xl"
        id="image"
        accept="image/jpeg,image/png,image/webp,image/gif"
        type="file"
      />

      <button
        type="submit"
        disabled={isPending}
        className="group mt-4 bg-blue-500 text-white p-2 rounded-sm flex items-center justify-center gap-2 disabled:opacity-50"
      >
        {isPending ? "Creating..." : "Create post"}
        <span className="group-hover:rotate-360 transform transition-all duration-300">
          +
        </span>
      </button>
    </form>
  );
}
