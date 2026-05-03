import { cn } from "@/lib/utils";

export function Badge({ className, variant = "default", ...props }) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold",
        variant === "default" &&
          "bg-emerald-100 text-emerald-900 ring-1 ring-emerald-200",
        variant === "warm" && "bg-amber-100 text-amber-950 ring-1 ring-amber-200",
        variant === "cool" && "bg-sky-100 text-sky-950 ring-1 ring-sky-200",
        className,
      )}
      {...props}
    />
  );
}
