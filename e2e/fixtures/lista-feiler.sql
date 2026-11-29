-- Gjør at lista feiler, for e2e/reset/feilside.spec.ts: appen mister lesetilgangen
-- til visningen lista og detaljsiden leser fra, så spørringen gir en feil og
-- siden viser feilgrensen (`app/error.tsx`). Kjøres som postgres med
-- `npx supabase db query --local --file`. `lista-virker.sql` gir tilgangen
-- tilbake, og `db reset` i afterAll gjør det uansett. Én setning, siden
-- `db query` bare godtar én.
revoke select on public.reports_with_counts from anon, authenticated;
