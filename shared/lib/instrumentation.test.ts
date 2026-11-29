// Tester register() i rot-`instrumentation.ts` (W2 i spec-en for Story 1.1):
// en ugyldig .env skal stoppe `next start` med meldingen fra env.ts, i stedet
// for at serveren kjører videre og svarer 500 på hver side. Bare Node-kjøretiden
// har `process.exit`, så Edge-kjøretiden kaster feilen videre. Testen ligger her
// fordi `vitest.config.ts` bare tar med tester under shared/, features/ og app/.
import { afterEach, beforeEach, expect, test, vi } from "vitest";

const { serverEnv } = vi.hoisted(() => ({ serverEnv: vi.fn() }));
vi.mock("@/shared/lib/env", () => ({ serverEnv }));

import { register } from "../../instrumentation";

const MESSAGE = "Ugyldige miljøvariabler for KI:\n- AI_PROVIDER: må være mock eller openai";

let exit: ReturnType<typeof vi.spyOn>;
let error: ReturnType<typeof vi.spyOn>;

beforeEach(() => {
  exit = vi.spyOn(process, "exit").mockImplementation((() => undefined) as never);
  error = vi.spyOn(console, "error").mockImplementation(() => {});
});

afterEach(() => {
  vi.restoreAllMocks();
  vi.unstubAllEnvs();
  serverEnv.mockReset();
});

test("gyldig miljø: register() avslutter ikke", async () => {
  vi.stubEnv("NEXT_RUNTIME", "nodejs");
  serverEnv.mockReturnValue({ AI_PROVIDER: "mock" });
  await register();
  expect(exit).not.toHaveBeenCalled();
  expect(error).not.toHaveBeenCalled();
});

test("ugyldig miljø i Node: skriver bare meldingen og avslutter med kode 1", async () => {
  vi.stubEnv("NEXT_RUNTIME", "nodejs");
  serverEnv.mockImplementation(() => {
    throw new Error(MESSAGE);
  });
  await register();
  expect(error).toHaveBeenCalledExactlyOnceWith(MESSAGE);
  expect(exit).toHaveBeenCalledExactlyOnceWith(1);
});

test("ugyldig miljø i Edge: kaster feilen videre, uten process.exit", async () => {
  vi.stubEnv("NEXT_RUNTIME", "edge");
  serverEnv.mockImplementation(() => {
    throw new Error(MESSAGE);
  });
  await expect(register()).rejects.toThrow(MESSAGE);
  expect(exit).not.toHaveBeenCalled();
});
