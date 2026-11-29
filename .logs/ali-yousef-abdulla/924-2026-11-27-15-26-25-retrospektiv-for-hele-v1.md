# Retrospektiv for hele v1

## 2026-11-27 kl. 15:26 — Ali Yousef Abdulla

### Oppgave
Kjøre `bmad-retrospective`. Alle fire epics hadde allerede en retro, så prosjekteieren valgte en samlet retrospektiv for hele v1 i stedet (valgt framfor «bare arbeidet etter Epic 4» og «ingen retro nå»).

### Plan
- Skillen er laget for én epic, så innsamlingen og verdiktet ble tilpasset: ingen `sprint-status.yaml`-endring, tall regnet med `git` (`python.exe` er blokkert for skillens skript), og linsene hentet fra de fire retroene og code review av v1.
- Dokument: [epic-v1-retro-2026-11-27.md](../../docs/implementation-artifacts/epic-v1-retro-2026-11-27.md). Branch `chore/retro-v1`.

### Resultat
- **Verdikt:** accepted-with-open-items (kriterier deklarert: «Definisjon av ferdig» og PRD-kravene i `docs/testdekning.md`). Bekreftet av prosjekteieren.
- **Rettelse av eget tall:** sprint-status har 18 stories, ikke 17 som jeg skrev i flere oppsummeringer tidligere i økta.
- **Funn (utdrag):** uprøvde premisser ga to feil rettelser denne uka (`getViewer` og «Logg ut», F1); 17 av 18 handlingspunkter fra retroene er `done` (F2); halvparten av commits er `Logg:`-commits, 133 av 265 (F6); dokumentkopiene kostet seks uker (F5); `issues.md` har løste punkter som står åpne (F7); demo-sikkerhet og ekte enheter er ikke gjort (F8). Arkitekturregler (AD-3, AD-16) er håndhevet av lint og rene, og største produksjonsfil er `report-form.tsx` med 496 linjer, uten vekst.
- **Atferdssjekk:** `tsc`, lint og `npm run test:unit` (1204 tester) grønne, full `npm test` grønn i CI på PR #124, og den offentlige demoen svarer 200 på `/`, `/auth/login` og `/manifest.webmanifest`.
- **Handlinger utført i retro-PR-en (eierens valg):** prosessregelen om å avgjøre uprøvde premisser mot den ekte avhengigheten er lagt inn i steg 2 i `docs/coaching-plan.md`, og i `issues.md` er tre løste punkter krysset av og «færre `Logg:`-commits» lukket (godtatt).
- Ikke gjort, foreslått: oppdatere `docs/testdekning.md` med de nye testene, demo-sikkerheten i Supabase, test på ekte telefon og at en annen person følger README, og valget om restrisikoen ved «Logg ut».

### Åpne punkter
- `docs/testdekning.md` bør få de nye testene (`manifest.test.ts`, `proxy-feil`/`proxy-matcher`, `auth-utfall`, `status-badge`, e2e for «Logg ut» uten Auth).
- Retroens to åpne spørsmål: skal «Hull» for NFR-5 og NFR-7 stå ved innlevering, og regnes «før drift»-punktene som bevisst utenfor v1?
