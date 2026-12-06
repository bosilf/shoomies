import PostPageContent from "@/components/PostPageContent";
import { postCategorySchema } from "@/lib/supabase/schemas";
import { notFound } from "next/navigation";
import { Suspense } from "react";

export default function CategoryPostPage({
  params,
}: {
  params: Promise<{
    slug: string;
    postSlug: string;
  }>;
}) {
  return (
    <Suspense
      fallback={
        <main className="min-h-screen bg-amber-500 p-6 text-center">
          Loading post...
        </main>
      }
    >
      <CategoryPostContent params={params} />
    </Suspense>
  );
}

async function CategoryPostContent({
  params,
}: {
  params: Promise<{
    slug: string;
    postSlug: string;
  }>;
}) {
  const { slug: categorySlug, postSlug } = await params;
  const parsedCategory = postCategorySchema.safeParse(categorySlug);

  if (!parsedCategory.success) {
    notFound();
  }

  return <PostPageContent category={parsedCategory.data} slug={postSlug} />;
}
