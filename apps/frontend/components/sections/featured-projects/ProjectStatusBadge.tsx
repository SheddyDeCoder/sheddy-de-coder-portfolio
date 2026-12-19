import { cn } from "@sheddy/ui";

function getStatusStyle(status: string): string {
  const normalizedStatus = status.toLowerCase();

  if (
    normalizedStatus.startsWith("completed") ||
    normalizedStatus.startsWith("audit completed") ||
    normalizedStatus.startsWith("mock mvp completed")
  ) {
    return "border-success/40 text-success";
  }

  if (
    normalizedStatus.includes("in production") ||
    normalizedStatus.includes("in progress")
  ) {
    return "border-primary/40 text-primary";
  }

  if (normalizedStatus.includes("planned")) {
    return "border-text-secondaryDark/40 text-text-secondary";
  }

  return "border-border text-text-secondary";
}

export function ProjectStatusBadge({ status }: { status: string }) {
  return (
    <span
      className={cn(
        "inline-block rounded-full border px-3 py-1 font-body text-xs font-medium",
        getStatusStyle(status)
      )}
    >
      {status}
    </span>
  );
}