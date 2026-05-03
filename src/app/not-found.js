import Link from "next/link";
import { Compass } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="page-shell flex min-h-[64vh] items-center justify-center py-16">
      <div className="max-w-xl text-center">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-lg bg-emerald-100 text-emerald-800">
          <Compass className="h-8 w-8" aria-hidden="true" />
        </div>
        <p className="mt-6 text-sm font-black uppercase text-amber-700">404 Not Found</p>
        <h1 className="mt-3 text-4xl font-black text-slate-950">This page wandered off.</h1>
        <p className="mt-4 text-base leading-7 text-slate-600">
          The page you are looking for does not exist or may have been moved.
        </p>
        <div className="mt-8 flex justify-center">
          <Button asChild>
            <Link href="/animals">Browse Animals</Link>
          </Button>
        </div>
      </div>
    </div>
  );
}
