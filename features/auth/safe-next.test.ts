// Tester at retur-adressen etter innlogging bare godtas fra samme opprinnelse
// (AD-3, AR-13). Kjøres med `npm run test:unit` (Vitest).
import { afterAuthPath, safeNextPath } from "@/features/auth/safe-next";
import { expect, test } from "vitest";

const ORIGIN = "http://localhost:3000";

test("en sti i appen godtas med spørring og anker", () => {
  expect(safeNextPath("/rapporter/123", ORIGIN)).toBe("/rapporter/123");
  expect(safeNextPath("/?category=waste&mine=true#topp", ORIGIN)).toBe(
    "/?category=waste&mine=true#topp",
  );
});

test("manglende eller tom next gir /", () => {
  expect(safeNextPath(null, ORIGIN)).toBe("/");
  expect(safeNextPath("", ORIGIN)).toBe("/");
});

test("adresser til andre nettsteder gir /", () => {
  for (const next of [
    "//evil.example",
    "/\\evil.example",
    "https://evil.example",
    "http://localhost:3001/",
    "javascript:alert(1)",
  ]) {
    expect(safeNextPath(next, ORIGIN), next).toBe("/");
  }
});

test("punktsegmenter som normaliseres til //host, gir /", () => {
  for (const next of [
    "/..//evil.example",
    "/.//evil.example",
    "/a/..//evil.example",
    "/%2e%2e//evil.example",
    "/a/%2e%2e//evil.example",
    "/..//evil.example?x=1#y",
  ]) {
    expect(safeNextPath(next, ORIGIN), next).toBe("/");
  }
});

test("punktsegmenter som gir en vanlig sti, normaliseres uten å endre opprinnelsen", () => {
  expect(safeNextPath("/a/../rapporter/123", ORIGIN)).toBe("/rapporter/123");
  expect(safeNextPath("/./rapporter", ORIGIN)).toBe("/rapporter");
});

test("tab og linjeskift som nettleseren fjerner, gir ikke et annet nettsted", () => {
  for (const next of ["/\t/evil.example", "/\n/evil.example", "/\r/evil.example"]) {
    expect(safeNextPath(next, ORIGIN), JSON.stringify(next)).toBe("/");
  }
});

// afterAuthPath (beslutningen 2026-11-29): som safeNextPath, men en sti under
// /auth/ gir lista, så en innlogget bruker aldri sendes til et skjema eller i ring.
test("afterAuthPath gir stien i appen, eller lista for /auth/ og adresser utenfor", () => {
  expect(afterAuthPath("/rapporter/123?x=1", ORIGIN)).toBe("/rapporter/123?x=1");
  expect(afterAuthPath(null, ORIGIN)).toBe("/");
  expect(afterAuthPath("/auth/login", ORIGIN)).toBe("/");
  expect(afterAuthPath("/auth/sign-up?next=%2F", ORIGIN)).toBe("/");
  expect(afterAuthPath("https://evil.example/", ORIGIN)).toBe("/");
  expect(afterAuthPath("//evil.example", ORIGIN)).toBe("/");
});
