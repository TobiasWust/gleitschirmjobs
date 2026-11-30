const dateFormat = new Intl.DateTimeFormat("de-DE", {
  day: "2-digit",
  month: "2-digit",
  year: "numeric",
  timeZone: "Europe/Berlin",
});

/** Feste Zeitzone, damit Server und Browser dasselbe rendern */
export function formatDate(value: string) {
  return dateFormat.format(new Date(value));
}

export function isDemoJob(job: { title: string }) {
  return job.title.includes("Demo");
}
