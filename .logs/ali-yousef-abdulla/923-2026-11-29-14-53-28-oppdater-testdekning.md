# Oppdater testdekning.md

## 2026-11-29 kl. 14:53 — Ali Yousef Abdulla

### Oppgave
Oppdatere `docs/testdekning.md` med testene som er lagt til siden Story 4.3 (2026-11-22). Punktet kom fra retroen for hele v1 ([handlingspunkt 3](../../docs/implementation-artifacts/epic-v1-retro-2026-11-27.md)).

### Plan
- Lese dokumentet, lete opp kravene de nye testene dekker, og bare skrive det jeg kan peke på (filene finnes, og tallene er målt).
- Branch `docs/oppdater-testdekning`. Bare `docs/testdekning.md`, pluss denne loggen og «PR #126 flettet».

### Resultat
- **Dato og tall:** «Sist oppdatert» er 2026-11-29. `npm run test:unit` er målt på nytt: 94 filer og 1 204 tester, uten typefeil (var 1 108 tester ved første måling i SM-7, 2026-11-22).
- **FR-1:** `shared/supabase/auth.test.ts` (`getViewer`, `requireUser`), `auth-utfall.test.ts` (Auth-feil gir en besøkende, mot den ekte `auth-js`), `proxy.test.ts`, `proxy-feil.test.ts`, `proxy-matcher.test.ts`, `client.test.ts`, og e2e «Logg ut» også når Auth ikke svarer.
- **FR-2:** `auth.test.ts` (rollen leses fra `profiles`, aldri fra JWT, og en feil gir `isModerator = false`).
- **FR-5:** `shared/report/status-badge.test.ts` og `app/error.test.ts` (med typetest mot Nexts `ErrorComponent`). Ny «Hull»-merknad: ingen e2e der en ekte feil i lista viser feilsiden (`deferred-work.md`).
- **NFR-5:** `app/manifest.test.ts` og at proxyen ikke kjører for manifestet og ikonene (`proxy-matcher.test.ts`). «Hull» for telefon er uendret.
- **NFR-8:** menypanelet åpent ved 1280, 360 og 320 px nevnt under `innlogging`.
- Lenkesjekk av `docs/*.md`, README og `docs/beslutninger/*.md`: 0 brutte lenker.
- PR #126 (retroen for hele v1) er opprettet 2026-11-27 og flettet 2026-11-29 kl. 13:48 (12:48 UTC) med flettecommit `4de41e0`. Det første forsøket på å flette ga to ganger `504 Gateway Timeout` fra GitHub sitt GraphQL-API, og flettingen ble fullført via REST-API-et. Bare Vercel kjørte (`test` hoppes over for `docs/**` og `.logs/**`). Branchen `chore/retro-v1` er slettet lokalt og på GitHub.

### Åpne punkter
Ingen nye. «Hull» for NFR-5 (telefon), NFR-7 (ingen betalte tjenester) og feilgrensen for `app/error.tsx` står som kjente hull i dokumentet.
