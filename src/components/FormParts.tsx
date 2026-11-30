import { HiOutlineExclamationTriangle } from "react-icons/hi2";
import type { SubmitStatus } from "@/lib/useFormSubmit";

/** Für Menschen unsichtbar, Bots füllen es aus: Netlify verwirft solche Einsendungen */
export function HoneypotField() {
  return (
    <p className="hidden" aria-hidden>
      <label>
        Nicht ausfüllen: <input name="bot-field" tabIndex={-1} autoComplete="off" />
      </label>
    </p>
  );
}

export function FormError({ status, error }: { status: SubmitStatus; error: string | null }) {
  if (status !== "error") return null;
  return (
    <div role="alert" className="alert alert-error alert-soft text-sm">
      <HiOutlineExclamationTriangle aria-hidden className="size-5" />
      <div>
        <p className="font-semibold">Das hat leider nicht geklappt.</p>
        <p>
          Bitte versuch es gleich noch einmal. Deine Eingaben sind noch da.
          {error && <span className="block text-xs opacity-70">Technische Info: {error}</span>}
        </p>
      </div>
    </div>
  );
}

export function Field({ label, hint, optional, children }: { label: string; hint?: string; optional?: boolean; children: React.ReactNode }) {
  return (
    <label className="flex flex-col gap-1.5">
      <span className="text-sm font-medium">
        {label} {optional && <span className="font-normal opacity-60">(optional)</span>}
      </span>
      {children}
      {hint && <span className="text-xs opacity-60">{hint}</span>}
    </label>
  );
}
