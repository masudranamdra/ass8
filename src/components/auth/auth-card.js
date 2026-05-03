import Link from "next/link";
import { Leaf } from "lucide-react";
import { Card } from "@/components/ui/card";

export function AuthCard({ title, subtitle, switchText, switchHref, switchLabel, children }) {
  return (
    <div className="page-shell flex min-h-[78vh] items-center justify-center py-12">
      <Card className="w-full max-w-md overflow-hidden">
        <div className="bg-slate-950 p-6 text-white">
          <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-emerald-500 text-white">
            <Leaf className="h-6 w-6" aria-hidden="true" />
          </div>
          <h1 className="mt-5 text-3xl font-black">{title}</h1>
          <p className="mt-2 text-sm leading-6 text-slate-300">{subtitle}</p>
        </div>
        <div className="p-6">
          {children}
          <p className="mt-6 text-center text-sm text-slate-600">
            {switchText}{" "}
            <Link href={switchHref} className="font-bold text-emerald-800 hover:text-emerald-950">
              {switchLabel}
            </Link>
          </p>
        </div>
      </Card>
    </div>
  );
}
