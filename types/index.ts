export type CuisineType = "indian" | "chinese" | "burgers" | "drinks" | "desserts" | "specials";

export type DietaryTag = "vegetarian" | "vegan" | "spicy" | "gluten-free";

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  category: CuisineType;
  image: string;
  dietary: DietaryTag[];
  spiceLevel?: number; // 0-5
  chefsPick?: boolean;
}

export interface Event {
  id: string;
  title: string;
  description: string;
  date: string;
  time: string;
  image: string;
  category: string;
}

export interface Testimonial {
  id: string;
  name: string;
  rating: number;
  text: string;
  cuisine: string;
  avatar?: string;
}

export interface Chef {
  id: string;
  name: string;
  role: string;
  cuisine: string;
  bio: string;
  image: string;
}

export interface GalleryImage {
  id: string;
  src: string;
  alt: string;
  category: "indian" | "chinese" | "burgers" | "vibe";
}

export interface RestaurantInfo {
  name: string;
  tagline: string;
  address: string;
  phone: string;
  email: string;
  whatsapp: string;
}
