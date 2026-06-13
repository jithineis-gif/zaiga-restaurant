"use client";

import { cn } from "@/lib/utils";
import { CuisineType } from "@/types";

interface Tab {
  id: CuisineType;
  label: string;
  emoji: string;
}

interface CuisineTabProps {
  tabs: Tab[];
  activeTab: CuisineType;
  onTabChange: (tab: CuisineType) => void;
}

const tabStyles: Partial<Record<CuisineType, string>> = {
  indian: "data-[active=true]:bg-saffron data-[active=true]:text-warm-white",
  chinese: "data-[active=true]:bg-crimson data-[active=true]:text-warm-white",
  burgers:
    "data-[active=true]:bg-mustard data-[active=true]:text-charcoal data-[active=true]:border-charcoal data-[active=true]:border-4 data-[active=true]:rounded-none data-[active=true]:shadow-street data-[active=true]:font-black data-[active=true]:uppercase",
};

export default function CuisineTab({ tabs, activeTab, onTabChange }: CuisineTabProps) {
  return (
    <div
      className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide"
      role="tablist"
      aria-label="Menu categories"
    >
      {tabs.map((tab) => (
        <button
          key={tab.id}
          type="button"
          role="tab"
          data-active={activeTab === tab.id}
          aria-selected={activeTab === tab.id}
          onClick={() => onTabChange(tab.id)}
          className={cn(
            "shrink-0 rounded-full border border-white/10 px-4 py-2.5 text-sm font-medium text-warm-white/70 transition-all hover:border-white/30 hover:text-warm-white",
            tabStyles[tab.id]
          )}
        >
          <span aria-hidden="true" className="mr-1.5">
            {tab.emoji}
          </span>
          {tab.label}
        </button>
      ))}
    </div>
  );
}
