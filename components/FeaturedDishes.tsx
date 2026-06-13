import FadeIn from "./FadeIn";
import DishCard from "./DishCard";

const featured = [
  {
    name: "Butter Chicken",
    description: "Our signature creamy tomato-butter curry — Chef Raj's family recipe.",
    price: 12.99,
    image: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=800&q=80",
    cuisine: "indian" as const,
  },
  {
    name: "Crispy Chilli Beef",
    description: "Wok-tossed perfection with a sweet-spicy glaze that crackles.",
    price: 12.99,
    image: "https://images.unsplash.com/photo-1526318472351-c75fcf070305?w=800&q=80",
    cuisine: "chinese" as const,
  },
  {
    name: "Zaiga Classic Smash Burger",
    description: "Double smashed patties, secret sauce, pure street-food glory.",
    price: 10.99,
    image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=800&q=80",
    cuisine: "burgers" as const,
  },
];

export default function FeaturedDishes() {
  return (
    <section className="section-padding section-light" aria-label="Featured dishes">
      <div className="mx-auto max-w-7xl">
        <FadeIn className="text-center">
          <h2 className="heading-display text-charcoal">
            Chef&apos;s <span className="text-saffron">Highlights</span>
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-charcoal/70">
            One showstopper from each kitchen — the dishes that keep people coming back.
          </p>
        </FadeIn>

        <div className="mt-12 grid gap-8 md:grid-cols-3">
          {featured.map((dish, i) => (
            <FadeIn key={dish.name} delay={i * 0.15}>
              <DishCard {...dish} />
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
