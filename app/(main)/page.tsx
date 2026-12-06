import HomeContent from "@/components/HomeContent";
import { createClient } from "@/lib/supabase/server";
import { getRequestUser } from "@/lib/supabase/request-user";
import { connection } from "next/server";
import { getHomePosts } from "@/lib/supabase/queries";

export default async function Page() {
  await connection();

  const { data: { user } } = await getRequestUser();
  if (user) return <HomeContent posts={[]} />;

  const { posts, error } = await getHomePosts(await createClient());
  if (error) {
    console.error("Could not load posts:", error.message);
    return <HomeContent posts={[]} loadError="Could not load posts." />;
  }

  return <HomeContent posts={posts} />;
}
