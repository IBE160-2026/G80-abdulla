// Vakttest for nettleserklienten (AD-3, Story 2.1): shared/supabase/client
// importeres bare i skjemaene for innlogging og registrering og i menyen, og
// bare til signInWithPassword, signUp og signOut({ scope: "local" }), aldri
// til data. Leser kildefilene, som images.test.ts. Testfilene er unntatt.
import { globSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { expect, test } from "vitest";

const ROOT = fileURLToPath(new URL("../../", import.meta.url));
const OWNER = "shared/supabase/client.ts";

// Filene som får importere nettleserklienten, og auth-kallet hver av dem gjør.
const ALLOWED: Record<string, string[]> = {
  "features/auth/components/login-form.tsx": ["signInWithPassword"],
  "features/auth/components/sign-up-form.tsx": ["signUp"],
  // «Logg ut» henter tilgangsnøkkelen, logger ut og prøver eventuelt én gang
  // til med `admin.signOut` (beslutningen 2026-11-29). Se testen under.
  "features/auth/components/user-menu.tsx": ["getSession", "signOut", "admin"],
};

const sources = globSync(
  "{app,features,shared,e2e,scripts,supabase}/**/*.{ts,tsx,js,jsx,mjs,cjs}",
  { cwd: ROOT },
)
  .concat(globSync("*.{ts,tsx,js,jsx,mjs,cjs}", { cwd: ROOT }))
  .map((file) => file.replaceAll("\\", "/"))
  .filter((file) => !/\.(test|spec)\.[cm]?[jt]sx?$/.test(file));

const read = (file: string) => readFileSync(join(ROOT, file), "utf8");

// Statisk og dynamisk import, med alias eller relativ sti.
const IMPORTS_CLIENT =
  /(?:from\s*|import\s*\(\s*)["'](?:@\/shared\/supabase\/client|\.\/client|(?:\.\.\/)+(?:shared\/)?supabase\/client)["']/;

test("vakttesten finner kildefilene", () => {
  expect(sources).toContain(OWNER);
  for (const file of Object.keys(ALLOWED)) expect(sources).toContain(file);
  expect(sources).toContain("features/auth/components/auth-form.tsx");
  expect(sources).toContain("shared/supabase/auth.ts");
});

test("shared/supabase/client importeres bare i skjemaene og menyen", () => {
  const importers = sources.filter((file) => IMPORTS_CLIENT.test(read(file)));
  expect(importers.sort(), "filer som importerer nettleserklienten").toEqual(
    Object.keys(ALLOWED).sort(),
  );
});

test("createBrowserClient brukes bare i shared/supabase/client.ts", () => {
  const users = sources.filter((file) => /\bcreateBrowserClient\b/.test(read(file)));
  expect(users).toEqual([OWNER]);
});

test.each(Object.entries(ALLOWED))(
  "%s bruker klienten bare til %s",
  (file, methods) => {
    const source = read(file);
    const authCalls = [...source.matchAll(/\.auth\s*\.\s*(\w+)/g)].map((m) => m[1]);
    expect(authCalls, "auth-kall").toEqual(methods);
    // Ingen data: verken tabeller, lagring, RPC eller sanntid.
    expect(source).not.toMatch(/\.(from|rpc|channel|storage)\b/);
  },
);

test("menyen logger bare ut denne nettleseren", () => {
  const source = read("features/auth/components/user-menu.tsx");
  expect(source).toMatch(/\.signOut\(\s*\{\s*scope:\s*["']local["']\s*\}\s*\)/);
});

test("menyen bruker admin-API-et bare til å tilbakekalle brukerens egen sesjon", () => {
  const source = read("features/auth/components/user-menu.tsx");
  const adminCalls = [...source.matchAll(/\.admin\s*\.\s*(\w+)\(([^)]*)\)/g)].map((m) => [m[1], m[2]]);
  // Bare signOut med brukerens egen tilgangsnøkkel og scope «local», aldri
  // andre admin-kall (som krever tjenestenøkkelen og ikke finnes i nettleseren).
  expect(adminCalls).toEqual([["signOut", 'accessToken, "local"']]);
});
