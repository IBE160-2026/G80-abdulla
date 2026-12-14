# Refleksjonsrapport og innleveringsfrist

## 2026-12-06 kl. 22:11 — Ali Yousef Abdulla

### Oppgave
Prosjekteieren sa at prosjektet har en innleveringsfrist, som de skal sjekke og komme tilbake med, og at det også skal leveres en refleksjonsoppgave om prosjektet. Økten fant ut hva som er kjent om dette.

### Plan
- Søke i repoet etter «refleksjon» og se i kursmappen (`Documents\Programering med KI`) etter oppgaveteksten.
- Lese sensorveiledningen for del 1 for det den sier om del 2 og om fristen.

### Resultat
- Sensorveiledningen for del 1 sier at del 1 (appen og repoet) teller 70 % og refleksjonsrapporten 30 % av den samlede karakteren, og at «refleksjonen over prosessen vurderes i del 2».
- Sensor kloner repoet og sjekker ut siste commit før innleveringsfristen. Alt som skal telle, må altså være flettet til `main` før fristen.
- Oppgaveteksten og sensorveiledningen for del 2 finnes verken i repoet eller i kursmappen.
- Materiale i repoet som rapporten kan bygge på: `docs/ki-logg.md`, fem retroer i `docs/implementation-artifacts/` (epic 1–4 og hele v1), seks beslutningslogger i `docs/beslutninger/` og øktloggene i `.logs/`.
- Senere samme kveld limte prosjekteieren inn eksamensteksten. Mappen har «Prosjektkode og funksjonalitet» (70 %) og «Refleksjonsrapport» (30 %), begge gruppevis. Rapporten skal beskrive utviklingsprosessen, utfordringer og løsninger, vurdere kritisk hvordan KI påvirket sluttresultatet, og argumentere for etiske og teknologiske implikasjoner. Teksten sier «tre deler» og nevner «delvurdering 3» for «unike bidrag», men lister bare to.
- Prosjekteieren sendte også malen `Downloadseflection-report-template.md`: sju deler (gruppeinformasjon, utviklingsprosessen, utfordringer og løsninger, kritisk vurdering av KI, etiske implikasjoner, teknologiske implikasjoner, konklusjon med personlig refleksjon per medlem) og 3 000–5 000 ord. Del 2.4 ber om alle stegene og promptene, som gjør funn A3 i reviewen av KI-loggen (ingen ordrette prompts) viktigere.
- Prosjekteieren venter på resten av opplysningene og sendte teksten og malen på forhånd. Ingen rapport er påbegynt.
- Ingen filer i repoet er endret, bortsett fra denne loggen og `issues.md`.

### Åpne punkter
- Refleksjonsrapporten (del 2, 30 %) skal skrives etter malen. Oppgaveteksten og malen er mottatt. Gjenstår å avklare: regler for KI-bruk i rapporten, hvor og når den leveres, hva «delvurdering 3» er, og hvor mye KI skal skrive.
- Innleveringsfristen mangler fortsatt i `docs/coaching-plan.md` (står alt åpen i `issues.md` fra 2026-11-06).

## 2026-12-11 kl. 12:07 — Ali Yousef Abdulla

### Oppgave
Samle fakta til refleksjonsrapporten, ordnet etter malen, slik at prosjekteieren kan skrive refleksjonen selv. Prosjekteieren skrev «start med fakta til rapporten». Reglene for KI-bruk i rapporten er fortsatt ikke kjent, så KI har ikke skrevet rapporttekst.

### Plan
- Følge malens sju deler (`Downloads\reflection-report-template.md`). Under hver del står fakta med kilde og en liste over det prosjekteieren må vurdere selv.
- Hente tall fra `git` og GitHub: commits per måned, forfattere, commit-trailere for KI, flettede PR-er og kodelinjer. Versjoner er hentet fra `package.json`, og resten fra KI-loggen, coaching-planen, retroene, PRD-en og PR-beskrivelsene.
- Legge fila utenfor repoet, så et arbeidsdokument ikke havner hos sensor av del 1.

### Resultat
- Ny fil `C:\Users\Ali Yousef Abdulla\Documents\Programering med KI\refleksjonsrapport-fakta.md` (cirka 3 250 ord). Den er utenfor repoet og ikke committet.
- **Tall i fila:**
  - 541 commits på `main` (3 i september, 51 i oktober, 434 i november og 53 i desember)
  - 415 commits fra studenten, 120 flettecommits fra GitHub-kontoen og 6 fra faglærer
  - 412 commits med trailer for Claude, 206 for Sonnet 5.5 og 206 for Opus 5.5
  - 121 flettede PR-er
  - cirka 21 400 linjer TypeScript, TSX og SQL
  - 90 øktlogger
- **Innhold:**
  - seks tekniske utfordringer å velge mellom
  - KI-spesifikke feil med kilde
  - fordeler med konkrete feil som review fant
  - data delt med KI-verktøy og hendelsen med nøkkelen
  - de åtte ordrette promptene
- Gruppen har én student. Faglærer står bak de seks andre commitene (oppstart, tilbakemeldinger og sesjonslogg-skillen).

### Åpne punkter
- Prosjekteieren skriver refleksjonen ut fra faktafila. Fortsatt uavklart: regler for KI-bruk i rapporten, hvor den leveres, og hva «delvurdering 3» er (står i `issues.md`).

## 2026-12-11 kl. 12:20 — Ali Yousef Abdulla

### Oppgave
Lage en PR for loggbranchen `logg/ki-logg-prompts-flettet`, så loggene kommer inn i `main` før fristen. Prosjekteieren skrev «lag PR for loggbranchen».

### Plan
- Opprette PR-en via REST-API-et, fordi `gh pr create` (GraphQL) svarte 504 tidligere i dag.
- Logge opprettelsen som egen commit på samme branch, så den følger med i PR-en.
- Vente på Vercel og ikke flette før prosjekteieren sier «flett PR #142».

