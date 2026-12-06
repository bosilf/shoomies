import Link from "next/link";
import { connection } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { POST_CATEGORIES, POST_CATEGORY_LABELS } from "@/lib/supabase/schemas";

export default async function CategoriesPage() {
  await connection();
  const supabase = await createClient();
  const counts = await Promise.all(
    POST_CATEGORIES.map(async (category) => {
      const { count, error } = await supabase
        .from("posts")
        .select("id", { count: "exact", head: true })
        .eq("category", category);

      return error ? null : count;
    }),
  );

  return (
    <main className="flex-1 bg-[url(/tree-2.png)] bg-cover p-6 pb-24">
      <section className="mx-auto max-w-3xl rounded bg-white p-6 text-black shadow">
        <h1 className="heading mb-6">Categories</h1>
        <ul className="grid gap-3 sm:grid-cols-3">
          {POST_CATEGORIES.map((category, index) => (
            <li key={category}>
              <Link
                href={`/category/${category}`}
                className="block rounded border border-stone-300 p-4 hover:bg-stone-100"
              >
                <span className="block font-semibold">{POST_CATEGORY_LABELS[category]}</span>
                {counts[index] !== null && <span>{counts[index]} posts</span>}
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}
