import { createServerClient } from "@supabase/ssr";
import { Database } from "@/lib/supabase/database.types";
import { cookies } from "next/headers";

export const createClient = async () => {
  const cookiesStore = await cookies();
  return createServerClient<Database>(
    process.env.NEXT_PUBLIC_SUPABASE_URL as string,
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY as string,
    {
      cookies: {
        getAll() {
          return cookiesStore.getAll()
        },
        setAll(cookiesToSet) {
          try {
            cookiesToSet.forEach(({name, value, options}) => 
            cookiesStore.set(name, value, options))
          } catch {}
        }
      }
    }
  )
}