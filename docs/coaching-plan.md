# Coachingplan

Plan for hvordan jeg bruker Claude Code som coach resten av prosjektet, fra epics og stories til ferdig app. Planleggingen (brief, PRD, UX, arkitektur) er ferdig. Det som gjenstår er kode, tester og README, og det er der kriterium 2–6 i sensorveiledningen avgjøres.

Sist oppdatert: 2026-12-11

**Status 2026-12-11:** Alle 18 stories er ferdige. Hele v1 har vært gjennom code review, og hver epic og v1 samlet har fått en retro. README er prøvd på en ren klone og gått gjennom med `bmad-review` to ganger. Innleveringsfristen for IBE160 er **15.12.2026 kl. 15:00**. Sensor sjekker ut siste commit før fristen, så alt som skal telle, må være flettet til `main` før det.

## Hvorfor coaching

Emnet handler om å **styre** KI-assistert utvikling. Kriterium 1 (Prosess og KI-styring, 30 %) ser etter eksempler på at jeg har vurdert, rettet og avvist KI-forslag, og at beslutningene kan kobles til konkrete endringer. Hvis Claude skriver alt i hurtigspor, blir det få slike spor.

I PRD-fasen byttet jeg fra coaching til hurtigspor fordi jeg spurte «hva anbefaler du» hele tiden. Arkitekturen gikk bedre: coaching med én anbefaling per valg, og jeg valgte. Det er den modellen jeg fortsetter med.

## Rollene

| Jeg bestemmer | Claude gjør |
|---|---|
| Hvilken story som er neste, og når den er ferdig | Foreslår rekkefølge og deler opp arbeidet |
| Alle valg som endrer krav, datamodell eller utseende | Gir 2–3 alternativer og **én** anbefaling, knyttet til et sensorkriterium |
| Om et KI-forslag godtas, rettes eller avvises | Skriver kode og tester etter planen, og sier fra når koden avviker fra PRD, UX eller arkitektur |
| Om en PR flettes | Lager branch, commits og PR med testsammendrag |
| Hva som skrives i beslutningsloggen | Fører sesjonslogg og `issues.md` |

Regel: Claude tar ikke et valg som står i PRD, UX eller arkitektur på egen hånd. Avvik fra planen skal stå forklart i PR-en og i beslutningsloggen.

## Faser

### Fase 1: Epics og stories

- Kjør `bmad-create-epics-and-stories` i coaching-modus.
- Jeg godkjenner oppdelingen før noe skrives ut: hver story skal kunne spores til FR-1 til FR-9 og ha akseptansekriterier som kan testes.
- Ta med det som står åpent fra arkitekturen:
  - Første story er oppsett av prosjektet (startpakke, lokal Supabase, mock-modus for KI, Vitest, Playwright, axe og en tom kjerneflyttest).
  - Første story som berører bilder er en spike med pgTAP-testene for AD-6 og AD-9.
  - Kjerneflyttesten i `e2e/` vokser story for story, uten `skip`.
- Kjør `bmad-sprint-planning` for å sjekke at planen er klar, og lag sprintstatus.
- Før oppstart: installer Docker Desktop, og gjør sjekkene fra [arkitektur-final](../.logs/ali-yousef-abdulla/989-2026-11-06-14-33-33-arkitektur-final.md) (`proxy.ts`, shadcn mot Tailwind 3.4, `supabase db reset` med bilder, `auth.uid()` i visningen).

### Fase 2: Implementering, én story om gangen

Hver story går gjennom samme løkke:

