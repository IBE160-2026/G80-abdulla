---
epic: v1
date: 2026-11-27
verdict: accepted-with-open-items
criteria: declared
headless: false
---

# Retrospektiv: hele v1 (Epic 1–4 og arbeidet etter dem)

Dette er en samlet retrospektiv på tvers av alle fire epics. Skillen er laget for én epic, så innsamlingen og verdiktet er tilpasset (se Avgrensninger). Hver epic har sin egen retro fra før (`epic-1-retro-2026-11-10.md`, `epic-2-retro-2026-11-18.md`, `epic-3-retro-2026-11-22.md`, `epic-4-retro-2026-11-22.md`). Denne tar mønstrene på tvers og det som skjedde 2026-11-23 til 2026-11-27.

## Epic summary

- **Omfang:** alle 18 stories (1.1–1.7, 2.1–2.5, 3.1–3.3 og 4.1–4.3) er `done` i `docs/implementation-artifacts/sprint-status.yaml`, og `pending_stories` er tom. *Rettelse:* jeg har i flere oppsummeringer tidligere i økta skrevet «17 stories». Det riktige er 18, og `epics.md` har det riktige tallet.
- **Diffområde:** `16e3297^..HEAD` (`main` på `3a8bd46` ved start, `28e5ad7` ved slutt), fra Story 1.1 (2026-11-07) til 2026-11-27. 265 commits som ikke er flettecommits, 83 flettecommits og 105 flettede PR-er (PR #66 er lukket uten fletting).
- **Evidens som fantes:** de fire epic-retroene, `sprint-status.yaml` (18 handlingspunkter), `epics.md` med «Definisjon av ferdig», 74 øktlogger i `.logs/ali-yousef-abdulla/`, spec-filene med Review Triage Log, `deferred-work.md`, `issues.md` (64 åpne punkter), `docs/testdekning.md`, `git log`/`git ls-files`, `gh pr` og CI-resultater.
- **Evidens som mangler eller er smalnet:** `scripts/sprint_status.py` og `git_evidence.py` kan ikke kjøres her (Windows programkontroll blokkerer `python.exe`, åpent punkt i `issues.md`), så tall er regnet med `git` direkte. Linsene fra `bmad-review` er ikke kjørt på hele v1-diffen. De er i stedet hentet fra code review av v1, gruppe A–F (`.logs/…/936-…`) og de fire retroene. Ingen CI-kjøring på `main` finnes (CI kjører på PR-er og `ci/**`, se F9), så atferdssjekken bruker PR #124 og lokale kjøringer.
- **`sprint-status.yaml` er ikke endret**, siden dette ikke er en enkelt epic.

## Findings

### Aggregate views

| # | Funn | Kilde | Disposisjon | Hindre neste |
|---|---|---|---|---|
| A1 | **Arkitekturdelta, rent.** AD-3 (komponenter henter ikke data, nettleserklienten bare i `features/auth/components`) og AD-16 (en slice importerer bare fra seg selv og `shared/`) er håndhevet av `no-restricted-imports` i `eslint.config.mjs:8,23,26,34`. Fem slicer (`auth`, `bekreftelser`, `moderering`, `rapporter`, `registrering`). `npm run lint` har 0 funn i dag (2026-11-27), og vakttestene i `shared/supabase/client.test.ts` består. | `eslint.config.mjs`, `features/`, lint-kjøring | Sjekket og rent | – |
| A2 | **Duplisering.** Delte e2e-hjelpere var kopiert i flere stories (Epic 2 F5, Epic 3 A2) og er trukket ut (`epic-3-retro-item-16`, PR #100, `d47a95f`). Én rest står: `setReportStatus` og `setReportHidden` i `features/moderering/actions.ts` har ca. 20 like linjer to ganger (Epic 4 A2a, accept). Dokumentkopiene av brief, PRD og UX ga ekstra arbeid i seks uker: 20 spec- og retro-filer sier «begge kopier» eller `docs/ux/EXPERIENCE.md`, og punktet stod åpent fra 2026-11-06 til PR #124 (2026-11-27). | `epic-3-retro-2026-11-22.md` A2, `epic-4-retro-2026-11-22.md` A2, `grep` av «begge kopier», PR #124 | Fix gjort (kopiene), accept (rest i `actions.ts`) | F5 |
| A3 | **Størrelse.** Største produksjonsfil er `features/registrering/components/report-form.tsx` med 496 linjer (495 ved 2026-11-19), altså ingen vekst på en uke. Ellers `database.types.ts` 216 (generert), `auth-form.tsx` 212, `image-field.tsx` 182, `moderering/actions.ts` 161. Ingen god-class. Kode mot tester: 5 554 mot 11 613 linjer (omtrent 1 : 2). | `git ls-files` med `wc -l`, `git log -- report-form.tsx` | Sjekket og rent (Epic 2 F6 står: accept) | – |
| A4 | **Mønsteravvik.** Statuspanelets `disabled` mot `aria-disabled` (Epic 4 A4) er rettet (`epic-4-retro-item-11`). Nytt etter retroene: brukermenyen er et eget åpne-/lukkepanel, ikke en shadcn-komponent (beslutningen 2026-11-26), og den ubrukte `dropdown-menu.tsx` og `@radix-ui/react-dropdown-menu` er fjernet (PR #118). `DESIGN.md` lister nå de komponentene som finnes (PR #120). | `ux-beslutningslogg.md` 2026-11-26, PR #118, PR #120 | Fix gjort | – |
| A5 | **Spec mot implementasjon.** Alle 18 stories oppfyller akseptansekriteriene i `epics.md`. Avvik i etterkant er ført: FR-3 (bilder skaleres ned i nettleseren, 2026-11-26), UX-DR4 (menyen), UX-DR16 (nøytral tekst i tom «Mine rapporter») og AD-9 er oppdatert i dokumentene. Det som står uløst, er «før drift»-punktene i PRD §6.2 og §11 (moderator, sletting, personvern, EXIF, bildestørrelse på Vercel). | `docs/beslutninger/*.md`, `docs/planning-artifacts/epics.md`, `issues.md` | Accept (bevisst utenfor v1) | – |

### Tverrgående funn (lens: prosess og verifikasjon)

| # | Funn | Kilde | Disposisjon | Hindre neste |
|---|---|---|---|---|
| F1 | **Uprøvde premisser ga to feil rettelser denne uka.** To utsatte punkter (`getViewer` uten try/catch og «Logg ut» uten feilhåndtering) var merket «ikke verifisert (maybe-false)». Jeg bygde en try/catch på en test med falsk klient som kaster, før jeg hadde prøvd påstanden mot den ekte `auth-js`-klienten. Mot den ekte klienten kaster `getUser()` ikke ved nettverksfeil eller 5xx (de kommer som data), og `signOut({ scope: "local" })` fjerner sesjonen lokalt før kallet. Tre reviewere fant det uavhengig, og try/catch ble fjernet (PR #121). Samme mønster: Cloudflare-401 i Story 2.5 skyldtes en plassholder i `.env.groq`, ikke koden. | `spec-getviewer-feil-fra-auth.md` (Spec Change Log og Implementation Notes), `deferred-work.md`, `.logs/…/929-…`, `.logs/…/969-…` | Fix now: prosessregel (handlingspunkt 2) | Et utsatt punkt som er merket «ikke verifisert» avgjøres mot den ekte avhengigheten før en rettelse bygges |
| F2 | **Handlingspunktene fra retroene ble fulgt opp.** 17 av 18 er `done`, ett er `in-progress`: `epic-4-retro-item-12` (README prøvd av en annen person, og på macOS). Sjekklisten ligger klar (`docs/readme-sjekkliste.md`), men ingen annen har kjørt den. Den eneste kjøringen fra en ren klone er min egen (27 minutter, 2026-11-22). | `sprint-status.yaml` `action_items`, `docs/readme-sjekkliste.md`, `.logs/…/951-…` | Defer: krever en annen person | – |
| F3 | **Ustabile e2e-tester er et tilbakevendende mønster, men rødt denne uka var ekte feil.** Epic 1 F5, Epic 2 F1, Epic 3 B1 og Epic 4 B1 handlet alle om ustabil CI. Rotårsaken til innloggingstesten var menyens utoning (`.logs/…/962-…`), og den er borte siden menyen ikke har noen animasjon (PR #118). De røde CI-kjøringene 2026-11-26 var egne feil i nye tester (regex i PR #112, `postData()` for filopplasting i PR #116), ikke ustabilitet. Jeg kjenner ingen uforklart rød kjøring i denne perioden (ikke gjennomgått CI-historikken kjøring for kjøring). | `.logs/…/962-…`, `.logs/…/933-…`, `.logs/…/936-…`, PR #112, #116, #118 | Accept | – |
| F4 | **Reviewlagene finner ekte feil, men de fleste funn avvises.** Tre runder i uka: brukermenyen 20 funn (5 patcher, 2 utsatt, resten avvist), testhull 18 (9 patcher, 1 utsatt) og `getViewer` 13 (2 patcher, og én «high» som snudde spec-en). Hver runde ga minst én rettelse som ellers hadde stått, for eksempel Escape med fokus på `body`, matcher-testen mot Nexts egen kompilering og PNG-mål i manifesttesten. Antall patcher kommer fra Review Triage Log i spec-filene. | `spec-brukermeny-som-apne-lukkepanel.md`, `spec-testhull-code-review-gruppe-a.md`, `spec-getviewer-feil-fra-auth.md` | Accept | – |
| F5 | **Dobbeltkopier av dokumenter kostet mer enn det ga.** Se A2. Valget av én kilde ble utsatt fra 2026-11-06 til 2026-11-27 og tok én PR da det ble gjort. | `issues.md`, PR #124 | Fix gjort | Velg kilden når planleggingsdokumentene opprettes, ikke etterpå |
| F6 | **Halvparten av alle commits er `Logg:`-commits.** 133 av 265 commits som ikke er flettecommits (50 %). Epic 1 F7 målte 41 %. Det er en følge av `sesjonslogg`-skillen og regelen om at «PR flettet»-loggen følger neste PR, og er bevisst, men punktet «vurdere færre `Logg:`-commits» står åpent. | `git log --no-merges 16e3297^..HEAD`, `epic-1-retro-2026-11-10.md` F7, `issues.md` | Accept, og lukk punktet | – |
| F7 | **`issues.md` har punkter som er løst, men står åpne.** Av 64 åpne er minst tre ferdige: «Logg ut viser ingen feil» (premisset var feil, PR #121), «`core-flow.spec.ts` bare kjørt i CI» (PR #118 hadde grønn `test`), og «`scripts/opptak.mjs` ikke kjørt på nytt» (opptaket er laget på nytt i PR #122). Det samme mønsteret ble funnet i Epic 3 B2 og Epic 4 B2. Ytterligere sju er «før drift»-punkter som ligger utenfor v1. | `issues.md`, PR #118, #121, #122, `epic-3-retro-2026-11-22.md` B2, `epic-4-retro-2026-11-22.md` B2 | Fix now: bokføring (handlingspunkt 1) | Krysse av punktet i samme PR som løser det |
| F8 | **Åpne punkter som bare eieren kan gjøre.** Demo-sikkerhet i Supabase (slette tokenet `localfix-demo-cli`, rotere hemmelig nøkkel, to gamle kontoer, forhåndsvisninger som deler demo-databasen, nattlig nullstilling), og test av bildeskaleringen og menypanelet på en ekte iPhone og Android. Ingen av dem er prøvd, og de kan ramme en sensor som prøver demoen. | `issues.md` (22. og 26. november), `.logs/…/943-…` | Defer: eieren | – |
| F9 | **CI kjører på PR-er, ikke på `main`.** Siden 2026-11-22 (PR #83) kjører `npm-test.yml` på PR-er mot `main` (og `ci/**`), og `paths-ignore` hopper over `docs/**` og `.logs/**`. Det finnes ingen kjøring på selve `main`, og blokkering av flett er en prosessregel, ikke GitHub-beskyttelse (eier har ikke adminrettigheter). Med enkeltutvikler og én PR om gangen er det akseptabelt. | `.github/workflows/npm-test.yml`, `.logs/…/949-…`, `gh run list --branch main` | Accept | – |

## Behavior verification

Kjørt 2026-11-27:

- `npx tsc --noEmit` rent, `npm run lint` 0 funn, `npm run test:unit` 94 filer og 1 204 tester bestått uten typefeil.
- Full `npm test` (Vitest `unit` og `db`, pgTAP og Playwright i `les-360`, `les-1280`, `endrer-360`, `endrer-1280` og `reset`) grønn i CI på PR #124 (`test`, Vercel og Vercel Preview Comments bestått), sist endrede kode.
- Den offentlige demoen `https://g80-abdulla.vercel.app` svarer 200 på `/`, `/auth/login` og `/manifest.webmanifest`.
- Ikke prøvd: ekte telefon (iPhone og Android), macOS, og at en annen person følger README (F2, F8).

## Previous-retro follow-through

`action_items` i `sprint-status.yaml` er lest: 18 punkter fra Epic 1, 2, 3 og 4. 17 er `done`, med kilde i filen. Ett er ikke ferdig:

| Punkt | Landet? | Kilde | Foreslått status |
|---|---|---|---|
| `epic-4-retro-item-12-få-readme-prøvd-på-en-ren-maskin-en-anne` | Delvis. Maskinen var ren, men ingen annen person har kjørt README, og macOS er ikke prøvd. | `.logs/…/951-…` (27 minutter, én kjøring), `docs/readme-sjekkliste.md`, `issues.md` («macOS-punktet») | `in-progress` (uendret) |

## Action items

Eier er Ali Yousef Abdulla, som er eneste utvikler. Foreslått, ingenting er utført av retroen.

1. **Bokføring i `issues.md` (F7):** kryss av de tre løste punktene med henvisning til PR #121, #118 og #122, og lukk «vurdere færre `Logg:`-commits» med begrunnelsen i F6. *Gjort i retro-PR-en (eierens valg 2026-11-27).*
2. **Prosessregel i `docs/coaching-plan.md` (F1):** et utsatt punkt som er merket «ikke verifisert» eller «maybe-false», avgjøres mot den ekte avhengigheten (en kort kjøring eller en test mot den ekte klienten) før en rettelse bygges, og resultatet skrives i spec-en. Tester som låser en antakelse bruker ikke en falsk klient som *er* antakelsen. *Gjort i retro-PR-en: steg 2 («Plan») i `docs/coaching-plan.md`.*
3. **Oppdater `docs/testdekning.md`** med testene som ble lagt til etter Epic 4 (`app/manifest.test.ts`, `shared/supabase/proxy-feil.test.ts` og `proxy-matcher.test.ts`, `shared/supabase/auth-utfall.test.ts`, `shared/report/status-badge.test.ts`, og e2e for «Logg ut» uten Auth). *Lav prioritet.*
4. **Ta demo-sikkerheten i Supabase (F8):** slett `localfix-demo-cli`, vurder å rotere hemmelig nøkkel, rydd de to gamle kontoene, avklar forhåndsvisninger som deler demo-databasen. *Eieren, før en sensor prøver demoen.*
5. **Prøv appen på en ekte iPhone og Android (F8)**, og la en annen person følge README (F2, `epic-4-retro-item-12`). *Eieren.*
6. **Avgjør restrisikoen ved «Logg ut»:** refresh-tokenet blir ikke tilbakekalt hos serveren når kallet feiler (`issues.md`, 2026-11-27). Aksepter for v1, eller si hva som skal gjøres.

## Acceptance verdict

**Accepted-with-open-items.** Kriteriene er *declared*: «Definisjon av ferdig» i `epics.md` og kravene i PRD-en slik `docs/testdekning.md` følger dem (FR-1–FR-9, NFR-1–NFR-8, SM-1–SM-7). Alle 18 stories er `done`, `pending_stories` er tom, og testene er grønne i CI. Det som holder verdiktet fra *accepted*, er kjente og sporede åpne punkter: README er ikke prøvd av en annen (F2), demo-sikkerhet og ekte enheter er ikke gjort (F8), og tre punkter i `issues.md` er feilaktig åpne (F7). Ingen blokkerende funn står åpne. Verdiktet er bekreftet av eieren 2026-11-27 (ingen overstyring).

## Open questions

- `docs/testdekning.md` påstår «Hull» for NFR-5 (installere på hjemskjermen) og NFR-7 (ingen betalte tjenester). Er det riktig at de skal stå som kjente hull ved innlevering, eller skal de lukkes med en manuell sjekk?
- Er det riktig å regne «før drift»-punktene (PRD §6.2 og §11) som bevisst utenfor v1? Retroen har lagt det til grunn.
