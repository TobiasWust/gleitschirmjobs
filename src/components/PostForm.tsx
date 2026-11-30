"use client";

import Link from "next/link";
import { HiBuildingOffice, HiOutlineEnvelope, HiOutlineSparkles, HiUser } from "react-icons/hi2";
import categories from "@/lib/categories";
import { listingTypeLabels, type ListingType } from "@/lib/types";
import useFormSubmit from "@/lib/useFormSubmit";
import { usePostDraft } from "@/stores/postDraft";
import { Field, FormError, HoneypotField } from "./FormParts";

const DESCRIPTION_MAX = 5000;

const listingTypeOptions: { value: ListingType; icon: typeof HiUser; hint: string }[] = [
  { value: "search", icon: HiBuildingOffice, hint: "Du suchst Personal für Flugschule, Tandem, Büro oder Werkstatt." },
  { value: "offer", icon: HiUser, hint: "Du suchst einen Job und stellst dich vor." },
];

const employmentOptions = [
  { name: "fulltime", label: "Vollzeit" },
  { name: "parttime", label: "Teilzeit" },
  { name: "freelance", label: "Freelance" },
] as const;

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <fieldset className="grid gap-4 rounded-box border border-base-300 p-5 sm:p-6">
      <legend className="px-2 text-sm font-bold uppercase tracking-wider opacity-70">{title}</legend>
      {children}
    </fieldset>
  );
}

