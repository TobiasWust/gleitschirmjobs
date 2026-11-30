import { HiBuildingOffice, HiOutlineMapPin, HiUser } from "react-icons/hi2";
import { getCategoryNameById } from "@/lib/categories";
import { listingTypeLabels, type ClientJob, type ListingType } from "@/lib/types";

export function ListingTypeBadge({ listingType }: { listingType: ClientJob["listingType"] }) {
  const type: ListingType = listingType === "offer" ? "offer" : "search";
  const Icon = type === "offer" ? HiUser : HiBuildingOffice;
  return (
    <span className={`badge badge-sm gap-1 font-medium ${type === "offer" ? "badge-info badge-soft" : "badge-primary badge-soft"}`}>
      <Icon aria-hidden /> {listingTypeLabels[type].short}
    </span>
  );
}

export function CategoryBadge({ categoryId }: { categoryId: number }) {
  return <span className="badge badge-sm badge-ghost">{getCategoryNameById(categoryId)}</span>;
}

export function EmploymentBadges({ types }: { types: string[] | null }) {
  if (!types?.length) return null;
  return types.map((type) => (
    <span key={type} className="badge badge-sm badge-outline">
      {type}
    </span>
  ));
}

export function Location({ location }: { location: string | null }) {
  if (!location) return null;
  return (
    <span className="inline-flex items-center gap-1">
      <HiOutlineMapPin aria-hidden /> {location}
    </span>
  );
}
