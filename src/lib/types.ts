import type { Database } from "./database.types";

export type Job = Database["public"]["Tables"]["jobs"]["Row"];

/** Felder, die öffentlich angezeigt werden dürfen */
export type ClientJob = Pick<
  Job,
  | "id"
  | "categoryId"
  | "company"
  | "companyUrl"
  | "created_at"
  | "description"
  | "employmentType"
  | "highlight"
  | "jobUrl"
  | "listingType"
  | "location"
  | "title"
>;

/** "search": Arbeitgebende suchen Personal, "offer": Arbeitende bieten sich an */
export type ListingType = "search" | "offer";

export const listingTypeLabels: Record<ListingType, { short: string; long: string }> = {
  search: { short: "Stellenangebot", long: "Arbeitgebende suchen" },
  offer: { short: "Stellengesuch", long: "Arbeitende bieten an" },
};
