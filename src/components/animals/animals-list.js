"use client";

import { useEffect, useMemo, useState } from "react";
import toast from "react-hot-toast";
import { ArrowDownUp, Search } from "lucide-react";
import { AnimalCard } from "@/components/animals/animal-card";
import { Spinner } from "@/components/ui/spinner";

export function AnimalsList() {
  const [animals, setAnimals] = useState([]);
  const [sort, setSort] = useState("low");
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let ignore = false;

    async function loadAnimals() {
      try {
        const response = await fetch("/api/animals");

        if (!response.ok) {
          throw new Error("Unable to load animals");
        }

        const data = await response.json();

        if (!ignore) {
          setAnimals(data.animals || []);
        }
      } catch (error) {
        if (!ignore) {
          toast.error(error.message || "Animal data could not be loaded");
        }
      } finally {
        if (!ignore) {
          setLoading(false);
        }
      }
    }

    loadAnimals();

    return () => {
      ignore = true;
    };
  }, []);

  const visibleAnimals = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();

    return animals
      .filter((animal) => {
        if (!normalizedQuery) return true;

        return [animal.name, animal.type, animal.breed, animal.location, animal.category]
          .join(" ")
          .toLowerCase()
          .includes(normalizedQuery);
      })
      .sort((first, second) =>
        sort === "low" ? first.price - second.price : second.price - first.price,
      );
  }, [animals, query, sort]);

  if (loading) {
    return (
      <div className="rounded-lg border border-slate-200 bg-white/80 py-20">
        <Spinner label="Fetching available animals" />
      </div>
    );
  }

  return (
    <div>
      <div className="mb-8 grid gap-4 rounded-lg border border-white/80 bg-white/75 p-4 shadow-xl shadow-slate-950/5 backdrop-blur sm:grid-cols-[1fr_220px]">
        <label className="relative block">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search by breed, location, or type"
            className="h-11 w-full rounded-md border border-slate-200 bg-white pl-10 pr-3 text-sm outline-none transition focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20"
          />
        </label>

        <label className="relative block">
          <ArrowDownUp className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <select
            value={sort}
            onChange={(event) => setSort(event.target.value)}
            className="h-11 w-full appearance-none rounded-md border border-slate-200 bg-white pl-10 pr-3 text-sm font-semibold text-slate-700 outline-none transition focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20"
          >
            <option value="low">Price low to high</option>
            <option value="high">Price high to low</option>
          </select>
        </label>
      </div>

      {visibleAnimals.length ? (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {visibleAnimals.map((animal) => (
            <AnimalCard key={animal.id} animal={animal} />
          ))}
        </div>
      ) : (
        <div className="rounded-lg border border-slate-200 bg-white/80 p-10 text-center">
          <p className="text-lg font-bold text-slate-950">No animals matched your search.</p>
          <p className="mt-2 text-sm text-slate-600">Try a different breed, location, or type.</p>
        </div>
      )}
    </div>
  );
}
