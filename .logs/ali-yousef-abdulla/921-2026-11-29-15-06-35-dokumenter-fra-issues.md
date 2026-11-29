# Dokumenter fra issues.md

## 2026-11-29 kl. 15:06 — Ali Yousef Abdulla

### Oppgave
Andre bolk av gjennomgangen av de åpne punktene i `issues.md` (se [lukk-verifiserte-punkter](922-2026-11-29-15-02-52-lukk-verifiserte-punkter.md)): de seks dokumentpunktene prosjekteieren valgte at jeg skulle gjøre. Kodepunktene i samme bolk tas i en egen PR.

### Plan
- Rette dokumentene mot det som er bestemt (PRD-en gjelder ved uenighet), og bare skrive det kildene viser.
- Branch `docs/brief-prd-research-product`, bygget på `chore/lukk-verifiserte-punkter` (PR #128) så `issues.md` ikke får konflikt.

### Resultat
- **Briefen** (`docs/planning-artifacts/briefs/…/brief.md`) følger PRD-en: statusflyten går ett steg fram eller tilbake (FR-8), rapportøren kan ikke bekrefte sin egen rapport (FR-7), innloggede har «Mine rapporter» (FR-6), og KI-leverandøren er valgt (Cloudflare Workers AI med `gpt-oss-20b`, PRD §11). `updated: 2026-11-29`.
- **PRD-en:** §8 sier uttrykkelig at v1 bare bruker oppdiktede testdata og testbilder uten ansikter eller lesbare bilskilt (P-2). §0 har fått endringsnotater for 2026-11-26 (bildeskalering, FR-3) og 2026-11-29. `updated: 2026-11-29`. Ingen krav er endret.
- **Research-beslutningslogg:** ny `docs/beslutninger/research-beslutningslogg.md`, hentet fra `.memlog.md` i de tre researchene (KI-leverandør, brukerstemmer, personvern), og en rad i `docs/beslutninger/README.md`.
- **`PRODUCT.md`:** valgt KI-leverandør (var «uavklart»), statusflyt fram og tilbake, bildeskalering i nettleseren og den offentlige demoen.
- **Spec for Story 2.3:** de to avvikene fra den frosne teksten (mock-oppsummeringen og «Send inn» uten forslag) er ført i Spec Change Log, med henvisning til `mock.ts:37` og triage-radene B11b, E10 og E5.
- Linjer i `brief-beslutningslogg.md` og `prd-beslutningslogg.md`. Lenkesjekk: 0 brutte relative lenker. Linjeskiftene i briefen og PRD-en er konsekvente (CRLF).
- `issues.md`: seks punkter lukket, 41 åpne.
- PR #129 er opprettet og flettet 2026-11-29 kl. 15:31 med flettecommit `ac39d82`, etter at `test` og Vercel var grønne. Branchen `docs/brief-prd-research-product` er slettet lokalt og på GitHub.

### Åpne punkter
Ingen nye.
