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

type AppContextValue = {
  user: AppUser | null;
  favoriteCategory: PostCategory;
  setFavoriteCategory: Dispatch<SetStateAction<PostCategory>>;
  savedPostIds: ReadonlySet<string>;
  toggleSavedPost: (postId: string) => void;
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
  const [savedPostIds, setSavedPostIds] = useState<Set<string>>(() => new Set());

  function toggleSavedPost(postId: string) {
    if (!user) return;

    setSavedPostIds((previous) => {
      const next = new Set(previous);
      if (next.has(postId)) next.delete(postId);
      else next.add(postId);
      return next;
    });
  }

  return (
    <AppContext.Provider
      value={{ user, favoriteCategory, setFavoriteCategory, savedPostIds, toggleSavedPost }}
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
