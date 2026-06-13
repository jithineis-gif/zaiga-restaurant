import { cn } from "@/lib/utils";

interface SpiceIndicatorProps {
  level: number;
  maxLevel?: number;
  variant?: "indian" | "chinese" | "burgers" | "default";
  className?: string;
}

const variantColors = {
  indian: "bg-saffron",
  chinese: "bg-crimson",
  burgers: "bg-mustard",
  default: "bg-mustard",
};

export default function SpiceIndicator({
  level,
  maxLevel = 5,
  variant = "default",
  className = "",
}: SpiceIndicatorProps) {
  if (level === 0) return null;

  const percentage = (level / maxLevel) * 100;
  const color = variantColors[variant];

  return (
    <div className={cn("w-full", className)} aria-label={`Spice level ${level} out of ${maxLevel}`}>
      <div className="mb-1 flex items-center justify-between">
        <span className="text-xs font-medium text-warm-white/60">Heat</span>
        <span className="text-xs" aria-hidden="true">
          {"🌶️".repeat(Math.min(level, 3))}
        </span>
      </div>
      <div className="spice-bar">
        <div
          className={cn("spice-bar-fill", color)}
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  );
}
