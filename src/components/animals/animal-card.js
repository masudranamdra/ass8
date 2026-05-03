import Link from "next/link";
import Image from "next/image";
import { ArrowRight, MapPin, Scale } from "lucide-react";
import { formatCurrency } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

export function AnimalCard({ animal, featured = false }) {
  return (
    <Card className="group flex h-full flex-col overflow-hidden transition duration-300 hover:-translate-y-1 hover:shadow-2xl hover:shadow-emerald-900/10">
      <div className="relative aspect-[4/3] overflow-hidden bg-slate-100">
        <Image
          src={animal.image}
          alt={animal.name}
          fill
          sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
          className="object-cover transition duration-500 group-hover:scale-105"
          priority={featured}
        />
        <div className="absolute left-3 top-3 flex flex-wrap gap-2">
          <Badge>{animal.type}</Badge>
          <Badge variant="warm">{animal.category}</Badge>
        </div>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <div className="flex-1">
          <h3 className="text-xl font-bold leading-tight text-slate-950">{animal.name}</h3>
          <p className="mt-2 text-sm font-medium text-emerald-800">{animal.breed}</p>
          <div className="mt-4 flex flex-wrap gap-3 text-sm text-slate-600">
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-4 w-4 text-amber-600" aria-hidden="true" />
              {animal.location}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Scale className="h-4 w-4 text-emerald-700" aria-hidden="true" />
              {animal.weight}
            </span>
          </div>
        </div>

        <div className="mt-5 flex items-center justify-between gap-4 border-t border-slate-100 pt-4">
          <div>
            <p className="text-xs font-semibold uppercase text-slate-500">Price</p>
            <p className="text-lg font-black text-slate-950">{formatCurrency(animal.price)}</p>
          </div>
          <Button asChild size="sm">
            <Link href={`/animals/${animal.id}`}>
              View Details
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </Button>
        </div>
      </div>
    </Card>
  );
}