export default function PostForm() {
  const draft = usePostDraft();
  const { update } = draft;
  const { handleSubmit, status, error } = useFormSubmit(() => {
    draft.reset();
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  if (status === "ok") {
    return (
      <div role="status" className="rounded-box border border-success/40 bg-success/10 p-6">
        <HiOutlineEnvelope aria-hidden className="size-8 text-success" />
        <h2 className="mt-3 text-xl font-bold">Fast geschafft: Bitte bestätige deine E-Mail</h2>
        <p className="mt-2">
          Wir haben dir einen Bestätigungslink geschickt. Sobald du ihn angeklickt hast, prüfen wir deine Anzeige und
          schalten sie frei. Du bekommst eine E-Mail, wenn sie online ist.
        </p>
        <p className="mt-2 text-sm opacity-75">Keine Mail da? Schau bitte auch im Spam-Ordner nach.</p>
        <div className="mt-5 flex flex-wrap gap-2">
          <Link href="/" className="btn btn-primary btn-sm">Zu den Anzeigen</Link>
          <Link href="/contact" className="btn btn-ghost btn-sm">
            <HiOutlineSparkles aria-hidden /> Als Highlight-Anzeige buchen
          </Link>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} name="post" className="grid gap-6">
      <input type="hidden" name="form-name" value="post" />
      <HoneypotField />

      <Section title="Art der Anzeige">
        <div className="grid gap-3 sm:grid-cols-2">
          {listingTypeOptions.map(({ value, icon: Icon, hint }) => (
            <label
              key={value}
              className="flex cursor-pointer gap-3 rounded-box border border-base-300 p-4 transition has-checked:border-primary has-checked:bg-primary/5 has-checked:ring-1 has-checked:ring-primary"
            >
              <input
                type="radio" name="listingType" value={value} className="radio radio-primary radio-sm mt-1"
                checked={draft.listingType === value} onChange={() => update({ listingType: value })}
              />
              <span>
                <span className="flex items-center gap-1.5 font-semibold">
                  <Icon aria-hidden /> {listingTypeLabels[value].short}
                </span>
                <span className="mt-0.5 block text-sm opacity-70">{hint}</span>
              </span>
            </label>
          ))}
        </div>
      </Section>

      <Section title="Die Anzeige">
        <Field label="Titel" hint="Kurz und konkret, z. B. „Fluglehrer:in für die Saison 2027 am Gardasee“">
          <input
            type="text" name="title" required maxLength={160} className="input w-full"
            value={draft.title} onChange={(e) => update({ title: e.target.value })}
          />
        </Field>
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Bereich">
            <select
              name="categoryId" required className="select w-full"
              value={draft.categoryId} onChange={(e) => update({ categoryId: Number(e.target.value) })}
            >
              {categories.map((category) => (
                <option value={category.id} key={category.id}>{category.name}</option>
              ))}
            </select>
          </Field>
          <Field label="Ort" optional>
            <input
              type="text" name="location" maxLength={60} placeholder="z. B. Brauneck, Tirol oder remote" className="input w-full"
              value={draft.location} onChange={(e) => update({ location: e.target.value })}
            />
          </Field>
        </div>
        <div className="flex flex-col gap-1.5">
          <span className="text-sm font-medium">
            Beschäftigungsart <span className="font-normal opacity-60">(optional)</span>
          </span>
          <div className="flex flex-wrap gap-2">
            {employmentOptions.map(({ name, label }) => (
              <label key={name} className="btn btn-sm btn-outline border-base-300 has-checked:btn-primary has-checked:btn-active">
                <input
                  type="checkbox" name={name} className="sr-only"
                  checked={draft[name]} onChange={(e) => update({ [name]: e.target.checked })}
                />
                {label}
              </label>
            ))}
          </div>
        </div>
        <Field label="Anzeigentext">
          <textarea
            name="description" required rows={9} maxLength={DESCRIPTION_MAX} className="textarea w-full"
            placeholder="Was erwartet die Leute, was bringst du mit, wann geht es los?"
            value={draft.message} onChange={(e) => update({ message: e.target.value })}
          />
          <span className="self-end text-xs opacity-60">{draft.message.length} / {DESCRIPTION_MAX}</span>
        </Field>
        <Field label="Link zur Ausschreibung" optional hint="Falls es die Stelle auch auf deiner Website gibt.">
          <input
            type="url" name="jobUrl" pattern="https?://.+" maxLength={160} placeholder="https://" className="input w-full"
            value={draft.jobUrl} onChange={(e) => update({ jobUrl: e.target.value })}
          />
        </Field>
      </Section>

      <Section title="Über dich">
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Name oder Unternehmen">
            <input
              type="text" name="company" required maxLength={160} autoComplete="organization" className="input w-full"
              value={draft.company} onChange={(e) => update({ company: e.target.value })}
            />
          </Field>
          <Field label="Website" optional>
            <input
              type="url" name="companyUrl" pattern="https?://.+" maxLength={160} placeholder="https://" autoComplete="url" className="input w-full"
              value={draft.companyUrl} onChange={(e) => update({ companyUrl: e.target.value })}
            />
          </Field>
        </div>
        <Field label="E-Mail" hint="Wird nicht veröffentlicht. Nachrichten zu deiner Anzeige gehen an diese Adresse.">
          <input
            type="email" name="email" required maxLength={160} autoComplete="email" className="input w-full"
            value={draft.email} onChange={(e) => update({ email: e.target.value })}
          />
        </Field>
      </Section>

      <div className="flex items-start gap-3 rounded-box bg-warning/10 p-4 text-sm">
        <HiOutlineSparkles aria-hidden className="mt-0.5 size-5 shrink-0 text-warning" />
        <p>
          Soll die Anzeige immer ganz oben stehen?{" "}
          <Link className="link font-semibold" href="/contact">Frag nach einer Highlight-Anzeige</Link>, gern auch nach
          dem Absenden.
        </p>
      </div>

      <FormError status={status} error={error} />

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs opacity-60">
          Mit dem Absenden akzeptierst du unsere{" "}
          <Link href="/privacy" className="link">Datenschutzbestimmungen</Link>. Deine Eingaben werden auf diesem Gerät
          zwischengespeichert.
        </p>
        <button className="btn btn-primary btn-lg shrink-0" type="submit" disabled={status === "pending"}>
          {status === "pending" && <span className="loading loading-spinner loading-sm" />}
          Anzeige absenden
        </button>
      </div>
    </form>
  );
}
