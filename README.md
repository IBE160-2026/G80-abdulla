# LocalFix

LocalFix er en webapp der studenter og ansatte på campus ved Høgskolen i Molde kan melde fra om problemer de ser, som ødelagte gatelys, søppel, hull i veien eller farlige fortau. Andre kan bekrefte at de har sett det samme, og en moderator følger saken fra **Ny** via **Under behandling** til **Løst**. KI foreslår kategori og en kort oppsummering når du registrerer et problem.

Gruppeprosjekt (G80) i **IBE160 Programmering med KI** ved Høgskolen i Molde, høsten 2026.

<p>
  <img src="docs/skjermbilder/liste-360.png" alt="Lista over rapportene på en mobil, 360 px bred, med sortering, filterbrikker og rapportkort med kategori, status og hvor mange som har sett problemet" width="240">
  <img src="docs/skjermbilder/detalj-moderator-1280.png" alt="Detaljsiden til rapporten «Slukkede gatelys på gangveien» på 1280 px, med bilde, beskrivelse og moderatorpanelet med statusknappene og «Skjul rapport»" width="560">
</p>

_Til venstre lista på mobil (360 px), til høyre detaljsiden med moderatorpanelet (1280 px). Begge viser testdataene._

- **Testdekning:** hvilke tester som dekker hvert krav, og hva som er sjekket for hånd, står i [docs/testdekning.md](docs/testdekning.md).
- **Skjermopptak:** [docs/skjermbilder/kjerneflyt.webm](docs/skjermbilder/kjerneflyt.webm) viser kjerneflyten på halvannet minutt, uten lyd (åpnes i Chrome, Firefox eller Edge): logge inn, filtrere, bekrefte, registrere med KI-forslag og bilde, og som moderator sortere, endre status og skjule. Det er reserven hvis du ikke får startet Docker.

## Status

✅ **v1 er ferdig: alle fire epicene er implementert og testet.**

- **Epic 1, lista og detaljsiden:** startpakken, lokal Supabase med testdata, testkommandoen, lista over rapportene, detaljsiden og reglene for bilder.
- **Epic 2, konto og registrering:** konto og innlogging, registrering med KI-forslag og bilde uten metadata, og valget av KI-leverandør med testsettet (SM-5).
- **Epic 3, finne og bekrefte:** filtrering og sortering, «Mine rapporter» og «Jeg har også sett dette».
- **Epic 4, moderering og sensor:** moderatoren endrer status og skjuler og viser rapporter, og README, testdekningen, skjermbildene og skjermopptaket er klare for sensor.

