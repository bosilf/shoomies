import Menu from "@/components/menus/Menu";
import { AppContextProvider } from "@/components/contexts/AppContext";
import { createClient } from "@/lib/supabase/server";
import { getRequestUser } from "@/lib/supabase/request-user";
import { connection } from "next/server";
import slugify from "slugify";

export default async function Layout({
  children,
}: {
  children: React.ReactNode;
}) {
  await connection();

  const {
    data: { user },
    error: authError,
  } = await getRequestUser();

  if (authError && authError.name !== "AuthSessionMissingError") {
    console.error("Could not load signed-in user:", authError.message);
    throw new Error("Could not load profile menu.");
  }

  let username: string | null = null;
  let posts: { id: string; title: string; href: string }[] = [];
  if (user) {
    const supabase = await createClient();
    const { data: profile, error } = await supabase
      .from("profiles")
      .select("username")
      .eq("id", user.id)
      .maybeSingle();

    if (error) {
      console.error("Could not load profile username:", error.message);
      throw new Error("Could not load profile menu.");
    }

    const metadataUsername = user.user_metadata.username;
    username =
      profile?.username ??
      (typeof metadataUsername === "string" ? metadataUsername : null);

    const { data: userPosts, error: postsError } = await supabase
      .from("posts")
      .select("id, title, slug, category")
      .eq("author_id", user.id);

    if (postsError) {
      console.error("Could not load user's posts:", postsError.message);
      throw new Error("Could not load profile menu.");
    }

    posts = userPosts.map((post) => ({
      id: post.id,
      title: post.title ?? "Untitled post",
      href: `/${post.category}/${post.slug ?? slugify(post.title ?? "#", { lower: true, strict: true })}`,
    }));
  }

  return (
    <div className="flex flex-col min-h-screen overflow-hidden">
      <AppContextProvider
        key={user?.id ?? "signed-out"}
        user={
          user
            ? {
                id: user.id,
                email: user.email ?? null,
                username,
              }
            : null
        }
      >
        <Menu username={username} posts={posts} isLoggedIn={Boolean(user)} />
        {children}
      </AppContextProvider>
    </div>
  );
}
