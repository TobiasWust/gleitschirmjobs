"use client";

import { HiOutlineCheckCircle, HiOutlinePaperAirplane } from "react-icons/hi2";
import useFormSubmit from "@/lib/useFormSubmit";
import { useApplyDraft } from "@/stores/applyDraft";
import { FormError, HoneypotField } from "./FormParts";

export default function ApplyForm({ jobId, company, isDemo }: { jobId: number; company: string; isDemo: boolean }) {
  const { name, email, message, update, clearMessage } = useApplyDraft();
  const { handleSubmit, status, error } = useFormSubmit(clearMessage);

  if (status === "ok") {
    return (
      <div role="status" className="alert alert-success alert-soft mt-4 items-start">
        <HiOutlineCheckCircle aria-hidden className="size-6" />
        <div>
          <p className="font-semibold">Nachricht gesendet</p>
          <p className="text-sm">
            Wir haben deine Nachricht an {company} weitergeleitet. Eine Kopie geht an deine E-Mail-Adresse.
          </p>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} name="apply" className="mt-4 flex flex-col gap-3">
      {isDemo && (
        <p role="note" className="alert alert-warning alert-soft text-sm">
          Das ist eine Demo-Anzeige. Hier kannst du dich nicht bewerben.
        </p>
      )}
      <input type="hidden" name="form-name" value="apply" />
      <input type="hidden" name="jobId" value={jobId} />
      <HoneypotField />

      <label className="floating-label">
        <span>Name</span>
        <input
          type="text" name="name" required autoComplete="name" placeholder="Name" maxLength={160}
          className="input w-full" value={name} onChange={(e) => update({ name: e.target.value })}
        />
      </label>
      <label className="floating-label">
        <span>E-Mail</span>
        <input
          type="email" name="email" required autoComplete="email" placeholder="E-Mail" maxLength={160}
          className="input w-full" value={email} onChange={(e) => update({ email: e.target.value })}
        />
      </label>
      <label className="floating-label">
        <span>Nachricht</span>
        <textarea
          name="message" required rows={6} placeholder="Nachricht" maxLength={5000}
          className="textarea w-full" value={message} onChange={(e) => update({ message: e.target.value })}
        />
      </label>

      <button type="submit" className="btn btn-primary" disabled={isDemo || status === "pending"}>
        {status === "pending" ? <span className="loading loading-spinner loading-sm" /> : <HiOutlinePaperAirplane aria-hidden />}
        Nachricht senden
      </button>
      <FormError status={status} error={error} />
      <p className="text-xs opacity-60">
        Du erhältst eine Kopie an deine E-Mail-Adresse. Name und E-Mail werden auf diesem Gerät gespeichert.
      </p>
    </form>
  );
}
