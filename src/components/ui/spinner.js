import { LoaderCircle } from "lucide-react";
import { cn } from "@/lib/utils";

export function Spinner({ className, label = "Loading" }) {
  return (
    <div className={cn("flex items-center justify-center gap-3 text-slate-600", className)}>
      <LoaderCircle className="h-5 w-5 animate-spin text-emerald-700" aria-hidden="true" />
      <span className="text-sm font-medium">{label}</span>
    </div>
  );
}
