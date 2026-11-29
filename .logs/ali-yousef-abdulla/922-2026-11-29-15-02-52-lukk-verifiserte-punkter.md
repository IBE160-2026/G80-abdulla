# Lukk verifiserte punkter i issues.md

## 2026-11-29 kl. 15:02 — Ali Yousef Abdulla

### Oppgave
Prosjekteieren ba meg fullføre de 60 åpne punktene i `issues.md`. Jeg sorterte dem i fem grupper (bare eieren kan, beslutninger fra eieren, kan verifiseres, kan gjøres, blandet) og sa rett ut at ikke alle kan fullføres. Eieren valgte «verifiser og lukk med bevis» (16 punkter) og «dokumenter og små kodeendringer» (10 punkter). Denne økta tar den første gruppen.

### Plan
- Kjøre en kontroll for hvert av de 16 punktene, og bare krysse av der kontrollen viser at punktet er løst. Står det fortsatt, får det en notis med det jeg fant.
- Branch `chore/lukk-verifiserte-punkter`. Ingen kodeendring.

### Resultat
- **Lukket (14):** manifestet (CDP `Page.getAppManifest` og `Page.getInstallabilityErrors` mot demoen: ingen feil), første `test:unit`-kjøring, kjøretiden for `npm test` (godtatt), `db reset` med `ETIMEDOUT`, tidsavbruddet i rapport 1-testen, filvelgeren i kjerneflyten, Impeccable-kroken på Windows, prosessregelen for tester (nå skrevet i steg 4 i `docs/coaching-plan.md`), KI-setningen under beskrivelsen, `response_format: json_object`, spec-rekonsilieringen for `reasoning_effort`, bildene i den lokale bucketen, `sign_in_sign_ups = 30` og om den ekte `getClaims` kaster.
- **Står fortsatt, med ny notis (2):** `python.exe` er fortsatt blokkert av programkontrollen (kan ikke løses fra repoet), og ESLint 9.39.5 er fortsatt «no longer supported» (`npm audit --omit=dev`: 0 sårbarheter, hele `npm audit`: 7 moderate i utviklingsverktøy).
- **CI-historikk:** 38 kjøringer av `npm-test.yml` (32 grønne, 5 røde, 1 avbrutt). De fem røde: menyutoningen i `innlogging.spec.ts` (2026-11-18 og -19, rettet), `document-title` i axe (2026-11-22, rettet), regexen i PR #112 og testhjelperen i PR #116. Ingen skyldtes punktene som ble lukket.
- **Funn om proxyen:** den ekte `auth-js` gir nettverksfeil, 500 og ugyldig JSON fra JWKS-hentingen som data (`AuthRetryableFetchError`), og `getClaims` kaster ikke. Try/catch i proxyen (PR #119) dekker dermed bare sjeldne kast, slik try/catch i `getViewer` ville gjort. Statusen i `deferred-work.md` er rettet. Om try/catch i proxyen skal stå eller fjernes, er et spørsmål til eieren.
- `issues.md`: 46 åpne punkter (var 60).
- PR #128 er opprettet og flettet 2026-11-29 kl. 15:31 med flettecommit `9bc9d44`, etter at Vercel var grønn (`test` hoppes over for `docs/` og `.logs/`). Branchen `chore/lukk-verifiserte-punkter` er slettet lokalt og på GitHub.

### Åpne punkter
- Avgjør om try/catch rundt `getClaims()` i `shared/supabase/proxy.ts` skal stå (forsvar mot sjeldne kast) eller fjernes slik try/catch i `getViewer` ble fjernet.
