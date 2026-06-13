import { createMetadata } from "@/lib/metadata";

export const metadata = createMetadata({
  title: "Menu",
  description:
    "Explore Zaiga's full menu — Indian curries, Chinese wok classics, smash burgers, drinks, desserts, and chef's specials.",
  path: "/menu",
});

export default function MenuLayout({ children }: { children: React.ReactNode }) {
  return children;
}
