import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";
import { publicEnv } from "@/shared/lib/env";
import type { Database } from "./types";

/**
 * Serverklienten med brukerens sesjon fra informasjonskapslene. Lag en ny
 * klient i hver funksjon som bruker den, aldri en global variabel (Fluid
 * compute på Vercel deler prosessen mellom forespørsler).
 */
export async function createClient() {
  const cookieStore = await cookies();

  // Med Database-typen gir .select(REPORT_COLUMNS) riktig radtype.
  return createServerClient<Database>(
    publicEnv.NEXT_PUBLIC_SUPABASE_URL,
    publicEnv.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY,
    {
      cookies: {
        getAll() {
          return cookieStore.getAll();
        },
        setAll(cookiesToSet) {
          try {
            cookiesToSet.forEach(({ name, value, options }) =>
              cookieStore.set(name, value, options),
            );
          } catch {
            // setAll ble kalt fra en Server Component, som ikke kan sette
            // informasjonskapsler. Det går bra, fordi proxy.ts fornyer sesjonen.
          }
        },
      },
    },
  );
}
