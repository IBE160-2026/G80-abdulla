import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";
import { publicEnv } from "@/shared/lib/env";

// Fornyer bare innloggingssesjonen. Besøkende sendes aldri til innlogging
// (AD-2, AR-2): sider som krever innlogging, sjekker det selv.
export async function updateSession(request: NextRequest) {
  let supabaseResponse = NextResponse.next({
    request,
  });

  // With Fluid compute, don't put this client in a global environment
  // variable. Always create a new one on each request.
  const supabase = createServerClient(
    publicEnv.NEXT_PUBLIC_SUPABASE_URL,
    publicEnv.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY,
    {
      cookies: {
        getAll() {
          return request.cookies.getAll();
        },
        setAll(cookiesToSet) {
          cookiesToSet.forEach(({ name, value }) =>
            request.cookies.set(name, value),
          );
          supabaseResponse = NextResponse.next({
            request,
          });
          cookiesToSet.forEach(({ name, value, options }) =>
            supabaseResponse.cookies.set(name, value, options),
          );
        },
      },
    },
  );

  // Do not run code between createServerClient and
  // supabase.auth.getClaims(). A simple mistake could make it very hard to debug
  // issues with users being randomly logged out.

  // IMPORTANT: If you remove getClaims() and you use server-side rendering
  // with the Supabase client, your users may be randomly logged out.
  //
  // `getClaims` gir `AuthError` som data, også når nøklene (JWKS) ikke kan
  // hentes: nettverksfeil, 5xx og ugyldig JSON kom som data da det ble prøvd
  // mot den ekte klienten 2026-11-29. Bare sjeldne feil som ikke er Auth-feil,
  // kaster. Proxyen fornyer bare sesjonen og avgjør aldri tilgang (AR-2), og et
  // kast her ville gitt 500 på hver forespørsel, også for besøkende. Derfor
  // står forsvaret (beslutningen 2026-11-29): feilen logges, og forespørselen
  // går videre uten fornyelse.
  // Bare feilnavnet logges, aldri meldingen, som kan ha med verdier fra kapselen.
  try {
    await supabase.auth.getClaims();
  } catch (error) {
    const name = error instanceof Error ? error.name : "ukjent";
    console.error(`Kunne ikke fornye sesjonen (${name}).`);
  }

  // IMPORTANT: You *must* return the supabaseResponse object as it is.
  // If you're creating a new response object with NextResponse.next() make sure to:
  // 1. Pass the request in it, like so:
  //    const myNewResponse = NextResponse.next({ request })
  // 2. Copy over the cookies, like so:
  //    myNewResponse.cookies.setAll(supabaseResponse.cookies.getAll())
  // 3. Change the myNewResponse object to fit your needs, but avoid changing
  //    the cookies!
  // 4. Finally:
  //    return myNewResponse
  // If this is not done, you may be causing the browser and server to go out
  // of sync and terminate the user's session prematurely!

  return supabaseResponse;
}
