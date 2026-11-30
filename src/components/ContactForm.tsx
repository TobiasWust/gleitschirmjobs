"use client";

import { HiOutlineCheckCircle } from "react-icons/hi2";
import useFormSubmit from "@/lib/useFormSubmit";
import { Field, FormError, HoneypotField } from "./FormParts";

export default function ContactForm() {
  const { handleSubmit, status, error } = useFormSubmit();

  if (status === "ok") {
    return (
      <div role="status" className="alert alert-success alert-soft items-start self-start">
        <HiOutlineCheckCircle aria-hidden className="size-6" />
        <div>
          <p className="font-semibold">Danke für deine Nachricht!</p>
          <p className="text-sm">Wir melden uns so schnell wie möglich bei dir.</p>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} name="contact" className="grid gap-4 rounded-box border border-base-300 p-5 sm:p-6">
      <input type="hidden" name="form-name" value="contact" />
      <HoneypotField />
      <Field label="Name oder Unternehmen">
        <input type="text" name="name" required maxLength={160} autoComplete="name" className="input w-full" />
      </Field>
      <Field label="E-Mail">
        <input type="email" name="email" required maxLength={160} autoComplete="email" className="input w-full" />
      </Field>
      <Field label="Nachricht">
        <textarea name="message" required rows={6} maxLength={5000} className="textarea w-full" />
      </Field>
      <FormError status={status} error={error} />
      <button className="btn btn-primary" type="submit" disabled={status === "pending"}>
        {status === "pending" && <span className="loading loading-spinner loading-sm" />}
        Nachricht senden
      </button>
    </form>
  );
}