### Resultat
- PR [#142](https://github.com/IBE160-2026/G80-abdulla/pull/142) er opprettet mot `main`. Den inneholder bare øktlogger: loggen for flettingen av #141 og loggene for faktaene til refleksjonsrapporten.
- Vercel var grønn. Etter «flett PR #142» ble PR-en flettet 2026-12-11 kl. 12:21 (merge-commit `4ba6c80`), og den flettede branchen er slettet lokalt og på GitHub.

### Åpne punkter
- Ingen nye. Refleksjonsrapporten står allerede i `issues.md`.

## 2026-12-11 kl. 12:24 — Ali Yousef Abdulla

### Oppgave
Ta inn loggbranchen `logg/refleksjonsrapport-flettet` med en PR. Prosjekteieren skrev «ta inn loggbranchen med en PR».

### Plan
- Opprette PR-en via REST-API-et, fordi `gh pr create` (GraphQL) svarte 504 tidligere i dag.
- Logge opprettelsen som en egen commit på samme branch.
- Vente på Vercel og ikke flette før prosjekteieren sier «flett PR #143».

### Resultat
- PR [#143](https://github.com/IBE160-2026/G80-abdulla/pull/143) er opprettet mot `main`. Den endrer bare denne øktloggen.
- Vercel var grønn. Etter «flett PR #143» ble PR-en flettet 2026-12-11 kl. 12:25 (merge-commit `6c4bb67`), og den flettede branchen er slettet lokalt og på GitHub. Denne linjen ligger på `logg/logg-pr-143-flettet` og følger neste ordentlige PR, slik at logg-PR-ene ikke fortsetter i en kjede.

### Åpne punkter
- Ingen nye.

## 2026-12-11 kl. 20:59 — Ali Yousef Abdulla

### Oppgave
Lage en disposisjon for refleksjonsrapporten. Prosjekteieren skrev «lag disposisjon». KI-reglene for rapporten er fortsatt ikke kjent, så disposisjonen har bare ordbudsjett, fordeling av eksempler og spørsmål, ikke rapporttekst.

### Plan
- Følge malens deler og koble dem til de tre kravene i oppgaveteksten.
- Henvise til faktafila i stedet for å gjenta fakta.
- Gi hvert hovedeksempel én del, så rapporten ikke gjentar seg.

### Resultat
- Ny fil `C:\Users\Ali Yousef Abdulla\Documents\Programering med KI\refleksjonsrapport-disposisjon.md`. Den ligger utenfor repoet og er ikke committet. Innhold:
  - ordbudsjett på cirka 4 200 ord (del 2: 1 000, 3: 700, 4: 900, 5: 600, 6: 400, 7: 600)
  - forslag til rød tråd (fra «hva anbefaler du» til styring) som prosjekteieren kan velge bort
  - tabell som gir hvert eksempel én hoveddel
  - tre anbefalte tekniske utfordringer: innloggingstesten, Supabase som ble blokkert i Windows, og telefonbildene
  - spørsmål prosjekteieren må svare på i hver del
  - tidsplan fra lørdag 12.12 til levering tirsdag 15.12 før kl. 12:00
- Del 7.4 er merket som noe prosjekteieren skriver helt selv.
- Prosjekteieren skrev «lag PR for loggbranchen», og PR [#145](https://github.com/IBE160-2026/G80-abdulla/pull/145) er opprettet via REST-API-et. Den tar med loggen for flettingen av #144 og denne disposisjonsøkten. Vercel var grønn. Etter «flett PR #145» ble PR-en flettet 2026-12-11 kl. 21:03 (merge-commit `82221da`), og den flettede branchen er slettet lokalt og på GitHub. Denne linjen ligger på `logg/refleksjonsrapport-pr-145-flettet` og blir med i neste ordentlige PR.

### Åpne punkter
- Ingen nye. Refleksjonsrapporten står allerede i `issues.md`.

## 2026-12-11 kl. 22:02 — Ali Yousef Abdulla

### Oppgave
Prosjekteieren kjørte `/bmad-help` to ganger for å se status etter PR #145, og skrev deretter «commit og push husk loggen».

### Plan
- Sjekke `main`, åpne PR-er og kursmappen for et nytt utkast.
- Føre statussjekken i denne loggen, og pushe loggbranchen uten egen PR.

### Resultat
- Status er uendret siden PR #145:
  - `origin/main` er `82221da`, og ingen PR-er er åpne.
  - Det finnes ikke noe utkast til rapporten. Kursmappen har bare fakta- og disposisjonsfilen og de to sensorveiledningene.
- Ingen filer i repoet er endret utenom denne loggen.
- Neste påkrevde steg er fortsatt at prosjekteieren skriver refleksjonsrapporten etter disposisjonen, etter å ha spurt faglæreren om KI-reglene, leveringsstedet og «delvurdering 3». Når det finnes et utkast, er `bmad-review` (prose og adversarial) valgfritt.
- Loggen ligger på `logg/refleksjonsrapport-pr-145-flettet` sammen med linjen om #145.
- Prosjekteieren skrev «lag PR for loggbranchen». PR [#146](https://github.com/IBE160-2026/G80-abdulla/pull/146) er opprettet mot `main` via REST-API-et, og den endrer bare denne øktloggen. Vercel var grønn. Etter «flett PR #146» ble PR-en flettet 2026-12-11 kl. 22:05 (merge-commit `c44bb08`), og den flettede branchen er slettet lokalt og på GitHub. Denne linjen ligger på `logg/refleksjonsrapport-pr-146-flettet` og blir med i neste ordentlige PR.

### Åpne punkter
- Ingen nye. Refleksjonsrapporten står allerede i `issues.md`.

## 2026-12-14 kl. 09:15 — Ali Yousef Abdulla

### Oppgave
Prosjekteieren skal skrive refleksjonsrapporten nå og ba om hjelp til å skrive en del av den, med noen spørsmål de svarer på selv. De valgte utkast til del 2, 3, 4, 5 og 6, og oppga at KI er lov i rapporten hvis det oppgis. Senere i økten ba prosjekteieren om flere ting:
- å slå sammen utkastet sitt med KI-utkastet etter en faktasjekk
- tilbakemelding i flere runder
- å legge inn sine egne svar og sin egen 7.4
- å fjerne KI-erklæringen i del 1, sette datoen og legge testbrukerne inn i del 8
- å slette de gamle utkastene
- en logg-PR etter hver runde

### Plan
- Bygge på `refleksjonsrapport-fakta.md` og `refleksjonsrapport-disposisjon.md` i kursmappen, og sjekke detaljene mot `docs/coaching-plan.md`, `docs/ki-logg.md` og arkitekturloggen.
- Telle commits, flettede PR-er og commit-trailere for Claude på nytt mot `origin/main`.
- Skrive i prosjekteierens stil (skillen `min-skrivestil`), uten å dikte opp meninger eller erfaringer: der disposisjonen sier «Du må svare på», står en plassholder.
- Holde utkastet utenfor repoet, som faktafila og disposisjonen.

### Resultat
- Ny fil `C:\Users\Ali Yousef Abdulla\Documents\Programering med KI\refleksjonsrapport-utkast.md`, utenfor repoet og ikke committet. Innhold:
  - forslag til erklæring om KI-bruk i rapporten
  - del 2–6 etter malen, cirka 3 400 ord uten prosjekteierens svar
  - 25 plassholdere merket «SKRIV SELV» (blant annet 4.1 læring, 4.3, 4.4, 5.4 og 6.3), én «TILPASS» i erklæringen og én «(kilde?)» om opphavsrett i 5.1
- Tall per 14.12.2026 på `origin/main` (`c44bb08`): 563 commits, 125 flettede PR-er og 429 commits med Claude som medforfatter. Utkastet bruker «over 560», «125» og «over 420».
- Lengde: del 2–6 med korte svar og cirka 600 ord i del 7 gir rundt 5 000 ord, som er taket i malen. Del 2 og 5 ble kortet ned med cirka 100 ord for å få plass.
- Minnet om rapporten er oppdatert: KI-reglene er kjent, og utkastet ligger i kursmappen.
- Prosjekteieren skrev «lag PR for loggbranchen». PR [#147](https://github.com/IBE160-2026/G80-abdulla/pull/147) er opprettet mot `main` via REST-API-et. Den inneholder linjen om at #146 er flettet, og denne økten. Vercel var grønn. Etter «flett PR #147» ble PR-en flettet 2026-12-14 kl. 09:17 (merge-commit `ea3d52f`), og den flettede branchen er slettet lokalt og på GitHub. Denne linjen ligger på `logg/refleksjonsrapport-pr-147-flettet` og blir med i neste ordentlige PR.
- Prosjekteieren skrev sitt eget utkast, `Refleksjonsrapport G80-abdulla..md` i kursmappen (alle deler, cirka 3 900 ord, med egne «[SJEKK: …]»-merker), og ba om å få sjekket hva som er riktig og feil, sammenlignet med KI-utkastet og slått sammen. Sjekket mot repoet, loggene og koden:
  - Riktig: beskrivelsen av appen, rollene og statusene, Supabase og Next.js, at Git og testing var viktig, og refleksjonene om å jobbe alene, læring, avhengighet, ansvar, transparens, arbeidsmarkedet og framtiden.
  - Feil: «Claude API» som KI i appen (det er Cloudflare Workers AI med gpt-oss-20b, og Claude via Anthropic API ble avvist 2026-10-11), rekkefølgen i utviklingen (innlogging var ikke først, KI-forslaget kom i Epic 2 og moderering sist), kategorien «Sikkerhet» (den finnes ikke, kategoriene er Søppel, Belysning, Vei og fortau, Skadeverk og Annet), og at tilgangsreglene og testene kom sent (de var med fra Story 1.2 og 1.3).
  - Ikke funnet i loggene, og delvis motsagt av repoet: de tre tekniske utfordringene. Ingen logg viser at KI foreslo å slå av radnivåsikkerhet. Unik bekreftelse per bruker lå i arkitekturen fra starten (AD-1) og ble håndhevet i databasen fra Story 3.3. KI-funksjonen gir ingen forslag ved ugyldig kategori, så brukeren velger selv (den setter ikke «Annet»), og forslaget hentes før innsending. Det er heller ingen revert i `main`.
  - Promptene i utkastet var eksempler, ikke ekte prompts, og er byttet ut med de ordrette promptene fra KI-loggen.
- Ny fil `C:\Users\Ali Yousef Abdulla\Documents\Programering med KI\Refleksjonsrapport G80-abdulla (sammenslått).md`, utenfor repoet. Begge utkastene er urørt. Innhold:
  - Struktur og formatering etter prosjekteierens utkast (malens oppsett)
  - Prosjekteierens refleksjoner er beholdt der de stemmer, med fakta fra KI-utkastet i stedet for det som var feil
  - de tre tekniske utfordringene fra KI-utkastet
  - hendelsen med nøkkelen er lagt inn i 5.5
  - del 7.4 er uendret
  - erklæring om KI-bruk i del 1
  - lenker i del 8: repoet og demoen (demoen svarte 200)
  - fem «[SJEKK: …]»-merker igjen: erklæringen, claude.ai i planleggingen, «skrev deler selv» i 5.3, tekniske valg i 7.2, og 7.4 med egne ord
  - cirka 4 950 ord i del 2–7
- Minnet om rapporten er oppdatert med den sammenslåtte fila.
- Prosjekteieren skrev «lag PR for loggbranchen». PR [#148](https://github.com/IBE160-2026/G80-abdulla/pull/148) er opprettet mot `main` via REST-API-et. Den inneholder linjen om at #147 er flettet, og sammenslåingen av rapporten. Vercel var grønn. Etter «flett PR #148» ble PR-en flettet 2026-12-14 kl. 09:40 (merge-commit `bbc6dc4`), og den flettede branchen er slettet lokalt og på GitHub. Denne linjen ligger på `logg/refleksjonsrapport-pr-148-flettet` og blir med i neste ordentlige PR.
- Prosjekteieren fikk tilbakemelding på den sammenslåtte rapporten: fire punkter som må rettes (erklæringen og 7.4, «prøvde selv først» i 5.3 og 7.1, lærdom 4 uten dekning, de andre «[SJEKK]»-merkene), fire som bør rettes og fire som kan vurderes. Prosjekteieren skrev at erklæringen ikke trenger å nevne om de har brukt KI. Erklæringen sier nå generelt at rapporten er skrevet med hjelp av KI-verktøy, hva Claude Code gjorde, og at prosjekteieren har godkjent teksten. «[SJEKK]»-merket og påstanden om at 7.4 er skrevet med egne ord er fjernet. Fire «[SJEKK]»-merker står igjen.
- Prosjekteieren skrev «ja, legg inn punkt 5–10». Lagt inn i den sammenslåtte rapporten: et avsnitt i 4.2 om at mye av dokumentasjonen er skrevet av KI og ikke er en uavhengig kilde, og en setning i 4.4 om at kontrollen tok tid. I 6.2 står nå eksempelet med nettsøket som oppga Next.js 16.3.3 mens npm viste 16.4.3 (arkitekturloggen, 2026-10-28). ESLint-eksempelet er fjernet, og det samme er coachingplan-eksempelet i 3.3. 5.4 fikk en setning om rollen som prosjekteier og kontrollør, kodenavn i 3.1, 3.3, 4.1 og 6.2 er skrevet med vanlige ord, og 2.4 sier «gå gjennom storyen med Claude Code». Teksten ble kortet ned andre steder (2.2, 2.3, 2.4, 3.1, 3.3, 4.1 og 6.1), og del 2–7 er nå cirka 4 920 ord.
- Prosjekteieren skrev «lag PR for loggbranchen». PR [#149](https://github.com/IBE160-2026/G80-abdulla/pull/149) er opprettet mot `main` via REST-API-et. Den inneholder linjen om at #148 er flettet, tilbakemeldingen, den nye erklæringen og punkt 5–10. Vercel var grønn. Etter «flett PR #149» ble PR-en flettet 2026-12-14 kl. 09:50 (merge-commit `723a3a7`), og den flettede branchen er slettet lokalt og på GitHub. Denne linjen ligger på `logg/refleksjonsrapport-pr-149-flettet` og blir med i neste ordentlige PR.
- Ny tilbakemelding på den sammenslåtte rapporten. Prosjekteieren hadde ikke endret den. Fire punkter gjenstår og må gjøres av prosjekteieren: 7.4, lærdom 4 og 5 i 7.1 med setningen i 5.3, [SJEKK] i 2.2 og 7.2, og datoen i del 1. Etter «ja» er fire språk- og redigeringsfeil rettet. Gjentakelsen om KI-loggen i 4.2, som også står i 5.2, er erstattet med «se 5.2». «Det samme gjelder feilsøking» i 4.1 er omskrevet, siste avsnitt i 2.2 er delt i to setninger, og «all av den» i 4.3 er endret til «den». Del 2–7 er nå cirka 4892 ord.
- Prosjekteieren skrev «lag PR for loggbranchen». PR [#150](https://github.com/IBE160-2026/G80-abdulla/pull/150) er opprettet mot `main` via REST-API-et. Den inneholder linjen om at #149 er flettet, den nye tilbakemeldingen og språkrettingene. Vercel var grønn. Etter «flett PR #150» ble PR-en flettet 2026-12-14 kl. 09:58 (merge-commit `6d03af5`), og den flettede branchen er slettet lokalt og på GitHub. Denne linjen ligger på `logg/refleksjonsrapport-pr-150-flettet` og blir med i neste ordentlige PR.
- Ny tilbakemelding: rapporten var ikke endret, så det var ingen nye funn. Prosjekteieren svarte på fire spørsmål, og svarene er lagt inn i rapporten. Det prosjekteieren prøvde selv først, var å lese og forstå koden, og det står nå i 5.3 og lærdom 5. Lærdom 4 er byttet til «prøv antakelsene mot den ekte avhengigheten». Bare Claude Code ble brukt i planleggingen, så merket i 2.2 er fjernet. Merket i 7.2 er også fjernet, fordi prosjekteieren beholdt teksten. Bare merket i 7.4 står igjen, og del 2–7 er cirka 4912 ord.
- Prosjekteieren skrev «lag PR for loggbranchen». PR [#151](https://github.com/IBE160-2026/G80-abdulla/pull/151) er opprettet mot `main` via REST-API-et. Den inneholder linjen om at #150 er flettet, og svarene på [SJEKK]-merkene. Vercel var grønn. Etter «flett PR #151» ble PR-en flettet 2026-12-14 kl. 10:04 (merge-commit `4c474c2`), og den flettede branchen er slettet lokalt og på GitHub. Denne linjen ligger på `logg/refleksjonsrapport-pr-151-flettet` og blir med i neste ordentlige PR.
- Ny tilbakemelding: rapporten var ikke endret siden kl. 10:01. Bare 7.4, datoen og leveringen gjenstår, og prosjekteieren fikk fire spørsmål som hjelp til å skrive 7.4. Prosjekteieren skrev deretter «lag PR for loggbranchen», og PR [#152](https://github.com/IBE160-2026/G80-abdulla/pull/152) er opprettet via REST-API-et. Den inneholder bare linjen om at #151 er flettet, og denne linjen. Vercel var grønn. Etter «flett PR #152» ble PR-en flettet 2026-12-14 kl. 10:08 (merge-commit `52eba19`), og den flettede branchen er slettet lokalt og på GitHub. Denne linjen ligger på `logg/refleksjonsrapport-pr-152-flettet` og blir med i neste ordentlige PR.
- Prosjekteieren ba igjen om tilbakemelding. Rapporten var fortsatt uendret siden kl. 10:01. Prosjekteieren skrev så «lag PR for loggbranchen», og PR [#153](https://github.com/IBE160-2026/G80-abdulla/pull/153) er opprettet via REST-API-et. Den inneholder bare linjen om at #152 er flettet, og denne linjen. Vercel var grønn. Etter «flett PR #153» ble PR-en flettet 2026-12-14 kl. 10:11 (merge-commit `ed52864`), og den flettede branchen er slettet lokalt og på GitHub. Denne linjen ligger på `logg/refleksjonsrapport-pr-153-flettet` og blir med i neste ordentlige PR.
- Ny tilbakemelding: rapporten var fortsatt uendret siden kl. 10:01, og det var ingen nye eller endrede filer i Dokumenter, Skrivebord eller Nedlastinger. Prosjekteieren skrev så «lag PR for loggbranchen», og PR [#154](https://github.com/IBE160-2026/G80-abdulla/pull/154) er opprettet via REST-API-et. Den inneholder bare linjen om at #153 er flettet, og denne linjen. Vercel var grønn. Etter «flett PR #154» ble PR-en flettet 2026-12-14 kl. 10:19 (merge-commit `88c1e50`), og den flettede branchen er slettet lokalt og på GitHub. Denne linjen ligger på `logg/refleksjonsrapport-pr-154-flettet` og venter til neste PR med reelt innhold, for eksempel når 7.4 er skrevet.
- Ny tilbakemelding: rapporten var fortsatt uendret, så tilbakemeldingen handlet om den nåværende teksten i 7.4. Den er generell og har ingen konkrete øyeblikk fra prosjektet. Den gjentar poeng fra 4.2, 4.4 og 5.4. «I starten lot jeg Claude Code gjøre mye uten å sjekke» stemmer ikke helt med loggene: code review og tester var med fra Story 1, og de tydeligste feilene kom i Epic 2 og 27. november. Prosjekteieren fikk et forslag til oppbygging i fire avsnitt. Teksten er ikke endret, fordi 7.4 skal skrives med prosjekteierens egne ord. Prosjekteieren skrev så «lag PR for loggbranchen», og PR [#155](https://github.com/IBE160-2026/G80-abdulla/pull/155) er opprettet via REST-API-et. Vercel var grønn. Etter «flett PR #155» ble PR-en flettet 2026-12-14 kl. 10:32 (merge-commit `b2ecf3f`), og den flettede branchen er slettet lokalt og på GitHub. Denne linjen ligger på `logg/refleksjonsrapport-pr-155-flettet` og venter til neste PR med reelt innhold.
- Prosjekteieren limte inn en ny 7.4. Den er innledet med «Her er en omskrevet versjon med samme innhold». Teksten er satt inn ordrett i den sammenslåtte rapporten uten innledningslinjen, og [SJEKK]-merket er fjernet. Ingen [SJEKK]-merker står igjen. 7.4 er nå cirka 200 ord, og del 2–7 er cirka 4 920 ord. Prosjekteieren fikk tilbakemelding på språk og fakta, men ingenting er endret i teksten deres. Punktet i `issues.md` er oppdatert.
- Prosjekteieren skrev at KI-bruken ikke trenger å nevnes, at det ikke skal være noen KI-erklæring, at datoen skal være 15.12.2026, og at formatet er Markdown. Avsnittet «Om bruk av KI i rapporten» i del 1 er fjernet, og datoen er satt til 15.12.2026. Setningen i 4.2 om at store deler av rapporten er skrevet av KI, står igjen, fordi regelen prosjekteieren oppga samme morgen var at KI er lov hvis bruken oppgis. Prosjekteieren har fått beskjed om dette. Tallene i 2.2 og 4.3 er oppdatert fra «over 560 commits og 125 flettede pull requests» til «rundt 600 commits og over 130 flettede pull requests», fordi `main` nå har 596 commits og 135 flettede PR-er. Linjen «Forventet lengde» fra malen er fjernet. Rapporten var allerede Markdown, og del 2–7 er cirka 4 920 ord.
- Prosjekteieren skrev «lag PR for loggbranchen». PR [#156](https://github.com/IBE160-2026/G80-abdulla/pull/156) er opprettet mot `main` via REST-API-et. Den inneholder linjen om at #155 er flettet, 7.4, datoen og KI-erklæringen, og oppdateringen av `issues.md`. Vercel var grønn. Etter «flett PR #156» ble PR-en flettet 2026-12-14 kl. 10:55 (merge-commit `42e807e`), og den flettede branchen er slettet lokalt og på GitHub. Denne linjen ligger på `logg/refleksjonsrapport-pr-156-flettet` og venter til neste PR med reelt innhold.
- Ny tilbakemelding: rapporten var ikke endret etter kl. 10:53. Gjennomgangen fant ingen [SJEKK]-merker, plassholdere, rester fra malen eller utdaterte datoer. Alle PR-numrene i teksten finnes i repoet, og del 2–7 er cirka 4 920 ord. Rapporten er klar til levering. Tre valgfrie språkforslag til 7.4 står fortsatt ubesvart. Prosjekteieren skrev så «lag PR for loggbranchen», og PR [#157](https://github.com/IBE160-2026/G80-abdulla/pull/157) er opprettet via REST-API-et. Vercel var grønn. Etter «flett PR #157» ble PR-en flettet 2026-12-14 kl. 10:59 (merge-commit `b451891`), og den flettede branchen er slettet lokalt og på GitHub. Denne linjen ligger på `logg/refleksjonsrapport-pr-157-flettet` og venter til neste PR med reelt innhold.
- Prosjekteieren spurte hvor rapporten ligger og fikk stien til den sammenslåtte rapporten i `Documents\Programering med KI`. Prosjekteieren fikk også beskjed om hvilke andre filer i mappen som ikke må forveksles med den. Deretter skrev prosjekteieren «lag PR for loggbranchen», og PR [#158](https://github.com/IBE160-2026/G80-abdulla/pull/158) er opprettet via REST-API-et. Den flettes ikke før prosjekteieren sier «flett PR #158».
- Prosjekteieren ba om å slette de gamle utkastene. `Refleksjonsrapport G80-abdulla..md` (prosjekteierens første utkast) og `refleksjonsrapport-utkast.md` (KI-utkastet med 25 «SKRIV SELV»-plasser) er flyttet til papirkurven, så de kan hentes tilbake. Igjen i mappen er den sammenslåtte rapporten, `refleksjonsrapport-fakta.md`, `refleksjonsrapport-disposisjon.md` og de to PDF-ene med sensorveiledningen. Linjen ble lagt på branchen til PR #158 mens den var åpen.
- Prosjekteieren skrev «bare flett de nå». PR #158 var den eneste åpne PR-en, og den ble flettet 2026-12-14 kl. 11:05 (merge-commit `bebf5d9`). Vercel var grønn, og den flettede branchen er slettet lokalt og på GitHub. Arbeidsnotatene `refleksjonsrapport-fakta.md` og `refleksjonsrapport-disposisjon.md` er ikke slettet, og rapporten har ikke fått nytt navn, fordi prosjekteieren ikke svarte på spørsmålet om det. Denne linjen ligger på `logg/refleksjonsrapport-pr-158-flettet` og venter til neste PR med reelt innhold.
- Prosjekteieren skrev «lag PR for loggbranchen». PR [#159](https://github.com/IBE160-2026/G80-abdulla/pull/159) er opprettet mot `main` via REST-API-et. Den inneholder linjen om at #158 er flettet, og denne linjen. Vercel var grønn. Etter «flett PR #159» ble PR-en flettet 2026-12-14 kl. 11:09 (merge-commit `e3c17af`), og den flettede branchen er slettet lokalt og på GitHub. Denne linjen ligger på `logg/refleksjonsrapport-pr-159-flettet` og venter til neste PR med reelt innhold.
- Prosjekteieren kjørte `bmad-help`. Alle BMAD-fasene er fullført, og alle 18 stories har status `done`. Bare tiltak 12 fra retrospektiven for Epic 4 har fortsatt status `in-progress`: README skal prøves på en ren maskin. Prosjekteieren opplyste at de leverer rapporten selv i WISEflow, og spurte hva «delvurdering 3» betyr. Svaret var at oppgaveteksten fra 6. desember sier at mappen har «tre deler» og nevner «delvurdering 3» for «unike bidrag», men lister bare to deler (70 % og 30 %). Det er uklart om det finnes en tredje del. Dette må sjekkes i WISEflow eller hos faglærer. `issues.md` er oppdatert.
- Prosjekteieren skrev «lag PR for loggbranchen». PR [#160](https://github.com/IBE160-2026/G80-abdulla/pull/160) er opprettet mot `main` via REST-API-et. Den inneholder linjen om at #159 er flettet, `bmad-help`, WISEflow og «delvurdering 3», og oppdateringen av `issues.md`. Vercel var grønn. Etter «flett PR #160» ble PR-en flettet 2026-12-14 kl. 11:16 (merge-commit `6b7ac9a`), og den flettede branchen er slettet lokalt og på GitHub. Denne linjen ligger på `logg/refleksjonsrapport-pr-160-flettet` og venter til neste PR med reelt innhold.
- Prosjekteieren spurte om det står noe om testbrukere for læreren. Det gjør det: README har en tabell under «Testbrukere», med passordet `localfix-test` for alle, og steg 2 i «Rask vei for sensor» viser til den. Demoen og `/auth/login` svarte med 200, men innlogging med en testbruker ble ikke prøvd. Prosjekteieren fikk en tekst til WISEflow og sa ja til at testbrukerne skulle inn i del 8 i rapporten. Prosjekteieren hadde selv gitt den sammenslåtte rapporten nytt navn, `Refleksjonsrapport G80-abdulla..md`. I den fila fikk del 8 et nytt punkt med `moderator@localfix.test` og `bruker1@localfix.test`, passordet, hvordan man logger inn, og at registrering er slått av i demoen.
- Prosjekteieren skrev «lag PR for loggbranchen». PR [#161](https://github.com/IBE160-2026/G80-abdulla/pull/161) er opprettet mot `main` via REST-API-et. Den inneholder linjen om at #160 er flettet, og testbrukerne i del 8. Vercel var grønn. Etter «flett PR #161» ble PR-en flettet 2026-12-14 kl. 11:25 (merge-commit `4094334`), og den flettede branchen er slettet lokalt og på GitHub. Denne linjen ligger på `logg/refleksjonsrapport-pr-161-flettet` og venter til neste PR med reelt innhold.
- Ny tilbakemelding: rapporten var ikke endret etter kl. 11:24, da testbrukerne ble lagt inn i del 8. Gjennomgangen ga ingen nye funn, og rapporten er klar til levering. Prosjekteieren skrev så «lag PR for loggbranchen», og PR [#162](https://github.com/IBE160-2026/G80-abdulla/pull/162) er opprettet via REST-API-et. Vercel var grønn. Etter «flett PR #162» ble PR-en flettet 2026-12-14 kl. 11:29 (merge-commit `e8a6803`), og den flettede branchen er slettet lokalt og på GitHub. Denne linjen ligger på `logg/refleksjonsrapport-pr-162-flettet` og venter til neste PR med reelt innhold.
- Prosjekteieren ba igjen om tilbakemelding. Rapporten var uendret siden kl. 11:24, så det var ingen nye funn. Prosjekteieren skrev så «lag PR for loggbranchen», og PR [#163](https://github.com/IBE160-2026/G80-abdulla/pull/163) er opprettet via REST-API-et. Vercel var grønn. Etter «flett PR #163» ble PR-en flettet 2026-12-14 kl. 11:31 (merge-commit `8f12966`), og den flettede branchen er slettet lokalt og på GitHub. Denne linjen ligger på `logg/refleksjonsrapport-pr-163-flettet` og venter til neste PR med reelt innhold.
- Prosjekteieren kjørte `bmad-help` på nytt, og status var den samme som kl. 11:14. Deretter testet prosjekteieren den offentlige demoen selv. De logget inn som testbruker og som moderator, meldte inn en ny sak med eget bilde, åpnet saken som moderator og satte status til Løst. Innloggingen med testbrukerne og kjerneflyten er dermed prøvd i demoen av et menneske. Tiltak 12 fra retrospektiven for Epic 4, README på en ren maskin, står fortsatt som `in-progress`, fordi det handler om å kjøre appen lokalt. Saken og bildet ligger nå i demoen og er synlige for alle som har lenken.
- Prosjekteieren kjørte `bmad-help` en gang til, uten endring i status. Deretter skrev prosjekteieren «lag PR for loggbranchen», og PR [#164](https://github.com/IBE160-2026/G80-abdulla/pull/164) er opprettet via REST-API-et. Vercel var grønn. Etter «flett PR #164» ble PR-en flettet 2026-12-14 kl. 11:41 (merge-commit `70083e7`), og den flettede branchen er slettet lokalt og på GitHub. Denne linjen ligger på `logg/refleksjonsrapport-pr-164-flettet` og venter til neste PR med reelt innhold.
- Ny tilbakemelding: rapporten var uendret siden kl. 11:24, og det var ingen nye funn. Demotesten trenger ikke stå i rapporten. Prosjekteieren skrev så «lag PR for loggbranchen», og PR [#165](https://github.com/IBE160-2026/G80-abdulla/pull/165) er opprettet via REST-API-et. Vercel var grønn. Etter «flett PR #165» ble PR-en flettet 2026-12-14 kl. 11:45 (merge-commit `e3cd211`), og den flettede branchen er slettet lokalt og på GitHub. Denne linjen ligger på `logg/refleksjonsrapport-pr-165-flettet` og venter til neste PR med reelt innhold.

- Prosjekteieren skrev «commit og push og loggen». Alt arbeid var allerede committet og pushet. Seksjonen er avsluttet: Oppgave beskriver nå hele økten, og Åpne punkter er presisert. Rapporten ligger ferdig i `Documents\Programering med KI\Refleksjonsrapport G80-abdulla..md`. Loggbranchen `logg/refleksjonsrapport-pr-165-flettet` er pushet, men har ingen PR.

### Åpne punkter
- Ingen nye. Det som gjenstår for rapporten, står på det eksisterende punktet i `issues.md`: rapporten skal leveres i WISEflow innen 15.12.2026 kl. 15:00, og det må avklares hva «delvurdering 3» er.

## 2026-12-14 kl. 11:52 — Ali Yousef Abdulla

### Oppgave
Prosjekteieren kjørte `bmad-help` og sa ja til forslaget om en språkgjennomgang av refleksjonsrapporten («ja, kjør review på rapporten»). Målet er en siste gjennomlesing for uklare setninger før leveringen i WISEflow.

### Plan
- `bmad-help`: lese katalogen, `sprint-status.yaml`, retroene og `issues.md`.
- `bmad-review` med bare prose-linsen på `Documents\Programering med KI\Refleksjonsrapport G80-abdulla..md`. Det er den gjeldende rapporten. Fila med navnet `(sammenslått)` finnes ikke lenger, fordi prosjekteieren har gitt den nytt navn. Ingen subagenter. Stilguiden er Microsoft Writing Style Guide (standard), og leseren er sensor.
- Innholdet endres ikke. Funnene er bare forslag, og ingenting er skrevet inn i rapporten.

### Resultat
- `bmad-help`: samme status som før. Alle fasene er fullført, og alle 18 stories er `done`. Bare tiltak 12 fra retroen for Epic 4 (README på en ren maskin) står som `in-progress`.
- `word_metrics.py`: 5 181 ord i hele fila, del 1 og 8 inkludert.
- Prose-linsen ga 18 rader og 12 mindre rettelser. Rapporten er ikke endret. Radene, i den rekkefølgen de ble lagt fram:
  1. 2.4, linje 50 og 66: avsnittene som begynner med «11. oktober» og «27. november», blir nummererte lister når Markdown vises formatert. Rettelsen er å skrive «Den 11. oktober …». Linje 50 deles også, så «som» ikke kan vise til briefen.
  2. 5.1: «… nettsider som hadde avvist den, ved å utgi seg for å være en vanlig nettleser» er tvetydig. Leddet flyttes.
  3. 5.2: «Over 420 commits har Claude oppført som medforfatter» blir «Claude står som medforfatter på over 420 commits».
  4. 3.1: «tok en meny som var på vei ut, for å være åpen» skrives om.
  5. 3.1: «da det ble en egen oppgave» blir «da feilsøkingen ble en egen oppgave».
  6. 2.2: «skriver kode og tester og fører logg» får komma.
  7. 2.2: «sesjonslogg» blir «øktlogg», som i 4.2 og 5.2.
  8. 3.1: overskriften «5 MB» blir «5 MiB», som i teksten.
  9. 6.2: setningen om sperren mot åpen omdirigering, som er over 50 ord, deles i to.
  10. 4.1: lista over feil KI-review fant, gjøres parallell.
  11. 2.4: «… definert» med verbet sist, og gjentakelsen «utvide … utvidet statusrett».
  12. 2.4: «epics og stories ble laget, med 4 epics, 18 stories» blir «fire epics og 18 stories».
  13. 2.4: «Alle stegene, med dato, …» stokkes om, så subjekt og verb kommer først.
  14. 6.2: «før fletting» står to ganger, og setningen deles.
  15. 4.4: «også funn fra KI-review» blir «blant annet funn fra KI-review».
  16. 4.2 og 7.2: «hurtigspor» er ikke forklart. Prosjekteieren må si hva det var.
  17. Forslag: kort forklaring ved første bruk av BMAD, adversarial review og advanced elicitation, subagent, Fiks Gata og e2e.
  18. 2.1: «legger hun inn» blir «Den som registrerer et problem, legger inn».
  - De 12 mindre rettelsene: statusene i parentes i 2.1, «både» foran tre ledd i 4.1, forkortelsene v1, PR og CI ved første bruk, «gjennomført» to ganger i 2.1, «grensen» to ganger i 3.1, «der 25 ble avvist» i 3.3, «rundt» to ganger i 4.3, at prompten fra 25. november gjaldt code review, «funksjon» i 6.1, «Claude» og «Claude Code» om hverandre, og bindestrek i stedet for tankestrek i tittelen og i del 1.
- 7.4 fikk ingen forslag. Det er prosjekteierens egen tekst, og den leser klart.
- Prosjekteieren spurte hva som var anbefalt. Anbefalingen var rad 1–16 og 18, pluss fire av de mindre rettelsene: «både» i 4.1, «gjennomført» i 2.1, «rundt» i 4.3 og tankestrekene. Rad 17 ble frarådet, fordi forklaringene gir flere ord, rapporten er nær grensen på 5 000 ord, og sensor kjenner BMAD. Hva «hurtigspor» var, står i `docs/beslutninger/prd-beslutningslogg.md`, linje 8: bytte fra coaching-spor til antagelse-modus midt i Discovery. Det står også i `docs/ki-logg.md`, linje 36: antagelser som ble gått gjennom etterpå. Derfor trengte ikke prosjekteieren å svare.
- Prosjekteieren skrev «ja, før inn de anbefalte rettelsene». Alle 23 tekstbitene er ført inn med et skript, som bare skriver hvis hver tekstbit finnes nøyaktig én gang. Rad 16 er satt inn i 4.2 som «… der KI skrev resten av PRD-en ut fra egne antakelser som jeg gikk gjennom etterpå», og setningen er delt der. Ingen avsnitt begynner lenger med et tall. Del 2–7 har gått fra 4 927 til 4 941 ord (målt med `word_metrics.py`), og linjen «Ca. 4 900 ord» stemmer fortsatt. Sikkerhetskopien fra før rettelsene ligger i scratchpad-mappen for økten, som ikke er varig.
- Prosjekteieren skrev «lag PR for loggbranchen». PR [#166](https://github.com/IBE160-2026/G80-abdulla/pull/166) er opprettet mot `main` med `gh pr create`. Den inneholder linjen om at #165 er flettet, `bmad-help`, prose-reviewen og rettelsene, og oppdateringene av `issues.md`. Vercel var grønn. PR-en flettes ikke før prosjekteieren sier «flett PR #166».
- Etter «flett PR #166» ble PR-en flettet 2026-12-14 kl. 11:58 (merge-commit `8ed1b10`). Vercel var grønn, og den flettede branchen er slettet lokalt og på GitHub. Denne linjen ligger på `logg/refleksjonsrapport-pr-166-flettet` og venter til neste PR med reelt innhold.
- Ny tilbakemelding etter rettelsene. Rapporten er klar til levering og dekker de tre kravene i oppgaveteksten med eksempler som kan sjekkes. Del 2–7 har 4 941 ord, og det er ingen plassholdere eller [SJEKK]-merker. Setningen om hurtigsporet stemmer med beslutningsloggen for PRD-en: et fullt utkast i antagelse-modus, med 12 antakelser og 6 åpne spørsmål som ble gått gjennom. Forslag, som ikke er ført inn: «rundt 600 commits» i 2.2 og 4.3 bør bli «over 600». `main` har nå 638 commits, 146 flettede PR-er og 484 commits med Claude som medforfatter. «Over 130» og «over 420» stemmer fortsatt. Disse kan vurderes, men bør etter anbefalingen stå: spriket mellom 7.4 og loggene om kontroll i starten (tatt opp før, prosjekteieren beholdt teksten), at 5.4 og opphavsretten i 5.1 er generelle og uten kilder, og «dere» i overskriften til 7.2, som kommer fra malen.
- Prosjekteieren skrev «ja, rett til «over 600 commits» i rapporten». «rundt 600 commits» er endret til «over 600 commits» i 2.2 og 4.3, og ingen «rundt 600» står igjen. `main` hadde 644 commits etter PR #167. Antall ord er det samme.
- Ny tilbakemelding kl. 12:33. Rapporten var ikke endret etter rettelsen kl. 12:21, så det var ingen nye funn. Tallene stemmer fortsatt: `main` har 648 commits (over 600), 148 flettede PR-er (over 130) og 492 commits med Claude som medforfatter (over 420). CI kjørte i dag 1 868 tester med pgTAP og 1 623 uten (over 1 600), og demoen svarte 200. Rapporten er klar til levering.
- Ny tilbakemelding kl. 12:41. Rapporten var fortsatt ikke endret etter kl. 12:21, og det var ingen nye filer i mappen. Ingen nye funn.
- Ny tilbakemelding kl. 12:45. Rapporten var fortsatt uendret, så det var ingen nye funn. Prosjekteieren fikk tilbud om en adversarial review av rapporten (`bmad-review`, adversarial-linsen) som et nytt blikk fra sensors side.
- Ny tilbakemelding kl. 12:49. Rapporten var uendret, så den ble lest kritisk som sensor, med malen (`Downloads\reflection-report-template.md`) som grunnlag. Rapporten kan leveres som den er. Det som ikke var tatt opp før, er forslag og ikke ført inn:
  1. «Læring og forståelse» i 4.1 er det mest generelle avsnittet og har ingen konkrete eksempler. Det trenger prosjekteierens eget eksempel.
  2. Anbefalingene i 6.3 og 7.3 er nesten den samme lista. Malen ber om anbefalinger begge steder, så de kan skilles: 6.3 kan handle om utviklingsprosesser, og 7.3 om råd til studenter.
  3. Setningen om at alle 18 stories ble bygd 7.–22. november, står både i 2.4 og 4.1.
  Fra før: spriket mellom 7.4 og loggene, og at 5.1 og 5.4 er generelle og uten kilder.
- Kl. 13:40: prosjekteieren kjørte `bmad-help`, og statusen var uendret. Prosjekteieren sa så ja til en adversarial review. `bmad-review` er kjørt med bare adversarial-linsen på rapporten. Påstandene er sjekket mot repoet, og ingenting er endret i rapporten. Det ble 15 funn:
  1. 2.2 og 4.3: av 664 commits på `main` er 302 «Logg:»-commits og 155 merge-commits, så bare 207 er kode og dokumentasjon. 44 av 152 flettede PR-er er rene logg-PR-er. «Over 600 commits» i 4.3 overdriver derfor mengden arbeid. Rettelsen fra «rundt» til «over» i dag ble anbefalt uten at dette ble sjekket.
  2. 4.3: av «cirka 21 400 linjer kode» er rundt 14 800 tester og rundt 6 900 appkode.
  3. SM-5 er ikke nevnt: `gpt-oss-20b` traff 19 av 20, alle 20 var gyldige, og snittet var cirka 1,1–1,2 s. Testsettet var 20 oppdiktede tekster.
  4. 4.2: oppsummeringene fra KI-en i appen ble vurdert av Claude, ikke av et menneske.
  5. Begrensningene mangler: ingen ekte brukere, ingen samtaler, README er ikke prøvd av en annen person, `npm test` er ikke prøvd på macOS, og et ekte mobilbilde er ikke prøvd.
  6. 3.3 og lærdom 2 i 7.1: det finnes ikke noe eksempel på en kort prompt som ble misforstått. Det er heller ikke funnet i `ki-logg.md`.
  7. 4.1 «Læring og forståelse» er generell.
  8. 4.2: store deler av rapporten er skrevet av KI. Derfor bør de viktigste vurderingene stå med prosjekteierens egne ord.
  9. 5.5: 10 av de 15 tegnene var prefikset `sb_secret_`, og nøkkelen ble rotert 11 dager senere. Ingen av delene er forklart.
  10. 6.1: påstanden om «unødvendig lang kode» har ikke noe eksempel. `getViewer` i 3.3 kan brukes.
  11. 6.2: «eksempler fra undervisningen» kan ikke etterprøves.
  12. Anbefalingene i 6.3 og 7.3 er nesten like.
  13. 7.2: lærdommen om testpakken sier ikke hva som skulle vært gjort annerledes. CI på PR-er kom 22. november, samme dag som den siste storyen.
  14. 7.4 og loggene spriker (tatt opp før).
  15. Del 8: at KI-en i demoen er i mock-modus, står i README, men ikke i rapporten.
- Prosjekteieren kjørte `bmad-help` (uendret status) og skrev så «rett funn 1 og 2». Tallene ble telt på nytt før endringen:
  - Commits: 664 totalt, 155 merge, 302 logg og 207 med innhold, hvorav 2 bare endret `.logs/`.
  - PR-er: 152 flettet, hvorav 44 logg-PR-er.
  - Linjer: 6 947 med kode og 14 782 med tester.

  Endringene i rapporten:
  - 2.2 er delt i to setninger og sier nå «Per 15. desember har `main` over 200 commits med kode og dokumentasjon og over 100 flettede pull requests med innhold, i tillegg til rundt 300 commits og over 40 pull requests med bare øktlogger.»
  - 4.3 sier nå «rundt 7 000 linjer kode, rundt 15 000 linjer testkode med over 1 600 automatiske tester og over 200 commits med kode og dokumentasjon».
  - Del 2–7 er 4 970 ord, og linjen «Ordantall» er endret fra «Ca. 4 900» til «Ca. 4 970».

### Åpne punkter
- Ingen nye. Valget av rettelser er gjort, og punktet er lukket i `issues.md`. Leveringen i WISEflow og spørsmålet om «delvurdering 3» står på det eksisterende punktet.
- Kl. 14:45 skrev prosjekteieren «ja, legg til punktet om mock-modus i del 8» (funn 15). Et nytt punkt står etter demolenken i del 8. Det sier at KI-en er i mock-modus i demoen og lokalt, og at mock-modusen ikke gjør nettverkskall. Den foreslår kategori etter nøkkelord og bruker første setning som oppsummering. Den ekte modellen (`gpt-oss-20b` hos Cloudflare) krever egen nøkkel, `AI_PROVIDER=openai` og de tre `AI_*`-variablene, med henvisning til «Velge KI-leverandør (SM-5)» i README. Teksten er sjekket mot README og `features/registrering/ai/mock.ts`. Del 8 teller ikke med, så del 2–7 er fortsatt 4 970 ord.
- Kl. 14:49 kom en ny runde med tilbakemelding på rapporten. Rapporten er lest i sin helhet, og ingenting er endret. Datoene i 2.2 er sjekket mot repoet og stemmer:
  - CI kjørte manuelt fra 18. november og på hver PR fra 22. november (`0d84818`).
  - ESLint kom inn 26. november (PR #112).

  Nye funn:
  - «over 420 commits» i 5.2 er sant, men ser lavt ut ved siden av de nye tallene i 2.2. Claude er medforfatter på rundt 500 av de rundt 510 commitene som ikke er flettinger.
  - Lærdommen «delt arbeidet i mindre commits» i 7.2 kan virke rar når det finnes over 100 PR-er. Den gjelder starten, da brief og PRD ble lastet opp samlet.
  - «Over 1 600 tester» i 4.3 regner ikke med pgTAP (245), selv om pgTAP er med i de rundt 15 000 linjene testkode. Med pgTAP er det over 1 800.

  Det viktigste som gjenstår fra før, er SM-5-resultatet og begrensningene. For å få dem inn uten å gå over 5 000 ord må noe kortes: setningen om «18 stories» som står to ganger, og overlappet mellom 6.3 og 7.3.
- Prosjekteieren ba om å rette 5.2, 7.2 og 4.3 og å legge inn SM-5-resultatet og begrensningene, med kortinger i 2.4 og 6.3. Det er gjort. Tallene er sjekket i repoet først: Claude er medforfatter på 519 av 524 commits som ikke er flettinger, CI har 1 868 tester inkludert pgTAP, og de tre punktene om begrensninger står fortsatt åpne i `issues.md`. Sikkerhetskopi før endringene ligger i scratchpad: `Refleksjonsrapport-backup-før-sm5.md`. Endringene:
  - 5.2: «over 500 commits, nesten alle utenom flettingene».
  - 7.2: «committet oftere fra starten».
  - 4.3: «over 1 800 automatiske tester».
  - 4.4: en setning om SM-5 (19 av 20 i begge kjøringene, kravet var 16, litt over 1 s i snitt) og et nytt avsnitt om begrensningene: ingen ekte brukere, ingen samtaler med studenter eller ansatte, README ikke prøvd av andre, ikke kjørt på macOS og ikke prøvd med et ekte mobilbilde.
  - 2.4: «Alle 18 stories ble bygd …» er fjernet (det står i 4.1), avsnittet om promptene fra før 6. november er kortet, og «Her beskrives hovedlinjene.» er fjernet.
  - 6.3: anbefalingene handler nå om utviklingsprosessen (CI som krav før fletting, beslutningslogger, prøve antakelser og sjekke funn fra KI-review) og overlapper ikke lenger 7.3. Første avsnitt er kortet med tre ord.

  Del 2–7 har 4 995 ord med `word_metrics.py`, og «Ordantall» er endret til «Ca. 4 995». En telling som Word gjør det, med overskriftene, gir rundt 5 060, og uten overskrifter rundt 4 965. Funn 1, 2, 3, 5, 12 og 15 er nå rettet, og 9 gjenstår.
- Ny runde med tilbakemelding kl. 15:00. Delene 2.4 og 4–7 er lest på nytt etter endringene, og ingenting er endret i rapporten. Nye funn:
  - `docs/ki-logg.md` slutter ved «2026-12-06 til 2026-12-11». Økten 14. desember mangler, selv om den endret repoet: PR #167 kjørte `npm audit fix` og rettet `.env.example`. Rapporten sier i 2.4 at «alle stegene står i `docs/ki-logg.md`», og KI-loggen sier at hver økt har en egen oppføring.
  - Fase 2 i 2.4 står som «7. november til 11. desember», men koden ble sist endret 14. desember.
  - I 7.2 står «oftere» to ganger etter hverandre («committet oftere fra starten» og «tilbakemelding fra andre oftere»).

  Fra før gjenstår: ordtellingen i Word, som gir rundt 5 060 med overskrifter, funn 4, 9, 10, 11 og 13 fra adversarial-reviewen, og prosjekteierens egne deler: eksempel i 4.1, eksempel i 3.3 og 7.4.
- Kl. 15:08, i samme økt:
  - Fase 2 i 2.4 går nå til 14. desember.
  - «oftere» nummer to i 7.2 er endret til «underveis».
  - Rapporten er kortet med 74 ord (`word_metrics.py`), uten at noe innhold er borte. Dette er fjernet:
    - i 2.2: «Prosjektet ble delt i fire epics og 18 stories», som står i 2.1 og 2.4
    - i 4.1: setningen om at bekreftelser, moderering og KI-funksjon ikke ville blitt ferdige, som står i 4.3
    - i 4.4: setningen om `getViewer`, som står i 3.3
    - i 6.1: forklaringen av rotårsakene i innloggingstesten, som står i 3.1
    - i 7.2: grunnen til at promptene fra september og oktober mangler, som står i 2.4 og 5.2
  - Del 2–7 er nå 4 921 ord med `word_metrics.py`. Med overskriftene, slik Word teller, er det 4 987, så rapporten er under 5 000 begge veier. «Ordantall» er endret til «Ca. 4 920».
- Prosjekteieren limte inn forslag til tekst for 4.1, et eksempel om administratorsider, og for 3.3, prompten «fiks innloggingen». Begge er sjekket før noe ble endret, og ingen av dem stemmer:
  - Appen har ingen administratorsider.
  - AD-1 bestemte 6. november at databasen eier reglene, før utviklingen startet.
  - «fiks innloggingen» finnes ikke i noen av de 21 lagrede øktene, i fire prosjektmapper.

  Prosjekteieren valgte «bruk en ekte hendelse». I øktene ligger dette fra 22. november kl. 20:13:
  1. Prosjekteieren skrev «hvor står liken til appen».
  2. KI svarte at appen bare kjørte lokalt, og spurte om prosjekteieren mente lenken til PR #98.
  3. Prosjekteieren svarte «nei jeg skal ha appen ofentlig». Det står allerede ordrett i KI-loggen under «Offentlig demo».
  4. Demoen ble satt opp samme kveld (PR #99).

  Prosjekteieren sa ja til å legge inn eksempelet og fjerne to setninger, og det er gjort:
  - 3.3: «KI noen ganger misforsto korte prompter» er byttet ut med «korte prompter kunne gi svar på noe annet enn det jeg ville», og eksempelet er lagt inn.
  - 4.3: «Sluttresultatet hadde dermed vært enklere …» er fjernet. Den gjentok setningen før.
  - 6.2: «Siden også reviewerne var KI …» er fjernet. Det står i 3.3 og 4.4.

  Del 2–7 er nå 4 918 ord, eller 4 984 med overskriftene. Sikkerhetskopi i scratchpad: `Refleksjonsrapport-backup-før-3-3.md`. 4.1 er ikke endret. Eksempelet der må komme fra prosjekteieren selv.
- Kl. 15:28 ba prosjekteieren om å finne ekte hendelser i loggene til 4.1. Søkt i øktene, KI-loggen og beslutningsloggene, og ingenting er endret i rapporten. Kandidatene:
  1. AD-1 (6. november, prosjekteierens valg av alternativ A): databasen eier reglene med RLS, og pgTAP viste 9. november at heller ikke forfatteren ser bildet til en skjult rapport.
  2. SM-5 (10.–18. november): de første kjøringene ga `http_401` fordi `.env.groq` hadde en plassholder som nøkkel. `gpt-oss-20b` ga ett ugyldig svar før adapteren ble endret. Appen validerer alle svar og gir «ingen forslag» etter 5 s.
  3. PR #119: testen for `updateSession` viste at et kast fra `getClaims()` ga 500 på alle sider. Dette er allerede nevnt i 4.1 under «Kvalitet på koden».
  4. 23. november spurte prosjekteieren «hvorfor er supabase er blokkert i prosjektet ?». KI forklarte at det er programkontrollen i Windows som blokkerer `supabase.exe` ut fra filbanen.
  5. 19. november ba prosjekteieren om en SVG-figur og «forklar hvorfor vi gjør dette steget» om epics, stories og sprint.

  Hva prosjekteieren lærte, må prosjekteieren skrive selv.
- Ny runde med tilbakemelding (kl. 15:33). Hele rapporten er lest på nytt.
  - Rettet med en gang: da setningen i 6.2 ble fjernet, forsvant også den tomme linjen før «### 6.3». Den er satt inn igjen, og nå har alle overskriftene en tom linje foran seg. Innholdet er ikke endret.
  - Nye funn, som ikke er rettet:
    - 2.2 sier «Etter hver økt ble det skrevet en øktlogg og en oppføring i KI-loggen». KI-loggen sier selv at oppføringene «stort sett [er] skrevet samlet i etterkant fra øktloggene».
    - Sitatet «hvor står liken til appen» i 3.3 er ikke merket som ordrett, så skrivefeilen kan se ut som en feil i rapporten.
  - Fra før gjenstår eksempelet i 4.1, som prosjekteieren skriver selv, «eksempler fra undervisningen» i 6.2, som prosjekteieren må bekrefte, nøkkelhendelsen i 5.5 og 7.4.
- Prosjekteieren sa ja til å rette 2.2 og 3.3, og begge er rettet:
  - 2.2 sier nå «Etter hver økt ble det skrevet en øktlogg, og KI-loggen ble skrevet ut fra øktloggene. Større valg ble ført i beslutningsloggene.» Det stemmer med det KI-loggen selv sier om at den er skrevet i etterkant.
  - I 3.3 står det nå «skrev jeg ordrett «hvor står liken til appen»», slik at skrivefeilen er merket som sitat.

  Del 2–7 er 4 920 ord, eller 4 986 med overskrifter. «Ordantall: Ca. 4 920» stemmer fortsatt. Sikkerhetskopi i scratchpad: `Refleksjonsrapport-backup-før-2-2.md`. Det som gjenstår, er eksempelet i 4.1, som prosjekteieren skriver selv, og «eksempler fra undervisningen» i 6.2, som prosjekteieren må bekrefte.
- Ny runde med tilbakemelding kl. 15:39. Siden forrige runde er bare 2.2 og 3.3 endret, og begge leses greit. Tallene i 2.2 er talt på nytt:
  - Commits: 714 totalt, 166 merge, 340 logg og 208 med innhold.
  - PR-er: 163 flettet, hvorav 54 logg-PR-er.
  - Claude er medforfatter på 543 av 548.

  Loggarbeidet i dag har gjort «rundt 300 commits og over 40 pull requests med bare øktlogger» for lavt. Forslaget er «over 300 commits og over 50 pull requests», uten nye ord. Ingenting er endret i rapporten.
- Prosjekteieren sa ja til å rette tallene i 2.2. Tallene ble talt på nytt rett før endringen: 344 logg-commits og 55 logg-PR-er. 2.2 sier nå «i tillegg til over 300 commits og over 50 pull requests med bare øktlogger». Ordantallet er uendret, 4 920 ord. Sikkerhetskopi i scratchpad: `Refleksjonsrapport-backup-før-tall-2-2.md`.
- Prosjekteieren ga sitt eget innhold til 4.1 og 6.2:
  - 4.1: fem stikkord om hva prosjekteieren lærte, nemlig hvordan delene henger sammen, å bygge en hel løsning, å sjekke det Claude Code lager, å stille spørsmål og teste selv, og forskjellen på at noe virker og å forstå hvorfor. Stikkordene er skrevet om til to setninger. De erstatter hele det generelle avsnittet «Læring og forståelse», som var skrevet av KI.
  - 6.2: prosjekteieren skrev selv at løsningen ikke ble sammenlignet systematisk med eksemplene fra undervisningen. Leddet «og sammenlignet med eksempler fra undervisningen» er fjernet, og teksten til prosjekteieren står ordrett som et eget avsnitt.

  Del 2–7 er nå 4 997 ord (`word_metrics.py`), eller 5 063 med overskrifter. «Ordantall» er endret til «Ca. 5 000». Sikkerhetskopi i scratchpad: `Refleksjonsrapport-backup-før-4-1-og-6-2.md`. Tre setninger skrevet av KI som gjentar andre deler, er foreslått fjernet for å komme under 5 000 også med overskrifter: én i 6.1 (27 ord), én i 7.3 (18 ord) og én i 2.2 (28 ord). Det er ikke gjort.
- Kl. 15:48 skrev prosjekteieren «bare behold de og bli ferdig med rapporten nå». De tre setningene i 6.1, 7.3 og 2.2 står fortsatt, og rapporten er ferdig:
  - Del 2–7 har 4 997 ord med `word_metrics.py` og 5 063 med overskrifter. «Ordantall» er «Ca. 5 000», og datoen er 15.12.2026.
  - Funnene som bevisst ikke er tatt inn: 4 (at KI vurderte språket), 8 (de viktigste vurderingene med egne ord), 9 (11 dager før nøkkelen ble rotert), 10 (eget eksempel i 6.1), 13 (lærdommen om CI i 7.2) og 14 (spriket mellom 7.4 og loggene).
  - Punktet om å velge funn er lukket i `issues.md`.
  - Det som gjenstår, gjør prosjekteieren selv: levere i WISEflow innen 15.12.2026 kl. 15:00, og finne ut hva «delvurdering 3» er.
- Kl. 15:52 ba prosjekteieren om å rette alle funnene og spurte hvor lang tid det tar. Prosjekteieren valgte «rett 4 funn, fjern 3 setninger». Funn 8 (egne ord) og 14 (7.4) er ikke rettet, fordi de krever prosjekteieren selv, og 7.4 skal skrives uten KI. Endringene:
  - Funn 4, i 4.4: «Språket i oppsummeringene ble vurdert av Claude, altså av KI.» Kilden er arkitektur-beslutningsloggen: «Oppsummeringene er lest av Claude».
  - Funn 9, i 5.5: «Ti av tegnene var det faste prefikset `sb_secret_`, så bare fem tegn av selve nøkkelen ble vist.» Kilden er øktlogg 915. Grunnen til at det tok 11 dager før nøkkelen ble rotert, er ikke skrevet, fordi den ikke står noe sted.
  - Funn 10, i 6.1: «Feilhåndteringen KI la inn i `getViewer` (se 3.3), ble for eksempel fjernet som død kode.» Kilden er KI-loggen: «fjern try/catch (død forsvarskode)».
  - Funn 13, i 7.2: «latt CI kjøre på hver pull request fra første story i stedet for fra 22. november».
  - Fjernet tre setninger som gjentok noe som står et annet sted: i 6.1 («Når mye kode lages raskt …»), i 7.3 («Gi alltid kontekst …») og i 2.2 («I planleggingen brukte jeg det …»).

  Del 2–7 har nå 4 980 ord (`word_metrics.py`), eller 5 046 med overskrifter. «Ordantall» er endret til «Ca. 4 980». Sikkerhetskopi i scratchpad: `Refleksjonsrapport-backup-før-siste-funn.md`. Av de 15 funnene er 13 rettet. 8 og 14 er prosjekteierens.
- Kl. 15:56 skrev prosjekteieren «rett funn 8». KI kan ikke skrive egne ord for prosjekteieren, så KI ba om svar på fire spørsmål. Prosjekteieren limte inn svarene. I punkt 3 sto det en plassholder i klammer og en instruks om å stryke den siste setningen hvis den ikke stemte. Prosjekteieren valgte alle fire områdene (database, innlogging, KI-integrasjonen og brukergrensesnittet) og ville beholde den siste setningen. Endringene:
  - 4.4: fem setninger skrevet av KI («netto positiv faktor …», «Den gjorde det mulig for én person …», «Den viktigste lærdommen …», «Gevinsten var heller ikke gratis …» og «KI kan skrive koden …») er erstattet av svar 1, som er hovedvurderingen, og svar 2, som er den største ulempen og står som eget avsnitt. SM-5-setningene og avsnittet om begrensninger står som før.
  - 5.3: de generelle setningene skrevet av KI om ferdigheter og «sirkel», og avsnittet om balanse, er erstattet av svar 3, om ferdighetene prosjekteieren ikke fikk øvd på, og svar 4, om hva prosjekteieren vil gjøre annerledes.
  - For å holde ordgrensen er to setninger skrevet av KI fjernet, fordi de nå gjentar det prosjekteieren selv skriver: «Totalt sett mener jeg sluttresultatet ble bedre med KI …» i 4.3 og «Noen ganger førte dette til at jeg fikk en løsning som fungerte …» i 4.2.

  Del 2–7 har nå 4 986 ord, eller 5 052 med overskrifter. «Ordantall» er endret til «Ca. 4 990». Sikkerhetskopi i scratchpad: `Refleksjonsrapport-backup-før-funn-8.md`. Av de 15 funnene er nå 14 rettet. Bare funn 14 gjenstår, og det gjelder 7.4, som skal skrives uten KI.
- Kl. 23:10 spurte prosjekteieren om rapporten var ferdig til levering. Den er sjekket uten funn: ingen merker eller plassholdere igjen, alle delene 1–8 er med, del 2–7 har 4 986 ord, og KI-bruken står i 4.2. Lenkene i del 8 svarer, og `docs/skjermbilder/kjerneflyt.webm` ligger på `main`. Etter ønske fra prosjekteieren har fila fått navnet `Documents\Programering med KI\Refleksjonsrapport G80-abdulla.md`, uten det doble punktumet. Innholdet er uendret (32 548 byte). Prosjekteieren leverer den selv i WISEflow.
- Kl. 23:13 skrev prosjekteieren «kan du rette 7 som du nevnte oppe», altså funn 14, spriket mellom 7.4 og loggene. Øktloggen for Story 1.1 viser code review med 30 funn og `npm test` 9/9, så kontrollen var med fra første story. Etter ønske fra prosjekteieren er én setning i 7.4 endret av KI, selv om 7.4 opprinnelig skulle skrives uten KI. Før: «I begynnelsen overlot jeg mye til Claude Code uten å kontrollere resultatet godt nok, og dette ga feil som det tok tid å rette.» Etter: «Code review og tester var med fra første story, men i begynnelsen overlot jeg mye til Claude Code uten å kontrollere resultatet godt nok selv, og dette ga feil som det tok tid å rette.» Meningen til prosjekteieren er beholdt, og resten av 7.4 er uendret. Del 2–7 har nå 4 997 ord, og «Ordantall» er «Ca. 5 000». Sikkerhetskopi i scratchpad: `Refleksjonsrapport-backup-før-7-4.md`. Alle 15 funnene er dermed rettet. 4.4 har en lignende setning med prosjekteierens egne ord fra funn 8, og den er ikke endret.
- Kl. 23:16 ba prosjekteieren om en ny sjekk av rapporten for feil. Tall, datoer, PR-numre, teknologi og sitater er sjekket mot repoet, KI-loggen, øktloggene og GitHub, og to faktafeil ble funnet. Kl. 23:18 skrev prosjekteieren «ja, rett skråstreken og PRD-setningen», og begge er rettet:
  - 3.1, utfordring 2: «manglet en skråstrek» er endret til «manglet en omvendt skråstrek». Regexen i PR #112 brukte `d+` i stedet for `\d+` (KI-loggen), så det var `\` som manglet.
  - 2.4, fase 1: «PRD-en og UX-dokumentene ble laget samme dag» er endret til «PRD-en ble oppdatert og UX-dokumentene laget samme dag». Den første PRD-en er fra 18. september, og KI-loggen sier at den ble oppdatert etter den nye briefen 11. oktober.

  Del 2–7 har nå 4 999 ord, og «Ordantall» er fortsatt «Ca. 5 000». Sikkerhetskopi i scratchpad: `Refleksjonsrapport-backup-før-skråstrek-og-prd.md`. Ikke endret: 7.3, der to avsnitt står uten tom linje mellom og derfor blir ett avsnitt i Markdown.
- Kl. 23:19 ba prosjekteieren om en ny sjekk av rapporten. Prompt-sitatene, «hvor står liken til appen», coachingplanen, tilbakemeldingene fra faglærer, PR #118, PR #138 og tallene i 5.2 stemmer. Én feil ble funnet: 3.1 sa at regelen om ustabile tester kom fra retroen for Epic 2, men den kom fra retroen for Epic 4 (tiltak 3 i `epic-4-retro-2026-11-22.md`). Kl. 23:20 skrev prosjekteieren «ja, rett 3.1 med Epic 4-retrospektiven»: «Retrospektiven førte til en regel i coachingplanen» er endret til «Epic 4-retrospektiven ga en regel i coachingplanen». Ordantallet er uendret, 4 999 ord i del 2–7. Sikkerhetskopi i scratchpad: `Refleksjonsrapport-backup-før-3-1-retro.md`.
- Kl. 23:33 ba prosjekteieren om en sjekk av at fila er Markdown. Den er det: `.md`, UTF-8 uten BOM, én H1, åtte H2 (del 1–8) og 23 H3, skillelinjer med tom linje foran, og alle `**` og backticks står i par. Det eneste funnet var at tre punkter i 2.4 startet med en dato («- 19. november:» osv.), som i CommonMark og GitHub-Markdown blir en nøstet nummerert liste. Det ble prøvd med en nøytral testlinje i GitHubs Markdown-API, uten tekst fra rapporten. Kl. 23:36 skrev prosjekteieren «ja, sett fet skrift på de tre datoene i 2.4», og datoene står nå som `**19. november:**`, `**25. november:**` og `**29. november:**`. Det gir vanlige punkter, og ordtallet er uendret (4 999 i del 2–7). Sikkerhetskopi i scratchpad: `Refleksjonsrapport-backup-før-fet-dato.md`.
- Kl. 23:38 ba prosjekteieren om en siste sjekk for feil. Hele rapporten er lest på nytt, og de automatiske sjekkene (plassholdere, doble mellomrom og ord, tegnsetting, Markdown og UTF-8) er rene. Én påstand stod to steder: 2.2 og 5.2 sa at hver økt hadde en øktlogg, men den første øktloggen er fra 28. oktober (fil 999, commit `c70587e`), og arbeidet før det, blant annet 18. september og 11. oktober, har ingen. Kl. 23:41 skrev prosjekteieren «ja, rett 2.2 og 5.2 om øktloggene»:
  - 2.2: «Etter hver økt ble det skrevet en øktlogg» er endret til «Fra 28. oktober fikk hver økt en øktlogg».
  - 5.2: «og det finnes en øktlogg for hver arbeidsøkt» er endret til «og det er ført øktlogger siden 28. oktober».

  Ordtallet er uendret, 4 999 ord i del 2–7. Ikke endret: 5.2 sier at PR-beskrivelsene er merket med Claude Code, og det gjelder 167 av 170 flettede PR-er (#1–#3 fra 11. oktober er ikke merket). Sikkerhetskopi i scratchpad: `Refleksjonsrapport-backup-før-øktlogger.md`.

## 2026-12-15 kl. 00:06 — Ali Yousef Abdulla

### Oppgave
Prosjekteieren sa at refleksjonsrapporten er levert. Leveringen skal stå i loggen og i `issues.md`.

### Plan
- Føre leveringen her og på punktet i `issues.md`. Rapporten endres ikke.

### Resultat
- Kl. 00:00 sa prosjekteieren at rapporten er levert i WISEflow. Fila som skulle leveres, er `Documents\Programering med KI\Refleksjonsrapport G80-abdulla.md` (se seksjonen over). Leveringen er oppgitt av prosjekteieren og ikke sjekket av Claude.
- Punktet om leveringen i `issues.md` er oppdatert. Det står fortsatt åpent, fordi det ikke er avklart hva «delvurdering 3» i oppgaveteksten er.
- Rettelsene fra kl. 23:33 og 23:38 i går følger PR [#191](https://github.com/IBE160-2026/G80-abdulla/pull/191), som ble flettet kl. 00:05, se [sluttsjekk-kodebase](907-2026-12-14-12-06-46-sluttsjekk-kodebase.md).
- Etter flettingen skrev prosjekteieren «det var ikke noe viktig så bare glem delvurderingen». Punktet i `issues.md` er derfor lukket: rapporten er levert, og «delvurdering 3» skal ikke følges opp.

### Åpne punkter
Ingen.
