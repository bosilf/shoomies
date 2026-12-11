"use client";

import {
  createContext,
  useContext,
  useState,
  type Dispatch,
  type ReactNode,
  type SetStateAction,
} from "react";
import type { PostCategory } from "@/lib/supabase/schemas";

type AppUser = {
  id: string;
  email: string | null;
  username: string | null;
};

type SavedPost = { id: string; title: string; href: string };

type AppContextValue = {
  user: AppUser | null;
  favoriteCategory: PostCategory;
  setFavoriteCategory: Dispatch<SetStateAction<PostCategory>>;
  savedPosts: SavedPost[];
  toggleSavedPost: (post: SavedPost) => void;
};

const AppContext = createContext<AppContextValue | null>(null);

export function AppContextProvider({
  user,
  children,
}: {
  user: AppUser | null;
  children: ReactNode;
}) {
  const [favoriteCategory, setFavoriteCategory] =
    useState<PostCategory>("general");
  const [savedPosts, setSavedPosts] = useState<SavedPost[]>([]);

  function toggleSavedPost(post: SavedPost) {
    if (!user) return;

    setSavedPosts((previous) =>
      previous.some((saved) => saved.id === post.id)
        ? previous.filter((saved) => saved.id !== post.id)
        : [...previous, post],
    );
  }

  return (
    <AppContext.Provider
      value={{ user, favoriteCategory, setFavoriteCategory, savedPosts, toggleSavedPost }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useAppContext() {
  const context = useContext(AppContext);

  if (!context) {
    throw new Error("useAppContext must be used within AppContextProvider.");
  }

  return context;
}
