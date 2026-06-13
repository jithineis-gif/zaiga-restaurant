import { DietaryTag } from "@/types";

const badgeConfig: Record<DietaryTag, { emoji: string; label: string }> = {
  vegetarian: { emoji: "🌱", label: "Vegetarian" },
  vegan: { emoji: "🌱", label: "Vegan" },
  spicy: { emoji: "🌶️", label: "Spicy" },
  "gluten-free": { emoji: "GF", label: "Gluten-Free" },
};

interface DietaryBadgesProps {
  tags: DietaryTag[];
  className?: string;
}

export default function DietaryBadges({ tags, className = "" }: DietaryBadgesProps) {
  if (tags.length === 0) return null;

  return (
    <div className={`flex flex-wrap gap-1.5 ${className}`} role="list" aria-label="Dietary information">
      {tags.map((tag) => {
        const config = badgeConfig[tag];
        return (
          <span
            key={tag}
            role="listitem"
            className="inline-flex items-center gap-1 rounded-full bg-white/10 px-2 py-0.5 text-xs font-medium text-warm-white/80"
            title={config.label}
          >
            <span aria-hidden="true">{config.emoji}</span>
            <span className="sr-only sm:not-sr-only">{config.label}</span>
          </span>
        );
      })}
    </div>
  );
}
