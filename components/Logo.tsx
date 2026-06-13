import Link from "next/link";

interface LogoProps {
  className?: string;
  showTagline?: boolean;
}

export default function Logo({ className = "", showTagline = false }: LogoProps) {
  return (
    <Link
      href="/"
      className={`group flex flex-col ${className}`}
      aria-label="Zaiga Restaurant — Home"
    >
      <span className="font-display text-2xl font-bold tracking-tight text-warm-white transition-colors group-hover:text-saffron sm:text-3xl">
        Zaiga
        <span className="text-saffron">.</span>
      </span>
      {showTagline && (
        <span className="text-xs font-medium tracking-widest text-mustard/80 uppercase">
          Restaurant
        </span>
      )}
    </Link>
  );
}
