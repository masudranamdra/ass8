import { AnimalsList } from "@/components/animals/animals-list";
import { Badge } from "@/components/ui/badge";

export const metadata = {
  title: "All Animals - QurbaniHat",
  description: "Browse all available cows and goats for Qurbani booking.",
};

export default function AnimalsPage() {
  return (
    <div className="soft-grid">
      <section className="page-shell py-12 sm:py-16">
        <div className="mx-auto mb-10 max-w-3xl text-center">
          <Badge>All Animals</Badge>
          <h1 className="mt-4 text-4xl font-black text-slate-950 sm:text-5xl">
            Compare verified livestock
          </h1>
          <p className="mt-4 text-base leading-7 text-slate-600">
            Sort by price, search by breed or location, and open any detail page to book after
            authentication.
          </p>
        </div>
        <AnimalsList />
      </section>
    </div>
  );
}
