import Link from "next/link";
import {
  ArrowRight,
  CalendarDays,
  CheckCircle2,
  Clock,
  Leaf,
  ShieldCheck,
  Sparkles,
  Truck,
} from "lucide-react";
import animals from "@/data/animals.json";
import { AnimalCard } from "@/components/animals/animal-card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

const tips = [
  "Confirm age, weight, and health before finalizing any booking.",
  "Plan delivery time early so the animal reaches safely before Eid morning.",
  "Keep feed, clean water, and shaded resting space ready after delivery.",
];

const breeds = [
  { name: "Red Chittagong", note: "Hardy local breed with strong demand." },
  { name: "Black Bengal", note: "Compact, high-quality goat choice." },
  { name: "Sahiwal Cross", note: "Balanced temperament and practical weight." },
  { name: "Friesian Cross", note: "Large frame for premium buyers." },
];

const steps = [
  { icon: ShieldCheck, title: "Verified Listings", text: "Each animal is described with practical purchase details." },
  { icon: CalendarDays, title: "Book Your Slot", text: "Reserve from the detail page after signing in securely." },
  { icon: Truck, title: "Delivery Coordination", text: "Share your address and preferred contact time in the form." },
];

export default function Home() {
  const featuredAnimals = animals.slice(0, 4);

  return (
    <div className="overflow-hidden">
      <section
        className="relative flex min-h-[76vh] items-center bg-slate-950 py-20 text-white"
        style={{
          backgroundImage:
            "linear-gradient(90deg, rgba(15, 23, 42, 0.88), rgba(15, 23, 42, 0.55), rgba(15, 23, 42, 0.18)), url('https://images.unsplash.com/photo-1500595046743-cd271d694d30?auto=format&fit=crop&w=1800&q=85')",
          backgroundPosition: "center",
          backgroundSize: "cover",
        }}
      >
        <div className="page-shell relative z-10">
          <div className="max-w-3xl animate__animated animate__fadeInUp">
            <Badge variant="warm" className="mb-5">
              Trusted Qurbani livestock booking
            </Badge>
            <h1 className="text-4xl font-black leading-tight sm:text-6xl lg:text-7xl">
              Book healthy cows and goats with confidence.
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-7 text-slate-100 sm:text-lg">
              Browse verified livestock, compare details, and reserve your preferred Qurbani
              animal after a secure sign-in.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button size="lg" asChild>
                <Link href="/animals">
                  Browse Animals
                  <ArrowRight className="h-5 w-5" aria-hidden="true" />
                </Link>
              </Button>
              <Button size="lg" variant="secondary" asChild>
                <Link href="/register">Create Account</Link>
              </Button>
            </div>
          </div>

          <div className="mt-12 grid max-w-3xl gap-3 sm:grid-cols-3">
            {[
              ["8+", "Curated animals"],
              ["2", "Livestock types"],
              ["24h", "Booking support"],
            ].map(([value, label]) => (
              <div
                key={label}
                className="rounded-lg border border-white/20 bg-white/10 p-4 backdrop-blur"
              >
                <p className="text-2xl font-black">{value}</p>
                <p className="mt-1 text-sm text-slate-200">{label}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-[#f7f9f3] to-transparent" />
      </section>

      <section className="page-shell py-16">
        <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <Badge>Featured Animals</Badge>
            <h2 className="mt-3 text-3xl font-black text-slate-950 sm:text-4xl">
              Handpicked for this season
            </h2>
          </div>
          <Button variant="outline" asChild>
            <Link href="/animals">
              View all animals
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </Button>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {featuredAnimals.map((animal) => (
            <AnimalCard key={animal.id} animal={animal} featured />
          ))}
        </div>
      </section>

      <section className="bg-white/65 py-16">
        <div className="page-shell grid gap-8 lg:grid-cols-[0.85fr_1.15fr]">
          <div>
            <Badge variant="warm">Qurbani Tips</Badge>
            <h2 className="mt-3 text-3xl font-black text-slate-950">Prepare with less stress</h2>
            <p className="mt-4 text-sm leading-6 text-slate-600">
              A smoother Qurbani booking starts with clear information, early planning, and
              responsible animal care after delivery.
            </p>
          </div>
          <div className="grid gap-4">
            {tips.map((tip) => (
              <Card key={tip} className="flex items-start gap-4 p-5">
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-700" />
                <p className="text-sm leading-6 text-slate-700">{tip}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="page-shell py-16">
        <div className="mb-8 text-center">
          <Badge variant="cool">Top Breeds</Badge>
          <h2 className="mt-3 text-3xl font-black text-slate-950">Popular choices in Bangladesh</h2>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {breeds.map((breed) => (
            <Card key={breed.name} className="p-5">
              <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-amber-100 text-amber-800">
                <Leaf className="h-5 w-5" aria-hidden="true" />
              </div>
              <h3 className="mt-5 text-lg font-black text-slate-950">{breed.name}</h3>
              <p className="mt-2 text-sm leading-6 text-slate-600">{breed.note}</p>
            </Card>
          ))}
        </div>
      </section>

      <section className="soft-grid bg-emerald-950 py-16 text-white">
        <div className="page-shell">
          <div className="mb-8 max-w-2xl">
            <Badge variant="warm">Care Promise</Badge>
            <h2 className="mt-3 text-3xl font-black sm:text-4xl">
              From browsing to delivery, every step stays clear.
            </h2>
          </div>
          <div className="grid gap-5 md:grid-cols-3">
            {steps.map((step, index) => {
              const Icon = step.icon;

              return (
                <div
                  key={step.title}
                  className="rounded-lg border border-white/15 bg-white/10 p-6 backdrop-blur"
                >
                  <div className="flex items-center justify-between">
                    <span className="flex h-12 w-12 items-center justify-center rounded-lg bg-white text-emerald-900">
                      <Icon className="h-6 w-6" aria-hidden="true" />
                    </span>
                    <span className="text-sm font-black text-amber-200">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <h3 className="mt-6 text-xl font-black">{step.title}</h3>
                  <p className="mt-3 text-sm leading-6 text-emerald-50">{step.text}</p>
                </div>
              );
            })}
          </div>
          <div className="mt-8 flex items-center gap-3 text-sm text-emerald-50">
            <Clock className="h-5 w-5 text-amber-200" aria-hidden="true" />
            <span>Booking requests are confirmed by phone after submission.</span>
            <Sparkles className="hidden h-5 w-5 text-amber-200 sm:block" aria-hidden="true" />
          </div>
        </div>
      </section>
    </div>
  );
}
