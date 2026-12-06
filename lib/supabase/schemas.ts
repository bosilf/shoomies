import { z } from "zod";

export const POST_CATEGORIES = ["general", "news", "discussion"] as const;
export type PostCategory = (typeof POST_CATEGORIES)[number];
export const POST_CATEGORY_LABELS: Record<PostCategory, string> = {
  general: "General",
  news: "News",
  discussion: "Discussion",
};

export const postCategorySchema = z.enum(POST_CATEGORIES);

export const postSchema = z.object({
  category: postCategorySchema.default("general"),
  title: z
    .string()
    .trim()
    .min(3, "Title must contain at least 3 characters")
    .max(150, "Title must contain at most 150 characters"),

  content: z
    .string()
    .trim()
    .min(1, "Content is required"),
});

export const commentSchema = z.object({
  content: z.string()
    .trim()
    .min(1, "Comment is required"),
})

