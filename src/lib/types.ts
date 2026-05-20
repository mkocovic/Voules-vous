export type Locale = string;

export interface Location {
  id: number;
  slug: string;
  name: string;
  address: string | null;
  phone: string | null;
}

export interface LocationDetail extends Location {
  menus: Array<{ id: number; slug: string; name: string }>;
}

export interface ImageVariants {
  thumb: string;
  card: string;
  full: string;
}

export interface MenuItem {
  id: number;
  slug: string;
  name: string;
  description: string | null;
  price: number;
  image: ImageVariants | null;
}

export interface MenuCategory {
  id: number;
  slug: string;
  name: string;
  description: string | null;
  show_images: boolean;
  items: MenuItem[];
  children: MenuCategory[];
}

export interface MenuTree {
  menu: {
    id: number;
    slug: string;
    name: string;
    description: string | null;
    heroImage?: string;
  };
  categories: MenuCategory[];
}
