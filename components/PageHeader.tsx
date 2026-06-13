import FadeIn from "./FadeIn";

interface PageHeaderProps {
  title: string;
  subtitle?: string;
  light?: boolean;
}

export default function PageHeader({ title, subtitle, light = false }: PageHeaderProps) {
  return (
    <section
      className={`section-padding pt-32 pb-12 ${light ? "section-light" : "section-dark"}`}
    >
      <div className="mx-auto max-w-7xl text-center">
        <FadeIn>
          <h1
            className={`heading-display ${light ? "text-charcoal" : "text-warm-white"}`}
          >
            {title}
          </h1>
          {subtitle && (
            <p
              className={`mx-auto mt-4 max-w-2xl text-lg ${
                light ? "text-charcoal/70" : "text-warm-white/60"
              }`}
            >
              {subtitle}
            </p>
          )}
        </FadeIn>
      </div>
    </section>
  );
}
