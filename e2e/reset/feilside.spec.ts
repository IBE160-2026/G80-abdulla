// Den norske feilsiden som ekte feilgrense (`app/error.tsx`, Story 1.5; utsatt
// i code review av v1 gruppe A, deferred-work.md). Lista feiler fordi appen
// mister lesetilgangen til visningen (e2e/fixtures/lista-feiler.sql), og siden
// viser feilsiden i stedet for Nexts engelske standardside. Når tilgangen er
// tilbake, henter «Prøv igjen» siden på nytt fra serveren (`retry`), så lista
// vises uten ny innlasting. Testen endrer databasen og ligger derfor i
// prosjektet reset. afterAll tilbakestiller databasen.
import { expect, test } from "@playwright/test";
import { expectNoSeriousA11yViolations } from "../a11y";
import { RESET_TIMEOUT, resetDb, runSqlFile } from "../db";

test.afterAll(() => {
  test.setTimeout(RESET_TIMEOUT);
  resetDb();
});

test("en feil i lista viser den norske feilsiden, og «Prøv igjen» henter lista når feilen er borte", async ({
  page,
}) => {
  test.setTimeout(RESET_TIMEOUT);
  runSqlFile("lista-feiler.sql");

  await page.goto("/");
  const main = page.getByRole("main");
  await expect(main.getByRole("heading", { level: 1, name: "Noe gikk galt. Prøv igjen." })).toBeVisible();
  await expect(main.getByRole("link", { name: "Tilbake til lista", exact: true })).toHaveAttribute("href", "/");
  const retry = main.getByRole("button", { name: "Prøv igjen", exact: true });
  await expect(retry).toBeVisible();
  // Ingen engelsk tekst fra Nexts standardside.
  await expect(page.getByText(/application error|went wrong/i)).toHaveCount(0);
  await expectNoSeriousA11yViolations(page);

  // Feilen er borte: «Prøv igjen» henter siden på nytt fra serveren, uten
  // page.reload(). En ren `reset` ville tegnet den feilede siden på nytt.
  runSqlFile("lista-virker.sql");
  // En markør på window overlever bare hvis dokumentet ikke lastes på nytt.
  // (framenavigated passer ikke: den fyrer også når Next bruker replaceState.)
  await page.evaluate(() => {
    (window as unknown as { feilsideMarkør?: boolean }).feilsideMarkør = true;
  });
  await retry.click();
  await expect(page.getByRole("heading", { level: 1, name: "Rapporter" })).toBeVisible();
  await expect(main.getByRole("link").first()).toBeVisible();
  await expect(main.getByRole("heading", { name: "Noe gikk galt. Prøv igjen." })).toHaveCount(0);
  expect(
    await page.evaluate(() => (window as unknown as { feilsideMarkør?: boolean }).feilsideMarkør),
    "«Prøv igjen» skal ikke laste hele siden på nytt",
  ).toBe(true);
});
