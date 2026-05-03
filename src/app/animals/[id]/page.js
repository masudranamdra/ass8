import Image from "next/image";
import { notFound } from "next/navigation";
import { MapPin, ShieldCheck, Tag, Timer, Weight } from "lucide-react";
import animals from "@/data/animals.json";
import { BookingForm } from "@/components/booking/booking-form";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { formatCurrency } from "@/lib/utils";
import { requireUser } from "@/lib/session";

export async function generateStaticParams() {
  return animals.map((animal) => ({ id: animal.id }));
}

export async function generateMetadata({ params }) {
  const { id } = await params;
  const animal = animals.find((item) => item.id === id);

  if (!animal) {
    return {
      title: "Animal Not Found - QurbaniHat",
    };
  }

  return {
    title: `${animal.name} - QurbaniHat`,
    description: animal.description,
  };
}

export default async function AnimalDetailsPage({ params }) {
  const { id } = await params;
  const session = await requireUser(`/animals/${id}`);
  const animal = animals.find((item) => item.id === id);

  if (!animal) {
    notFound();
  }

  const specs = [
    { icon: Tag, label: "Breed", value: animal.breed },
    { icon: Weight, label: "Weight", value: animal.weight },
    { icon: Timer, label: "Age", value: animal.age },
    { icon: MapPin, label: "Location", value: animal.location },
  ];

  return (
    <div className="soft-grid">
      <section className="page-shell py-10 sm:py-14">
        <div className="grid gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:items-start">
          <div>
            <div className="overflow-hidden rounded-lg border border-white/80 bg-white shadow-2xl shadow-slate-950/10">
              <div className="relative aspect-[16/10] bg-slate-100">
                <Image
                  src={animal.image}
                  alt={animal.name}
                  fill
                  sizes="(min-width: 1024px) 60vw, 100vw"
                  className="object-cover"
                  priority
                />
                <div className="absolute left-4 top-4 flex flex-wrap gap-2">
                  <Badge>{animal.type}</Badge>
                  <Badge variant="warm">{animal.category}</Badge>
                </div>
              </div>
              <div className="p-6 sm:p-8">
                <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
                  <div>
                    <h1 className="text-3xl font-black text-slate-950 sm:text-5xl">
                      {animal.name}
                    </h1>
                    <p className="mt-3 flex items-center gap-2 text-sm font-semibold text-slate-600">
                      <MapPin className="h-4 w-4 text-amber-600" aria-hidden="true" />
                      {animal.location}
                    </p>
                  </div>
                  <div className="rounded-lg bg-emerald-50 px-5 py-4 text-left sm:text-right">
                    <p className="text-xs font-bold uppercase text-emerald-800">Price</p>
                    <p className="text-2xl font-black text-slate-950">
                      {formatCurrency(animal.price)}
                    </p>
                  </div>
                </div>

                <p className="mt-6 text-base leading-8 text-slate-700">{animal.description}</p>

                <div className="mt-8 grid gap-4 sm:grid-cols-2">
                  {specs.map((spec) => {
                    const Icon = spec.icon;

                    return (
                      <div
                        key={spec.label}
                        className="rounded-lg border border-slate-200 bg-slate-50 p-4"
                      >
                        <div className="flex items-center gap-3">
                          <span className="flex h-10 w-10 items-center justify-center rounded-md bg-white text-emerald-800 shadow-sm">
                            <Icon className="h-5 w-5" aria-hidden="true" />
                          </span>
                          <div>
                            <p className="text-xs font-bold uppercase text-slate-500">{spec.label}</p>
                            <p className="font-bold text-slate-950">{spec.value}</p>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>

                <div className="mt-8 flex items-start gap-3 rounded-lg bg-amber-50 p-4 text-sm leading-6 text-amber-950">
                  <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-amber-700" />
                  Booking submission confirms interest only. Our team will contact you to verify
                  delivery timing and final availability.
                </div>
              </div>
            </div>
          </div>

          <Card className="p-5 sm:p-6 lg:sticky lg:top-24">
            <BookingForm animal={animal} user={session.user} />
          </Card>
        </div>
      </section>
    </div>
  );
}