1. **Les storyen sammen.** Claude oppsummerer hva den krever og hvilke AD-er den berører. Jeg bekrefter eller presiserer. Står det et utsatt punkt i `deferred-work.md` eller `issues.md` som peker på en navngitt story («må løses i Story N»), føres det inn i den storyens akseptansekriterier eller spec før storyen bygges. Claude sjekker dette når storyen leses.
2. **Plan.** Claude foreslår filer og tester. Jeg godkjenner før koden skrives. Krever et akseptansekriterium mine kontoer, nøkler eller konsoller (for eksempel Cloudflare-kontoen eller en nøkkel i `.env`), skriver Claude det som egne prosjekteieroppgaver i spec-en, med avtalt rekkefølge. Jeg gjør dem før storyen bygges, så storyen ikke står ferdig bygd mens kriteriet venter på meg (Story 2.5 sto i review i åtte dager). Bygger arbeidet en rettelse for et utsatt punkt som er merket «ikke verifisert» eller «maybe-false», avgjør Claude først påstanden mot den ekte avhengigheten (en kort kjøring eller en test mot den ekte klienten, ikke en falsk klient som selv er antakelsen) og skriver resultatet i spec-en. Er påstanden feil, lukkes punktet uten kodeendring (`getViewer` og «Logg ut», 2026-11-27).
3. **Bygg.** `bmad-build` på en egen branch (`feat/<story>`). Små commits med beskrivende meldinger.
4. **Test.** Vitest for logikk, Playwright for flyten, axe for tilgjengelighet. Storyen er ikke ferdig før testene består (AD-15). Før CI startes, leser Claude åpne punkter i `issues.md` som nevner ustabile tester, og sier fra hvis et av dem gjelder flyten storyen utvider. En ustabil test med et kjent rettelsesforslag rettes i den neste storyen som utvider samme test eller kjører CI på den, ikke bare føres i `issues.md`. Under arbeidet kjøres enkeltprosjekter (`vitest --project unit`, `playwright test --project …`), og full `npm test` kjøres én gang per story før PR, med kjøretiden i PR-beskrivelsen (`epic-1-retro-item-5`).
5. **Gjennomgang.** `bmad-code-review` eller `/code-review` på diffen. Jeg leser funnene og bestemmer hva som rettes. Det som ble funnet og rettet, skrives i PR-beskrivelsen.
6. **Prøv selv.** Jeg kjører appen og går gjennom flyten med mus og bare tastatur, på mobil- og skjermbredde.
7. **PR og fletting.** PR med lenke til storyen, testsammendrag og funn fra gjennomgangen. Har storyen endret `EXPERIENCE.md`, `DESIGN.md`, PRD-en eller arkitekturen, står det en linje i beslutningsloggen i `docs/beslutninger/` i samme PR, og Claude sjekker det før PR-en lages. Jeg fletter. Claude fletter først når `gh pr checks` viser at `npm test` er grønn, og sier fra i stedet for å flette hvis den feiler eller ikke er ferdig. En PR som bare endrer `docs/` eller `.logs/`, hoppes over av CI og trenger ikke vente. GitHub blokkerer ikke flett selv, siden kontoen ikke har adminrettigheter på repoet (branch protection), så regelen håndheves av prosessen.
8. **Logg.** Sesjonslogg, `issues.md` og eventuelle beslutninger.

Spre arbeidet over flere uker. Helst noen stories hver uke, ikke alt rett før fristen (varseltegn i sensorveiledningen kapittel 5).

### Fase 3: Ferdigstilling

- README: forutsetninger med versjoner, kommandoer som kan kopieres, `.env.example`, testbrukere, hvordan testene kjøres, og skjermbilde.
- Test README på en ren klone, kun etter oppskriften. Sensor bruker 15–20 minutter.
- Avgjør KI-leverandør med SM-5-testsettet (PRD §11). Mock-modus må fortsatt virke uten nøkkel.
- `bmad-retrospective` på hver epic, og en siste sensorsjekk mot alle sju kriteriene. Et funn en retro utsetter «til neste gang», blir et handlingspunkt i `action_items` i `sprint-status.yaml`, ikke bare en setning i retroen.

## Hva hver økt skal etterlate

| Spor | Hvor | Kriterium |
|---|---|---|
| Sesjonslogg (oppgave, plan, resultat, åpne punkter) | `.logs/ali-yousef-abdulla/` | 1 |
| Beslutninger med begrunnelse, og avviste KI-forslag | `docs/beslutninger/` | 1 |
| Kort oppføring per økt, med commits | `docs/ki-logg.md` | 1 |
| Story og akseptansekriterier | `docs/planning-artifacts/` | 1, 2 |
| Branch og PR med testsammendrag og funn fra gjennomgang | GitHub | 1, 3 |
| Tester som kjører grønt | `e2e/`, `*.test.ts` | 3 |
| Ingen nøkler, `.env` eller `node_modules` i repoet | `.gitignore` | 7 |

## Spørsmål jeg stiller Claude

- Hvilket krav eller hvilken AD kommer dette fra?
- Hva er alternativet, og hvorfor anbefaler du dette?
- Hva tester denne testen egentlig? Hva skjer med feil input?
- Avviker dette fra PRD, UX eller arkitektur? Hvis ja, hvor skal det forklares?
- Er det død kode, duplisering eller rester fra et tidligere forsøk her?

## Avklart siden planen ble skrevet

- **KI-leverandør:** Cloudflare Workers AI med `@cf/openai/gpt-oss-20b`, valgt med SM-5-testen 2026-11-18 (PRD §11). Appen bruker fortsatt mock som standard.
- **Belysning:** Molde kommune (Teknisk forvaltning) driver gatelysene ved campus, og feil på bygg går via HiM til Statsbygg (research 2026-12-03, PRD §11 spørsmål 2).
- **Innleveringsfrist:** 15.12.2026 kl. 15:00 for emnet. Alle 18 stories er ferdige, så det er ingen stories igjen å fordele.

## Ting som ikke er bestemt ennå

- Hvem som er moderator i praksis, og hvor en sak moderatoren ikke kan fikse, sendes videre (PRD §11 spørsmål 2). Det avklares med HiM og Molde kommune og er ikke et krav i v1. I v1 gis moderatorrollen med SQL.
- Hvem som eier stiene rundt campus.
