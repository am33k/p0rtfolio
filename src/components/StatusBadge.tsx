import type { Status } from "@/content/labs";

const styles: Record<Status, string> = {
  Active: "border-accent/30 bg-accent/10 text-accent",
  Complete: "border-line-strong bg-line text-foreground",
  "In progress": "border-amber-300/25 bg-amber-300/10 text-amber-200",
  Planned: "border-line-strong text-muted",
  Archived: "border-line text-faint",
};

export function StatusBadge({ status }: { status: Status }) {
  return (
    <span
      className={`inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full border px-2.5 py-1 text-xs font-medium ${styles[status]}`}
    >
      {status === "Active" && <span className="size-1.5 rounded-full bg-accent" aria-hidden="true" />}
      {status}
    </span>
  );
}
