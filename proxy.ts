import { updateSession } from "@/shared/supabase/proxy";
import { type NextRequest } from "next/server";

export async function proxy(request: NextRequest) {
  return await updateSession(request);
}

export const config = {
  matcher: [
    /*
     * Alle stier unntatt:
     * - _next/static (statiske filer)
     * - _next/image (bildeoptimereren)
     * - favicon.ico
     * - manifest.webmanifest (PWA-manifestet)
     * - bilder: .svg, .png, .jpg, .jpeg, .gif og .webp
     */
    "/((?!_next/static|_next/image|favicon.ico|manifest.webmanifest|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)",
  ],
};
