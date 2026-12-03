---
topic: LocalFix research
updated: 2026-11-29T15:20
---

Hentet fra `.memlog.md` i hver researchmappe under `docs/planning-artifacts/research/`, der originalene ligger. Researchen ble kjørt med `bmad-deep-recon` (KI-leverandør og personvern) og med en egen research på brukerstemmer. Loggen er laget i etterkant (2026-11-29), siden BMAD ikke lager en egen beslutningslogg for research.

## KI-leverandør med gratisnivå (2026-10-28)

[research.md](../planning-artifacts/research/technical-ki-leverandor-gratisniva-norsk-klassifis-2026-10-28/research.md)

- (decision) (by user) Plan godkjent: teknisk research med valg mellom kandidater, dyp variant (6 assistenter, 12 kilder per runde, 3 runder), uten red team
- (decision) (by user) Kravene godkjent. Harde krav: gratis uten betalingskort, JSON-skjema, norsk, kall fra serveren med TypeScript eller REST, og akseptable datavilkår. Vekter: norsk 25, stabilt gratisnivå 25, JSON 15, personvern 10, svartid 10, SDK 10, innlåsing 5
- (decision) Finalister: Gemini API, Mistral, Groq, Cloudflare Workers AI og OpenRouter (`:free`). Kuttet: Cerebras og Vercel (engangskreditt), Cohere, OpenAI og Z.AI som reserve
- (decision) Verdikt: ingen klar vinner på research alene (Gemini 355, Groq 350, Cloudflare 350, Mistral 320 og OpenRouter 185 av 500). Gemini faller på datavilkårene for brukere i EØS. Valget avgjøres av SM-5-testen bak et OpenAI-kompatibelt grensesnitt
- (event) research.md ferdig. Åpne spørsmål ved slutten: kortkrav hos Cloudflare, region for inferensen, gratisgrensene hos Groq og Mistral, EuroEval for norsk og blanding av dansk og nynorsk
- (event) 2026-11-18: SM-5-testen avgjorde valget: Cloudflare Workers AI med `gpt-oss-20b` (19 av 20). Kortkrav, region og grensene hos Groq og Mistral er ført i [arkitektur-beslutningslogg.md](arkitektur-beslutningslogg.md) 2026-11-22

## Brukerstemmer og konkurrenter (2026-10-29)

[research.md](../planning-artifacts/research/user-voice-brukerstemmer-og-konkurrenter-for-lokal-2026-10-29/research.md)

- (decision) (by user) Plan godkjent: brukerstemmer og konkurrenter, standard variant (3 assistenter, 8 kilder per runde, 2 runder). Spørsmålet researchen skulle svare på: hva PRD-en bør endre for campus Molde. Konkurrenter: FixMyStreet, SeeClickFix, FiksGataMi, kommunale «Meld feil» (Molde), Nextdoor og en campusnær kanal. Norske kilder først
- (decision) (by user) Runde 2 målrettet mot norske brukerstemmer, detaljer om Fiks Gata og «Meld ifra» i Molde, og hvem som eier utebelysning og stier ved campus
- (event) research.md ferdig med 29 kilder. En semantisk kildesjekk fant 16 avvik, som ble rettet
- (event) KI-en rettet en egen feil: rapporten påsto at briefen sier at ingen andre lar naboer bekrefte. Briefen sier bare at konkurrentene går fra borger til kommune
- (change) 2026-10-29: briefen og PRD-en ble oppdatert etter funnene (FR-8 «sist oppdatert», og at FiksGataMi også har «bekreft»). Se [brief-beslutningslogg.md](brief-beslutningslogg.md) og [prd-beslutningslogg.md](prd-beslutningslogg.md)
- (decision) (by user) 2026-12-03 Deepen på denne kjøringen (bolk 4): A) Fiks Gata og Molde «Meld ifra», B) eierskap av lys og stier og mottakere rundt campus, C) fylle ut `competition.md`. Straightforward, kjørt uten parallelle forskere utover fire leseoppdrag, standard innsats. Ingen testmeldinger sendt og ingen innlogging forsøkt
- (event) 2026-12-03 Tillegg lagt til i research.md (12 nye kilder [31]–[42], 5 verifiserte og 12 ubekreftede påstander i alt). Ingen konklusjon snudd. Anbefaling 2 og 3 har fastere grunn: Fiks Gata har «sett»- og «fikset»-bekreftelse som fritekst, alle innloggede kan markere «løst», og kommunen (Teknisk forvaltning) driver gatelys også langs fylkesveien ved campus (tre kilder, blant dem NVDB)
- (event) 2026-12-03 Semantisk sjekk: lederen kontrollerte sitatene mot de levende sidene og rettet to henvisninger. Motstridende signal om Fiks Gata (Digi: «ny tjeneste») ble ikke brukt som funn, siden siden gir 404 og `fiksgata.no` videresender til `fiksgatami.no`
- (change) 2026-12-03 `competition.md` er fylt ut som en kort sammenligning med henvisninger til research.md. Brief og PRD er ikke endret, se anbefalingene i research.md
- (decision) (by user) 2026-12-03 `bmad-review` (structure, prose) kjørt på tillegget og `competition.md`: alle 11 forslag tatt inn. Konklusjonen står først i `competition.md`, FixMyStreet og SeeClickFix har hver sin kolonne, og tre presisjonsfeil er rettet (en setning som motsa dokumentet, «uavhengige» kilder der to var fra samme utgiver, og en feil kildehenvisning for Nextdoor)

## Personvern for bilder og rapporter (2026-11-06)

[research.md](../planning-artifacts/research/domain-personvern-bilder-og-rapporter-2026-11-06/research.md)

- (decision) (by user) Plan godkjent: domeneresearch, bredde først, 3 assistenter (personopplysninger, roller og grunnlag; rettigheter, sletting, lagring og EXIF; tredjeparter og praksis hos Fiks Gata og FixMyStreet), standard variant
- (event) research.md ferdig: 6 verifiserte og 12 ubekreftede påstander, og den mekaniske sitatsjekken er ok. Semantisk sitatsjekk og `bmad-review` ble ikke kjørt
- (decision) (by user) P-1 (serveren fjerner EXIF før lagring) og P-2 (bare oppdiktede testdata og testbilder uten ansikter eller lesbare bilskilt) godkjent og lagt inn i epics. Se [epics-beslutningslogg.md](epics-beslutningslogg.md)
- (change) 2026-11-29: PRD §8 sier uttrykkelig at v1 bare bruker oppdiktede testdata (P-2). Se [prd-beslutningslogg.md](prd-beslutningslogg.md)
- (event) 2026-12-03 Semantisk sitatsjekk: tre ferske assistenter sjekket hver kilde mot det rapporten påstår. 24 støtter, 17 delvis, 6 ikke nåbare (403, 404 eller JavaScript), ingen sa det motsatte. Sider som svarte 403 ble ikke hentet på nytt
- (decision) (by user) 2026-12-03 Alle rettelser tatt inn, sammen med `bmad-review` (structure, prose): statuslinje øverst, påstandene rettet etter kildene (blant annet at Cloudflare ikke er «den eneste» som ikke lagrer, iOS 16.4, Supabase-regioner og Fiks Gatas vilkår) og lavere tillit der kilden bare delvis støtter. Påstanden om at anonyme prosjekter ikke meldes til Sikt hviler nå på [18], som ikke kunne hentes. Ingen anbefaling er endret, og beslutningen om ikke å melde v1 (2026-11-26) står
