import { MdParagliding } from "react-icons/md";

export default function Logo({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2 font-extrabold tracking-tight ${className}`}>
      <span className="grid size-9 place-content-center rounded-xl bg-primary text-xl text-primary-content shadow-sm">
        <MdParagliding aria-hidden />
      </span>
      Gleitschirmjobs
    </span>
  );
}
