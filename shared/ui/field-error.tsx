import { CircleAlert } from "lucide-react";
import type { ReactNode } from "react";

/**
 * Feilmeldingen under et felt i skjemaene (innlogging, registrering og ny
 * rapport). Feltet kobler seg til den med `aria-describedby={id}`. Teksten har
 * vanlig tekstfarge og ikonet `destructive`, fordi shadcns `destructive` har
 * for lav kontrast til liten tekst (3,8:1 mot hvit).
 */
export function FieldError({ id, children }: { id: string; children: ReactNode }) {
  return (
    <p id={id} className="flex items-start gap-1.5 text-sm">
      <CircleAlert aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-destructive" />
      {children}
    </p>
  );
}
