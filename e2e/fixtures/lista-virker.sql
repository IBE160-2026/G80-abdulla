-- Gir appen lesetilgangen til visningen tilbake etter `lista-feiler.sql`, som i
-- migreringen (20261108190211_datamodell.sql). Brukes av e2e/reset/feilside.spec.ts
-- for å vise at «Prøv igjen» henter siden på nytt fra serveren.
grant select on public.reports_with_counts to anon, authenticated;
