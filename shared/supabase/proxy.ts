import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";
import { publicEnv } from "@/shared/lib/env";

// Fornyer bare innloggingssesjonen. Besøkende sendes aldri til innlogging
// (AD-2, AR-2): sider som krever innlogging, sjekker det selv.
export async function updateSession(request: NextRequest) {
  let supabaseResponse = NextResponse.next({
    request,
  });

  // En ny klient for hver forespørsel, aldri en global variabel (Fluid compute
  // på Vercel deler prosessen mellom forespørsler).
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

  // Ingen kode mellom createServerClient og getClaims(), og getClaims() må
  // ikke fjernes: uten den fornyes ikke sesjonen, og brukere kan bli logget ut
  // tilfeldig (advarselen fra Supabase sin startpakke).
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

  // `supabaseResponse` må returneres som den er, med informasjonskapslene
  // setAll har satt. Et nytt svar fra NextResponse.next() må få `request` og
  // kopiere kapslene over, ellers kommer nettleseren og serveren ut av takt, og
  // sesjonen kan avsluttes for tidlig.
  return supabaseResponse;
}
