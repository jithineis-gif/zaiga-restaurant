"use client";

import { useState, useMemo, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { Search, Download, Flame } from "lucide-react";
import PageHeader from "@/components/PageHeader";
import CuisineTab from "@/components/CuisineTab";
import MenuCard from "@/components/MenuCard";
import FadeIn from "@/components/FadeIn";
import { menuItems, categoryTabs } from "@/lib/menuData";
import { CuisineType, DietaryTag } from "@/types";
import { cn } from "@/lib/utils";

const dietaryFilters: { id: DietaryTag | "all"; label: string }[] = [
  { id: "all", label: "All" },
  { id: "vegetarian", label: "🌱 Veg" },
  { id: "vegan", label: "🌱 Vegan" },
  { id: "spicy", label: "🌶️ Spicy" },
  { id: "gluten-free", label: "GF" },
];

function MenuContent() {
  const searchParams = useSearchParams();
  const initialCategory = (searchParams.get("category") as CuisineType) || "indian";

  const [activeTab, setActiveTab] = useState<CuisineType>(
    categoryTabs.some((t) => t.id === initialCategory) ? initialCategory : "indian"
  );
  const [search, setSearch] = useState("");
  const [dietaryFilter, setDietaryFilter] = useState<DietaryTag | "all">("all");

  const filteredItems = useMemo(() => {
    return menuItems.filter((item) => {
      const matchesCategory = item.category === activeTab;
      const matchesSearch =
        search === "" ||
        item.name.toLowerCase().includes(search.toLowerCase()) ||
        item.description.toLowerCase().includes(search.toLowerCase());
      const matchesDietary =
        dietaryFilter === "all" || item.dietary.includes(dietaryFilter);
      return matchesCategory && matchesSearch && matchesDietary;
    });
  }, [activeTab, search, dietaryFilter]);

  const isBurgerSection = activeTab === "burgers";

  return (
    <>
      <section className="section-padding pb-8 section-dark">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
            <div className="relative max-w-md flex-1">
              <Search
                className="absolute top-1/2 left-4 -translate-y-1/2 text-warm-white/40"
                size={18}
                aria-hidden="true"
              />
              <input
                type="search"
                placeholder="Search dishes..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full rounded-full border border-white/10 bg-white/5 py-3 pr-4 pl-11 text-warm-white placeholder:text-warm-white/40 focus:border-saffron focus:outline-none focus:ring-1 focus:ring-saffron"
                aria-label="Search menu items"
              />
            </div>

            <a
              href="/menu.pdf"
              download
              className="btn-secondary inline-flex items-center gap-2 text-sm"
              aria-label="Download menu PDF"
            >
              <Download size={16} />
              Download PDF Menu
            </a>
          </div>

          <div className="mt-8">
            <CuisineTab tabs={categoryTabs} activeTab={activeTab} onTabChange={setActiveTab} />
          </div>

          <div className="mt-4 flex flex-wrap gap-2" role="group" aria-label="Dietary filters">
            {dietaryFilters.map((filter) => (
              <button
                key={filter.id}
                type="button"
                onClick={() => setDietaryFilter(filter.id)}
                className={cn(
                  "rounded-full border px-3 py-1.5 text-xs font-medium transition-all",
                  dietaryFilter === filter.id
                    ? "border-mustard bg-mustard/20 text-mustard"
                    : "border-white/10 text-warm-white/60 hover:border-white/30"
                )}
                aria-pressed={dietaryFilter === filter.id}
              >
                {filter.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section
        className={cn(
          "section-padding pt-0 section-dark",
          isBurgerSection && "relative overflow-hidden"
        )}
        aria-label={`${activeTab} menu items`}
      >
        {isBurgerSection && (
          <div
            className="pointer-events-none absolute inset-0 opacity-5"
            aria-hidden="true"
            style={{
              backgroundImage:
                "repeating-linear-gradient(45deg, #F0A500 0, #F0A500 2px, transparent 2px, transparent 12px)",
            }}
          />
        )}

        <div className="relative mx-auto max-w-7xl">
          {isBurgerSection && (
            <FadeIn>
              <div className="mb-10 border-4 border-charcoal bg-mustard/10 p-6 shadow-street">
                <div className="flex items-center gap-3">
                  <Flame className="text-crimson" size={28} aria-hidden="true" />
                  <div>
                    <h2 className="font-display text-2xl font-black uppercase tracking-wider text-mustard">
                      Street Food Zone
                    </h2>
                    <p className="text-sm text-warm-white/60">
                      Bold stacks, loaded sides, zero pretension. Eat with your hands.
                    </p>
                  </div>
                </div>
              </div>
            </FadeIn>
          )}

          {!isBurgerSection && activeTab === "indian" && (
            <FadeIn>
              <p className="mb-8 text-center font-display text-lg italic text-warm-white/50">
                Refined spices. Slow-cooked depth. Generations of flavour.
              </p>
            </FadeIn>
          )}

          {filteredItems.length === 0 ? (
            <div className="py-16 text-center">
              <p className="text-warm-white/60">No dishes match your search. Try different filters.</p>
            </div>
          ) : (
            <div
              className={cn(
                "grid gap-8 sm:grid-cols-2 lg:grid-cols-3",
                isBurgerSection && "gap-6"
              )}
            >
              {filteredItems.map((item, i) => (
                <MenuCard key={item.id} item={item} index={i} />
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}

export default function MenuPage() {
  return (
    <>
      <PageHeader
        title="Our Menu"
        subtitle="Indian depth, Chinese fire, burger swagger — explore every dish."
      />
      <Suspense fallback={<div className="py-16 text-center text-warm-white/60">Loading menu...</div>}>
        <MenuContent />
      </Suspense>
    </>
  );
}
