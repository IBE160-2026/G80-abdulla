import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { afterAuthPath } from "@/features/auth/safe-next";
import { getViewer } from "@/shared/supabase/auth";
import { LoginForm } from "@/features/auth/components/login-form";

export const metadata: Metadata = {
  title: "Logg inn · LocalFix",
};

/** Bare for å tolke `next` på serveren. Finnes ikke, så ingen ekte adresse er lik. */
const PARSE_ORIGIN = "http://localfix.invalid";

/**
 * Innloggingssiden (FR-1, Story 2.1). `next` sendes som den står til
 * skjemaet, som kontrollerer den med `safeNextPath` før den brukes.
 *
 * En innlogget bruker sendes videre til `next` (eller lista) med en gang, så
 * hen ikke kan logge inn som en annen uten å logge ut først (beslutningen
 * 2026-11-29). En adresse utenfor appen, eller under `/auth/`, gir lista
 * (`afterAuthPath`).
 */
export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ next?: string | string[] }>;
}) {
  const { next } = await searchParams;
  const nextParam = typeof next === "string" ? next : null;
  const { user } = await getViewer();
  if (user) redirect(afterAuthPath(nextParam, PARSE_ORIGIN));
  return (
    <main className="mx-auto w-full max-w-[640px] px-4 pb-8 pt-4">
      <LoginForm next={nextParam} />
    </main>
  );
}
