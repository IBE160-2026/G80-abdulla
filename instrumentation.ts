// Next.js kjører register() én gang når serveren starter. Importen validerer
// Supabase-variablene, og serverEnv() validerer KI-variablene, så en feil i
// .env stopper oppstarten i stedet for å dukke opp ved første forespørsel.
//
// `next dev` avslutter selv når register() kaster, men `next start` skriver
// bare feilen og kjører videre, slik at hver side svarer 500 (W2 i spec-en for
// Story 1.1, prøvd 2026-11-29). Derfor avslutter vi prosessen selv i
// Node-kjøretiden, med bare meldingen fra env.ts, som navngir variablene uten
// verdiene. Edge-kjøretiden har ikke `process.exit` og kaster feilen videre.
//
// Node-koden står i en egen gren med `process.env.NEXT_RUNTIME === "nodejs"`,
// som Next bytter ut med en fast verdi når koden bygges. Da fjernes grenen fra
// Edge-utgaven, og bygget advarer ikke om `process.exit`.
export async function register() {
  if (process.env.NEXT_RUNTIME === "nodejs") {
    try {
      const { serverEnv } = await import("@/shared/lib/env");
      serverEnv();
    } catch (error) {
      console.error(error instanceof Error ? error.message : String(error));
      process.exit(1);
    }
    return;
  }

  const { serverEnv } = await import("@/shared/lib/env");
  serverEnv();
}