**Offentlig demo:** [https://g80-abdulla.vercel.app](https://g80-abdulla.vercel.app). Demoen har de samme oppdiktede testdataene og testbrukerne som den lokale appen (se [Testbrukere](#testbrukere)), og KI-en er i mock-modus. Registrering av nye kontoer er slått av. Alle som har lenken, kan logge inn med testbrukerne og se det andre skriver, så demoen tar ikke imot ekte personopplysninger. Den kjører på Vercel og Supabase Cloud (eu-west-1, Irland) og følger `main`, men er ikke appen satt i drift. Det som teller for vurderingen, er den lokale appen etter stegene under.

### Begrensninger i v1

Dette er bevisste valg i [PRD-en (§6.2)](docs/planning-artifacts/prds/prd-LocalFix-2026-09-18/prd.md#62-ute-av-omfang-for-v1) og kjente hull i [testdekningen](docs/testdekning.md):

- Appen kjører bare lokalt med oppdiktede testdata og er ikke satt i drift for ekte brukere. Den offentlige demoen er heller ikke drift.
- Glemt passord og sletting av konto finnes ikke, og en rapport kan ikke redigeres eller slettes etter innsending. Moderatorrollen kan bare gis med SQL.
- Ingen varsler, sanntidsoppdatering, kart eller kobling til kommunen.
- KI-en er i mock-modus lokalt. Cloudflare Workers AI er valgt etter SM-5-testen, mens Groq og Mistral ikke er målt.
- Appen kan installeres som PWA, men har ingen service worker, så den virker ikke uten nett. Å legge den til på hjemskjermen er ikke prøvd på en telefon.
- README-stegene er prøvd av utvikleren på Windows 11 og i CI på Ubuntu, men ikke av en som ikke kjenner prosjektet, og ikke på macOS. Tilgjengeligheten er sjekket med axe og tastatur, men ikke med skjermleser.

## Kom i gang

Appen kjører helt lokalt. Du trenger ingen nøkler, kontoer eller betalte tjenester: databasen, innloggingen og bildelagringen kjører i Docker, og KI-en er i mock-modus.

Stegene er prøvd på Windows 11 og på Ubuntu i CI (GitHub Actions). macOS er ikke prøvd. Står du fast, se [Feilsøking](#feilsøking).

### Rask vei for sensor

Har du 15–20 minutter, holder dette:

1. Følg steg 1–3 under. Med Docker Desktop og Node 24 på plass tar det rundt 10 minutter første gang, mest for å laste ned Docker-bildene.
2. Logg inn med [testbrukerne](#testbrukere), og prøv appen [som bruker](#som-bruker) og [som moderator](#som-moderator).
3. Kjør de to raskeste delene av testene. `npm run test:unit` tok 15 sekunder og trenger ikke Supabase. `npm run test:db` tok 54 sekunder med Supabase i gang og Docker-bildet `supabase/pg_prove` lastet ned fra før. Første gang tar den lenger tid, fordi bildet lastes ned. Begge er målt 2026-12-06.
4. Hele `npm test`, også de rundt 280 Playwright-testene, tar nesten 30 minutter første gang. Den kjøres på en ny Ubuntu-kjører hos GitHub ved hver pull request mot `main` som endrer kode. Kjøringene og tiden for hvert steg står under [Actions → npm test](https://github.com/IBE160-2026/G80-abdulla/actions/workflows/npm-test.yml).

Får du ikke Docker til å virke, viser [skjermopptaket](docs/skjermbilder/kjerneflyt.webm) kjerneflyten.

### 1. Installer Docker Desktop først

Lokal Supabase kjører i Docker, så uten Docker starter ikke appen.

1. Last ned og installer [Docker Desktop](https://www.docker.com/products/docker-desktop/) (Windows, macOS eller Linux). På Windows bruker Docker Desktop WSL 2.
2. Start Docker Desktop og vent til den sier at motoren kjører.
3. Sjekk at Docker virker:

   ```sh
   docker run hello-world
   ```

### 2. Forutsetninger

| Verktøy        | Versjon                                      | Sjekk            |
| -------------- | -------------------------------------------- | ---------------- |
| Docker Desktop | 4.x (testet med 4.98.0)                      | `docker version` |
| Node.js        | 24 LTS (står i `.nvmrc`; testet med 24.19.0) | `node --version` |
| npm            | 11 (følger med Node 24; testet med 11.17.0)  | `npm --version`  |
| Git            | hvilken som helst nyere                      | `git --version`  |

Supabase CLI trenger du ikke installere selv. Den er en devDependency (`supabase` 2.122.1) og kjøres med `npx supabase`.

**Bruk Node 24, ikke 26.** Appen er bygd og testet på Node 24 LTS, både lokalt og i CI, som leser versjonen fra `.nvmrc`. `package.json` krever `^24.0.0`, og `.npmrc` har `engine-strict=true`, så `npm ci` stopper på en annen versjon i stedet for å installere avhengighetene på en Node-versjon de ikke er testet med. Slik bytter du til Node 24:

- **Windows** med [nvm-windows](https://github.com/coreybutler/nvm-windows): `nvm install 24` og så `nvm use 24`.
- **macOS, Linux og WSL** med [nvm](https://github.com/nvm-sh/nvm): `nvm install` og så `nvm use` i prosjektmappen. Begge leser `.nvmrc`.
- Eller installer Node 24 LTS fra [nodejs.org](https://nodejs.org/en/download).

`node --version` skal vise `v24`.

### 3. Start appen

Kjør kommandoene fra en terminal. På Windows virker PowerShell, Git Bash og WSL.

**Klon til en kort sti på Windows**, for eksempel `C:\dev`. Noen filer i repoet har lange stier, og i en mappe som allerede ligger dypt, stopper `git clone` med `Filename too long`.

```sh
git clone https://github.com/IBE160-2026/G80-abdulla.git
cd G80-abdulla
npm ci
npx supabase start
```

`npx supabase start` skriver ut adresser og nøkler for den lokale Supabase-instansen når den er ferdig. Kopier så eksempelfila til `.env` (kommandoen virker også i PowerShell):

```sh
cp .env.example .env
```

`.env.example` har allerede adressen og den offentlige nøkkelen for lokal Supabase. Det er standardverdiene til Supabase CLI, så de er like på alle maskiner og ikke hemmelige. Du trenger ikke endre noe. Start så appen:

```sh
npm run dev
```

Åpne [http://localhost:3000](http://localhost:3000), eller adressen `npm run dev` skriver ut hvis port 3000 er i bruk (se [Feilsøking](#feilsøking)). Lista viser åtte rapporter fra testdataene, nyeste først, som på skjermbildet øverst.

**Første oppstart tar tid.** Første gang laster `npx supabase start` ned sju Docker-bilder, til sammen omtrent 1,1 GB (omtrent 4 GB på disk etter utpakking). Ved en måling 2026-11-22 tok det 7 minutter og 25 sekunder, og på en linje med 2–5 Mbit/s tok det omtrent 55 minutter. Senere oppstarter tok 37 sekunder, fordi bildene ligger lagret i Docker.

### Stopp og start igjen

```sh
npx supabase stop     # stopper Supabase og beholder dataene
npx supabase start    # starter den igjen
```

## Bruke appen

### Testbrukere

`npx supabase start` og `npx supabase db reset` legger inn faste testdata fra `supabase/seed.sql`: fem kontoer og ni rapporter i alle kategorier og statuser, der én er skjult. Tre av rapportene har bilde, også den skjulte. Alle kontoene har samme passord.

| E-post                         | Passord         | Rolle     | Brukes til                              |
| ------------------------------ | --------------- | --------- | --------------------------------------- |
| `moderator@localfix.test`      | `localfix-test` | moderator | Ser også skjulte rapporter              |
| `bruker1@localfix.test`        | `localfix-test` | user      | Har skrevet testrapporter               |
| `bruker2@localfix.test`        | `localfix-test` | user      | Har skrevet testrapporter               |
| `kjerneflyt360@localfix.test`  | `localfix-test` | user      | Satt av til kjerneflyttesten på 360 px  |
| `kjerneflyt1280@localfix.test` | `localfix-test` | user      | Satt av til kjerneflyttesten på 1280 px |

v1 bruker bare oppdiktede testdata og behandler ingen personopplysninger. Kontoene, e-postadressene og rapporttekstene er oppdiktet, og domenet `localfix.test` finnes ikke. Testbildene er CC0-bilder fra Wikimedia Commons uten ansikter, lesbare bilskilt eller metadata. Kilde og lisens for hvert bilde står i [`supabase/KILDER-seed-images.md`](supabase/KILDER-seed-images.md). Registreringen godtar likevel hvilken som helst e-postadresse, så bruk en oppdiktet adresse, for eksempel på `localfix.test`, når du oppretter en konto lokalt.

### Logg inn

Åpne menyen ☰ øverst til høyre og velg «Logg inn». Skriv inn en av e-postadressene i tabellen over og passordet `localfix-test`. Etterpå er du tilbake på siden du kom fra, og menyen viser e-postadressen din, «Logg ut» og, for `moderator@localfix.test`, merkelappen «Moderator».

Lokalt kan du også opprette en ny konto med «Registrer konto» på innloggingssiden. Passordet må ha minst 6 tegn, og kontoen er innlogget med en gang, uten e-postbekreftelse. I den offentlige demoen er registrering slått av, og skjemaet gir en feilmelding. Glemt passord og sletting av konto finnes ikke i v1.

En ny konto får alltid rollen `user`. Rollen kan bare endres med SQL som `postgres`, for eksempel i Supabase Studio:

```sql
update public.profiles set role = 'moderator'
where id = (select id from auth.users where email = 'navn@localfix.test');
```

Svaret skal være `UPDATE 1`. Står det `UPDATE 0`, finnes ikke e-postadressen, og ingen rolle er endret.

### Som bruker

- **Lista** viser alle synlige rapporter, nyeste først. Hvert kort viser kategori, status, oppsummering eller beskrivelse og «N har sett dette», og åpner detaljsiden med hele rapporten, bildet og «Sist oppdatert».
- **Filtrere og sortere:** brikkene over kortene filtrerer på kategori og status, og sorteringen bytter mellom «Nyeste» og «Flest har sett». Valget står i adressen, for eksempel `?category=lighting&status=new&sort=confirmations`, så en omlasting eller en delt lenke gir samme visning. Når du er innlogget, står «Mine rapporter» først i brikkeraden og viser bare rapportene du selv har registrert.
- **Registrere:** «Registrer problem» i topplinja (fra 640 px) eller «+»-knappen på lista (under 640 px). Når du forlater beskrivelsen, foreslår KI-en kategori og en kort oppsummering du kan endre. Får den det ikke til, velger du kategori selv. Lokalt er KI-en i mock-modus og velger kategori etter ord i beskrivelsen: «gatelys» eller «lys» gir Belysning, «søppel» gir Søppel, «hærverk» eller «knust» gir Skadeverk, og «hull» eller «fortau» gir Vei og fortau. Andre beskrivelser gir Annet. Oppsummeringen er første setning i beskrivelsen. Skriv `ingenforslag` i beskrivelsen for å se skjemaet uten forslag. Du kan legge ved et bilde (JPEG, PNG eller WebP). Store bilder gjøres mindre i nettleseren før de sendes, grensen er 5 MiB, og serveren fjerner posisjon og andre metadata fra bildet før det lagres.
- **Bekrefte:** «Jeg har også sett dette» på detaljsiden til en annens rapport, én gang per rapport. Telleren går opp med én.
- **Bilder:** i testdataene har «Slukkede gatelys på gangveien» og «Hull i asfalten ved P2» bilde, og kortene deres i lista har et lite bildeikon. Bildet hentes med en signert lenke som virker i 60 sekunder, så last siden på nytt hvis det ikke vises.

En besøkende som prøver å registrere eller bekrefte, sendes til innlogging og tilbake.

### Som moderator

Logg inn som `moderator@localfix.test`. Moderatoren ser alt en vanlig bruker ser, og i tillegg:

- **Skjulte rapporter** står blandet inn i lista, merket «Skjult» og med grå bakgrunn. Alle andre ser dem ikke, heller ikke den som sendte dem inn, og en direkte lenke gir 404. I testdataene er «Blinkende lys i trappa» skjult.
- **Panelet «Moderator»** står nederst på detaljsiden til hver rapport, som på skjermbildet øverst. Det viser statusen og bare knappene til nabostatusene, så statusen flyttes ett steg om gangen: Ny ↔ Under behandling ↔ Løst. På en rapport som er Under behandling, er knappene «← Ny» og «Løst →». «Sist oppdatert» flyttes til tidspunktet for endringen, og andre ser den nye statusen neste gang de laster siden.
- **«Skjul rapport»** står under statusknappene og åpner dialogen «Skjule rapporten?». «Skjul rapport» i dialogen skjuler rapporten, og «Avbryt» eller Escape lukker dialogen uten endring. Ingenting slettes.
- **«Vis rapport»** står der i stedet når rapporten er skjult, og viser den igjen med en gang, uten dialog.

Reglene håndheves i databasen, ikke bare i grensesnittet. En vanlig bruker som prøver å endre status eller skjule en rapport rett mot API-et, får 403, og en besøkende som ikke er logget inn, får 401.

## Kjør testene

Testene trenger det samme som appen: avhengighetene fra `npm ci`, fila `.env` og lokal Supabase i gang (se [Start appen](#3-start-appen)). Uten `.env` stopper testene med en melding om at en variabel mangler. Nettleseren til Playwright installerer du én gang:

```sh
npx supabase start
npx playwright install chromium
npm test
```

På Linux trenger Chromium også systembiblioteker. Bruk da `npx playwright install --with-deps chromium`, som CI gjør. Kommandoen installerer bibliotekene med `sudo`.

`npm test` kjører alt med én kommando, i denne rekkefølgen:

1. **Vitest:** ren logikk og komponenter i `features/` og `shared/`, og sjekker av oppsettet til Vitest og Playwright.
2. **Databasetestene:** tilbakestiller den lokale databasen (`npx supabase db reset`), tester rettighetsreglene og bildereglene med pgTAP (`supabase/tests/`), logger inn med hver testbruker i tabellen over og lager signerte lenker til testbildene.
3. **Playwright (`e2e/`):** tilbakestiller databasen, bygger appen (`next build`) og starter den med `next start` på port 3100, så en åpen `npm run dev` på port 3000 ikke blir testet. Testene kjører i to skjermbredder, 360 og 1280 px, og sjekker tilgjengelighet med axe. Til slutt kjører prosjektet `reset` testene som trenger andre data enn seed, for eksempel 500 ekstra rapporter eller en tom database.

KI-en går alltid i mock-modus i testene, også om `.env` har `AI_PROVIDER=openai`. `npm test` tilbakestiller den lokale databasen, så data du har lagt inn selv mens du prøvde appen, forsvinner. Når testene er ferdige, har databasen seed-dataene igjen.

| Kommando            | Hva den kjører                                                                                                                                                              |
| ------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `npm test`          | Vitest, databasetestene og deretter Playwright                                                                                                                              |
| `npm run test:unit` | Bare Vitest for ren logikk, uten Supabase og bygg (rundt 15 sekunder)                                                                                                       |
| `npm run test:db`   | `db reset`, en sjekk av at `shared/supabase/database.types.ts` er lik skjemaet, pgTAP (`supabase/tests/`) og Vitest-testene mot lokal Supabase (`features/**/*.db.test.ts`) |
| `npm run test:e2e`  | Bare Playwright, med `db reset` før bygget og flere `db reset` i prosjektet `reset`                                                                                         |
| `npm run db:types`  | Genererer `shared/supabase/database.types.ts` fra den lokale databasen. Kjøres etter hver ny migrering, og fila committes                                                   |

Utskriften viser antall tester som besto. `npx playwright show-report` åpner rapporten fra siste Playwright-kjøring.

**Forventet tid:** 10–16 minutter for `npm test`, og nesten 30 minutter første gang med alt som skal lastes ned. Ved en måling 2026-11-22 i en ny klone, uten Docker-bilder og Chromium fra før, tok `npm ci` 39 s, `npx supabase start` 7 min 25 s, `npx playwright install chromium` 2 min 27 s og første `npm test` 15 min 41 s, til sammen 27 minutter. Mest tid går til de rundt 280 Playwright-testene, `db reset` og `next build`.

Har du kort tid, se [Rask vei for sensor](#rask-vei-for-sensor).

Hvilke tester som dekker hvert krav (FR-1–FR-9, NFR-1–NFR-8 og SM-1–SM-7), hva som er sjekket for hånd, og hvor det er hull, står i [docs/testdekning.md](docs/testdekning.md).

## Feilsøking

**Docker virker ikke.** Da starter verken appen eller testene. [Skjermopptaket](docs/skjermbilder/kjerneflyt.webm) viser kjerneflyten, [docs/testdekning.md](docs/testdekning.md) viser hvordan hvert krav er testet, og [CI-kjøringene](https://github.com/IBE160-2026/G80-abdulla/actions/workflows/npm-test.yml) viser `npm test` kjørt fra en ren klone.

**`npm ci` stopper med `EBADENGINE`.** Du har en annen Node-versjon enn 24, for eksempel 26 eller 22. Meldingen ser slik ut (forkortet):

```
npm error code EBADENGINE
npm error engine Unsupported engine
npm error engine Not compatible with your version of node/npm: undefined
npm error notsup Not compatible with your version of node/npm: undefined
npm error notsup Required: {"node":"^24.0.0"}
npm error notsup Actual:   {"node":"v26.…","npm":"…"}
```

Bytt til Node 24 som beskrevet under [Forutsetninger](#2-forutsetninger), og kjør `npm ci` på nytt.

**`git clone` stopper med `Filename too long`.** Klon til en kort sti, for eksempel `C:\dev`.

**`npx supabase start` stopper med `toomanyrequests: Rate exceeded`.** `public.ecr.aws` stenger for mange forespørsler. Supabase CLI prøver på nytt selv, og to av bildene (`postgres-meta` og `kong`) kan da komme fra `ghcr.io/supabase/`. Stopper kommandoen likevel, kjører du `npx supabase start` på nytt. Bildene som allerede er lastet ned, beholdes.

**`npx supabase start` sier at en port er i bruk** (`port is already allocated`). Et annet Supabase-prosjekt på maskinen bruker trolig de samme portene, for eksempel 54321 og 54322. `npx supabase stop --all` stopper alle lokale Supabase-prosjekter og beholder dataene deres. Kjør så `npx supabase start` på nytt.

**Port 3000 er i bruk.** `npm run dev` bytter da til en ledig port, for eksempel 3001, og skriver ut adressen. Åpne den. På `http://localhost:3000` svarer et annet program, kanskje en annen app.

**Appen stopper og sier at en variabel mangler.** `.env` finnes ikke, eller den mangler en verdi. Kopier eksempelfila med `cp .env.example .env`, som under [Start appen](#3-start-appen).

**`npm test` sier at `chrome-headless-shell.exe` mangler.** Første gang laster `npx playwright install chromium` ned nettleseren, og `npx supabase test db` laster ned Docker-bildet `supabase/pg_prove`. Brytes nedlastingen, kan kommandoen likevel avslutte uten feil. Kjør den da på nytt.

**`npm test` stopper med `http://localhost:3100 is already used`.** Playwright starter appen selv på port 3100 og bruker ikke en server som kjører fra før. Ofte er det en `next start` fra en tidligere testkjøring som ikke ble avsluttet. Finn og stopp prosessen (`netstat -ano | findstr :3100` på Windows, `lsof -i :3100` ellers), og kjør `npm test` på nytt.

**Bildet feiler med «Kunne ikke laste opp bildet. Prøv igjen.»** Går en rapport uten bilde gjennom, står årsaken i serverloggen (terminalen der `npm run dev` eller `next start` kjører). Linjen `createReport bilde_unavailable` betyr at `sharp` ikke lar seg laste på maskinen (kjør `npm ci` på nytt, og sjekk at programkontrollen ikke blokkerer filene i `node_modules/@img`). `createReport opplasting_<kode>` betyr at lagringen svarte med en feil (sjekk at `npx supabase status` viser at Storage kjører). Loggen har aldri filnavn, sti eller tekst fra rapporten.

## For utviklere

### Miljøvariabler

Alle variablene står i `.env.example`, og `shared/lib/env.ts` validerer dem når appen starter. Mangler en verdi, stopper appen med en melding som sier hvilken variabel det gjelder. `.env` står i `.gitignore`, og repoet har ingen nøkler.

| Variabel                                | Standard                 | Forklaring                                                                                                                                                                                                                                                                                                                                               |
| --------------------------------------- | ------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `NEXT_PUBLIC_SUPABASE_URL`              | `http://127.0.0.1:54321` | Adressen til lokal Supabase                                                                                                                                                                                                                                                                                                                              |
| `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`  | lokal standardnøkkel     | Den offentlige nøkkelen fra `npx supabase status`                                                                                                                                                                                                                                                                                                        |
| `AI_PROVIDER`                           | `mock`                   | `mock` trenger ingen nøkkel og gjør ingen nettverkskall, og svarer etter nøkkelord i beskrivelsen (se [Som bruker](#som-bruker)). `openai` bruker et OpenAI-kompatibelt API (`POST {AI_BASE_URL}/chat/completions`). Svaret valideres alltid, og feil, ugyldig svar eller mer enn 5 sekunder gir «ingen forslag». Høyst 2000 tegn av beskrivelsen sendes |
| `AI_BASE_URL`, `AI_MODEL`, `AI_API_KEY` | tomme                    | Påkrevd bare når `AI_PROVIDER=openai`                                                                                                                                                                                                                                                                                                                    |

### Lokal Supabase

`supabase/config.toml` slår av Realtime, Edge Functions, Analytics og e-posttesting, som appen ikke bruker. Da laster første oppstart ned mindre, og Docker-daemonen trenger ikke eksponeres på Windows. E-postbekreftelse er slått av (`enable_confirmations = false`), så nye brukere kan logge inn med en gang. Derfor har appen heller ingen sider for bekreftelse, glemt passord eller nytt passord. Minste passordlengde er 6 tegn (`minimum_password_length`), og `shared/lib/limits.ts` har samme tall. Bucketen `report-images` for bildene er privat og godtar JPEG, PNG og WebP på høyst 5 MiB. Testbildene i `supabase/seed-images/` lastes opp ved `npx supabase start` og `npx supabase db reset`.

Supabase Studio, et grensesnitt for den lokale databasen, ligger på [http://127.0.0.1:54323](http://127.0.0.1:54323) mens Supabase kjører.

### Velge KI-leverandør (SM-5)

`evals/sm5/` har 20 oppdiktede norske beskrivelser med fasit, fire per kategori, og et skript som sender dem gjennom `features/registrering/ai`, den samme modulen som appen bruker. `npm run eval:sm5` viser fasit, svar, status og svartid for hvert kall, og til slutt en avgjørelse mot kravene i PRD §11 og FR-4: minst 16 riktige av 20, alle svar gyldige og alle under 5 sekunder. At oppsummeringene er på norsk bokmål, leser du selv. Med `AI_PROVIDER=mock` sier skriptet først og sist at resultatet ikke sier noe om kvalitet. Bare de 20 testtekstene sendes ut.

For å teste en leverandør legger du verdiene i en egen fil som git ignorerer, for eksempel `.env.groq`:

```
AI_PROVIDER=openai
AI_BASE_URL=<adressen til OpenAI-kompatibelt API, uten /chat/completions>
AI_MODEL=<modellnavnet fra leverandørens konsoll>
AI_API_KEY=<nøkkelen din>
```

og kjører `npm run eval:sm5 -- --mode groq`. Skriptet leser `.env`, `.env.local`, `.env.groq` og `.env.groq.local`, og de senere vinner. Variabler som er satt i skallet, vinner over filene. Har du en `.env.local` med en annen leverandør, er det derfor den som måles. Det er 2 sekunders pause mellom kallene, så gratisgrensene ikke gir 429, og nøkkelen skrives aldri ut. Kjør alt om igjen hvis prompten, adapteren eller testsettet endres, og før resultatet i `docs/beslutninger/arkitektur-beslutningslogg.md`.

**Valget (2026-11-18):** Cloudflare Workers AI med `@cf/openai/gpt-oss-20b`. Den traff 19 av 20 i to kjøringer, ga gyldig svar 20 av 20 ganger og svarte på høyst 2,8 s. Gemma 4 26B A4B, som var det foreløpige valget, var for treg, og `gpt-oss-120b` besto med 18 av 20, men er ikke bedre. Groq og Mistral er ikke målt. For å bruke Cloudflare setter du `AI_PROVIDER=openai` og de tre `AI_*`-variablene i `.env` (eksempel i `.env.example`). Du trenger en Cloudflare-konto-ID og et API-token med Workers AI-tillatelse, og tokenet skal aldri i git. Adapteren sender `reasoning_effort: "low"` og `max_tokens: 1000`, som bare er sjekket mot Cloudflare, så kjør `npm run eval:sm5` mot en ny leverandør før du bytter.

### Skjermbilder og skjermopptak

Skjermbildene øverst og skjermopptaket i `docs/skjermbilder/` lages med Playwright fra testdataene. Skriptene er ikke en del av `npm test`, og de starter verken appen eller Supabase. Start appen i én terminal. Med et bygg i stedet for `npm run dev` går opptaket i jevnt tempo:

```sh
npx next build
npx next start
```

Kjør så skriptene i en annen terminal, fra prosjektmappen:

```sh
node scripts/skjermbilde.mjs
npx supabase db reset
node scripts/opptak.mjs
npx supabase db reset
```

Begge bruker [http://localhost:3000](http://localhost:3000), og en annen adresse gis som argument, for eksempel `node scripts/skjermbilde.mjs http://localhost:3100`. `skjermbilde.mjs` endrer ingen data. `opptak.mjs` lager `kjerneflyt.webm` (1280 × 720) og endrer data: bruker1 bekrefter og registrerer en rapport, og moderatoren flytter statusen og skjuler den. Derfor står `npx supabase db reset` både før og etter, og KI-en må være i mock-modus, som i `.env.example`.

## Teknologi

- Next.js 16 (App Router, React 19) med shadcn/ui og Tailwind CSS 3.4, mobile-first og installerbar som PWA (uten service worker)
- Supabase (PostgreSQL 17, innlogging og bildelagring), kjørt lokalt i Docker
- `sharp` på serveren: fjerner posisjon og andre metadata (EXIF) fra opplastede bilder og retter dem før de lagres
- KI-kategorisering via en språkmodell med gratisnivå, og en mock-modus som gjør at appen kan kjøres uten API-nøkkel

De eksakte versjonene står i `package.json` og Stack-tabellen i [arkitekturen](docs/planning-artifacts/architecture/architecture-LocalFix-2026-10-28/ARCHITECTURE-SPINE.md#stack).

## Mappestruktur

Koden er delt etter funksjon («vertical slices»). Hver funksjon har sin egen mappe i `features/`, og det flere funksjoner bruker, ligger i `shared/`. Reglene og hele treet står i [arkitekturen](docs/planning-artifacts/architecture/architecture-LocalFix-2026-10-28/ARCHITECTURE-SPINE.md#structural-seed) (AD-16 og «Structural Seed»).

```text
app/                 sidene og rutene (Next.js App Router)
features/            én mappe per funksjon
  rapporter/         lista, detaljsiden, filteret og «Mine rapporter»
  registrering/      skjemaet for ny rapport, bildet og KI-forslaget (ai/)
  auth/              innlogging, registrering og brukermenyen
  bekreftelser/      «Jeg har også sett dette»
  moderering/        status og skjuling
shared/              felles kode: ui/ (shadcn/ui), layout/, report/, supabase/ og lib/
supabase/            migrations/ (tabeller og regler), seed.sql og seed-images/ (testdata), tests/ (pgTAP)
e2e/                 Playwright-testene, med axe for tilgjengelighet
evals/sm5/           testsettet som ble brukt til å velge KI-leverandør (SM-5)
scripts/             databasetypene, skjermbildene og skjermopptaket
public/icons/        ikonene til PWA-en
docs/                planlegging, beslutninger, KI-logg, testdekning og skjermbilder
.logs/               sesjonslogg for hver arbeidsøkt med Claude Code
.github/workflows/   CI: npm test ved hver pull request
.claude/ og _bmad/   verktøy for Claude Code: BMAD-skillene, designskillen Impeccable og sesjonslogg-skillen
```

Filene i roten, utenom vanlig oppsett for Next.js, TypeScript, ESLint og Tailwind:

- `proxy.ts` fornyer innloggingen ved hver forespørsel (fra startpakken), og `instrumentation.ts` stopper serveren ved oppstart hvis `.env` er ugyldig.
- `vitest.config.test.ts` og `playwright.config.test.ts` tester selve testoppsettet, for eksempel at Playwright alltid kjører KI-en i mock-modus, og at et vanlig `npm test` ikke sender ekte KI-kall fra SM-5-testene. De kjøres med `npm run test:unit`.
- `DESIGN.md` og `PRODUCT.md` brukes av designskillen Impeccable (se [Dokumentasjon](#dokumentasjon)), og `CLAUDE.md` er instruksen til Claude Code.

## Dokumentasjon

| Dokument                                                                                                                                              | Innhold                                                                                                                    |
| ----------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------- |
| [Product brief](docs/planning-artifacts/briefs/brief-LocalFix-2026-09-18/brief.md)                                                                    | Problem, løsning, målgruppe og omfang                                                                                      |
| [Brief: addendum](docs/planning-artifacts/briefs/brief-LocalFix-2026-09-18/addendum.md)                                                               | Konkurrentresearch og parkerte idéer                                                                                       |
| [PRD](docs/planning-artifacts/prds/prd-LocalFix-2026-09-18/prd.md)                                                                                    | Krav (FR-1 til FR-9), brukerreiser og suksessmetrikker                                                                     |
| [PRD: addendum](docs/planning-artifacts/prds/prd-LocalFix-2026-09-18/addendum.md)                                                                     | Teknisk retning, tilgangskontroll og KI-testsett                                                                           |
| [docs/testdekning.md](docs/testdekning.md)                                                                                                            | Hvilke tester som dekker hvert krav, og hva som er sjekket for hånd                                                        |
| [docs/readme-sjekkliste.md](docs/readme-sjekkliste.md)                                                                                                | Sjekkliste og skjema for en som prøver README-en uten å kjenne prosjektet (SM-7)                                           |
| [docs/skjermbilder/](docs/skjermbilder/)                                                                                                              | Skjermbildene i README og skjermopptaket av kjerneflyten                                                                   |
| [DESIGN.md](DESIGN.md)                                                                                                                                | Utseendet: fargetokens, typografi og komponenter. Ligger i roten, der designskillen Impeccable leser den                   |
| [PRODUCT.md](PRODUCT.md)                                                                                                                              | Kort produktsammendrag for Impeccable, hentet fra PRD-en                                                                   |
| [UX](docs/planning-artifacts/ux-designs/ux-LocalFix-2026-10-11/)                                                                                      | `EXPERIENCE.md` (oppførsel) og skisser i `mockups/`                                                                        |
| [Arkitektur](docs/planning-artifacts/architecture/architecture-LocalFix-2026-10-28/ARCHITECTURE-SPINE.md)                                             | Arkitekturbeslutninger (AD-1 til AD-16), datamodell, stack og mappestruktur. Vurderingene ligger i `reviews/` ved siden av |
| [Epics og stories](docs/planning-artifacts/epics.md)                                                                                                  | Fire epics med stories og akseptansekriterier                                                                              |
| [Research: KI-leverandør](docs/planning-artifacts/research/technical-ki-leverandor-gratisniva-norsk-klassifis-2026-10-28/research.md)                 | Språkmodeller med gratisnivå og norsk kvalitet                                                                             |
| [Research: brukerstemmer og konkurrenter](docs/planning-artifacts/research/user-voice-brukerstemmer-og-konkurrenter-for-lokal-2026-10-29/research.md) | Hva brukere sier om lignende løsninger, og hvordan LocalFix skiller seg ut                                                 |
| [Research: personvern](docs/planning-artifacts/research/domain-personvern-bilder-og-rapporter-2026-11-06/research.md)                                 | Personvernkrav for bilder og rapporter: hva som gjelder i v1 og hva som må på plass før drift                              |
| [Research: konkurrenter](docs/planning-artifacts/research/competition.md)                                                                             | Hva studenter og ansatte på campus kan bruke i dag i stedet for LocalFix                                                   |
| [docs/coaching-plan.md](docs/coaching-plan.md)                                                                                                        | Hvordan jeg bruker Claude Code som coach fra epics og stories til ferdig app                                               |
| [docs/implementation-artifacts/](docs/implementation-artifacts/)                                                                                      | Spec for hver story, retroer og sprintstatus (`sprint-status.yaml`)                                                        |
| [docs/ki-logg.md](docs/ki-logg.md)                                                                                                                    | Hvordan KI er brukt i hver økt, hva jeg bestemte og hva jeg avviste                                                        |
| [.logs/](.logs/)                                                                                                                                      | Sesjonslogg for hver arbeidsøkt med Claude Code (oppgave, plan, resultat) og `issues.md` med åpne punkter                  |
| [docs/beslutninger/](docs/beslutninger/)                                                                                                              | Fortløpende beslutningslogger fra hver planleggingsfase                                                                    |
| [docs/tilbakemeldinger/](docs/tilbakemeldinger/)                                                                                                      | Tilbakemeldinger fra faglærer på briefen og PRD-en                                                                         |

`docs/planning-artifacts/` er den ene kilden for brief, PRD, UX, arkitektur, research og epics (BMAD-ens mappe). Det finnes ingen kopier av dem i `docs/`. Unntaket er `DESIGN.md`, som bare ligger i roten, der koden og designskillen Impeccable leser den.

## Arbeidsflyt

Prosjektet er planlagt og bygd med Claude Code og BMAD-metoden. [docs/ki-logg.md](docs/ki-logg.md) viser for hver økt hva KI-en foreslo, hva jeg bestemte og hva jeg avviste, og [docs/coaching-plan.md](docs/coaching-plan.md) beskriver hvordan jeg bruker Claude Code som coach.

- **Planlegging:** product brief → PRD → UX → arkitektur → epics og stories, med research der beslutningene trengte det. Valgene i hver fase står i [beslutningsloggene](docs/beslutninger/).
- **Hver story:** en spec med akseptansekriterier i [docs/implementation-artifacts/](docs/implementation-artifacts/), en egen branch og en pull request inn i `main`. Før fletting er koden sjekket av flere uavhengige KI-gjennomganger, blant annet Blind Hunter og Edge Case Hunter, og hvert funn er vurdert i spec-ens «Review Triage Log».
- **CI:** `npm test` kjører på en ny Ubuntu-kjører ved hver pull request mot `main` ([npm-test.yml](.github/workflows/npm-test.yml)).
- **Retro:** etter hver epic og for hele v1. Handlingspunktene følges opp i `sprint-status.yaml`.
- **Sesjonslogg:** hver arbeidsøkt med Claude Code er logget i [.logs/](.logs/) med oppgave, plan og resultat, og åpne punkter samles i `issues.md`.

## Medlemmer

- Ali Yousef Abdulla
