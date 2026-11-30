import { type FormEvent, useState } from "react";

export type SubmitStatus = "idle" | "pending" | "ok" | "error";

/** Schickt ein Formular an Netlify Forms (Spamfilter), siehe public/__forms.html */
export default function useFormSubmit(onSuccess?: () => void) {
  const [status, setStatus] = useState<SubmitStatus>("idle");
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setStatus("pending");
    setError(null);
    try {
      const formData = new FormData(event.currentTarget);
      const body = new URLSearchParams(
        [...formData.entries()].map(([key, value]) => [key, String(value)]),
      );
      const res = await fetch("/__forms.html", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: body.toString(),
      });
      if (!res.ok) throw new Error(`${res.status} ${res.statusText}`);
      setStatus("ok");
      onSuccess?.();
    } catch (e) {
      setStatus("error");
      setError(e instanceof Error ? e.message : String(e));
    }
  };

  return { handleSubmit, status, error };
}
