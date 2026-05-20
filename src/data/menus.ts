import type { MenuTree, MenuCategory, MenuItem } from "@/lib/types";

type Translatable = { en: string; es: string };

interface RawItem {
  id: number;
  slug: string;
  name: Translatable;
  description: Translatable | null;
  price: number;
  image: string | null;
}

interface RawCategory {
  id: number;
  slug: string;
  name: Translatable;
  description: Translatable | null;
  show_images: boolean;
  items: RawItem[];
  children: RawCategory[];
}

interface RawMenu {
  menu: {
    id: number;
    slug: string;
    name: Translatable;
    description: Translatable | null;
    heroImage?: string;
  };
  categories: RawCategory[];
}

function t(field: Translatable, locale: string): string {
  return field[locale as keyof Translatable] ?? field.en;
}

function tOptional(field: Translatable | null, locale: string): string | null {
  return field ? t(field, locale) : null;
}

function translateItem(item: RawItem, locale: string): MenuItem {
  return {
    id: item.id,
    slug: item.slug,
    name: t(item.name, locale),
    description: tOptional(item.description, locale),
    price: item.price,
    image: item.image
      ? { thumb: item.image, card: item.image, full: item.image }
      : null,
  };
}

function translateCategory(cat: RawCategory, locale: string): MenuCategory {
  return {
    id: cat.id,
    slug: cat.slug,
    name: t(cat.name, locale),
    description: tOptional(cat.description, locale),
    show_images: cat.show_images,
    items: cat.items.map((i) => translateItem(i, locale)),
    children: cat.children.map((c) => translateCategory(c, locale)),
  };
}

export function findMenu(menuSlug: string, locale = "en"): MenuTree | null {
  const raw = rawMenus.find((m) => m.menu.slug === menuSlug);
  if (!raw) return null;
  return {
    menu: {
      id: raw.menu.id,
      slug: raw.menu.slug,
      name: t(raw.menu.name, locale),
      description: tOptional(raw.menu.description, locale),
      heroImage: raw.menu.heroImage,
    },
    categories: raw.categories.map((c) => translateCategory(c, locale)),
  };
}

const rawMenus: RawMenu[] = [
  {
    menu: {
      id: 1,
      slug: "kuhinja",
      name: { en: "Kitchen", es: "Cocina" },
      description: {
        en: "Signature dishes from our kitchen — seasonally inspired, meticulously crafted.",
        es: "Platos de autor de nuestra cocina — inspirados por la temporada, cuidadosamente elaborados.",
      },
      heroImage: "/images/menu/kuhinja-hero.jpg",
    },
    categories: [
      {
        id: 101,
        slug: "starters",
        name: { en: "Cold and Hot Starters", es: "Cold and Hot Starters" },
        description: null,
        show_images: false,
        children: [],
        items: [
          { id: 1011, slug: "tuna-tartare", name: { en: "Tuna Tartare", es: "Tuna Tartare" }, description: null, price: 0, image: null },
          { id: 1012, slug: "baked-goat-cheese", name: { en: "Baked Goat Cheese", es: "Baked Goat Cheese" }, description: null, price: 0, image: null },
          { id: 1013, slug: "jumbo-lump-crab-cake", name: { en: "Jumbo Lump Crab Cake", es: "Jumbo Lump Crab Cake" }, description: null, price: 0, image: null },
          { id: 1014, slug: "shrimp-cocktail", name: { en: "Shrimp Cocktail", es: "Shrimp Cocktail" }, description: null, price: 0, image: null },
          { id: 1015, slug: "oysters-west-coast", name: { en: "Oysters – West Coast ½ dozens", es: "Oysters – West Coast ½ dozens" }, description: null, price: 0, image: null },
          { id: 1016, slug: "bruschetta", name: { en: "Bruschetta", es: "Bruschetta" }, description: null, price: 0, image: null },
        ],
      },
      {
        id: 102,
        slug: "caviar-selection",
        name: { en: "Caviar Selection", es: "Caviar Selection" },
        description: null,
        show_images: false,
        children: [],
        items: [
          { id: 1021, slug: "beluga", name: { en: "Beluga", es: "Beluga" }, description: null, price: 0, image: null },
          { id: 1022, slug: "osietra", name: { en: "Osietra", es: "Osietra" }, description: null, price: 0, image: null },
          { id: 1023, slug: "hybrid", name: { en: "Hybrid", es: "Hybrid" }, description: null, price: 0, image: null },
        ],
      },
      {
        id: 103,
        slug: "salads",
        name: { en: "Salads", es: "Salads" },
        description: null,
        show_images: false,
        children: [],
        items: [
          { id: 1031, slug: "iceberg-wedge", name: { en: "Iceberg Wedge", es: "Iceberg Wedge" }, description: null, price: 0, image: null },
          { id: 1032, slug: "burrata", name: { en: "Burrata", es: "Burrata" }, description: null, price: 0, image: null },
          { id: 1033, slug: "caesar-salad", name: { en: "Caesar Salad", es: "Caesar Salad" }, description: null, price: 0, image: null },
          { id: 1034, slug: "baby-arugula-salad", name: { en: "Baby Arugula Salad", es: "Baby Arugula Salad" }, description: null, price: 0, image: null },
        ],
      },
      {
        id: 104,
        slug: "pasta-risotto",
        name: { en: "Pasta & Risotto", es: "Pasta & Risotto" },
        description: null,
        show_images: false,
        children: [],
        items: [
          { id: 1041, slug: "lobster-pappardelle", name: { en: "Lobster Pappardelle", es: "Lobster Pappardelle" }, description: null, price: 0, image: null },
          { id: 1042, slug: "zoodle-primavera", name: { en: "Zoodle Primavera", es: "Zoodle Primavera" }, description: null, price: 0, image: null },
          { id: 1043, slug: "seasonal-mushroom-risotto", name: { en: "Seasonal Mushroom Risotto", es: "Seasonal Mushroom Risotto" }, description: null, price: 0, image: null },
          { id: 1044, slug: "inked-pesto-shrimp-pasta", name: { en: "Inked Pesto Shrimp Pasta", es: "Inked Pesto Shrimp Pasta" }, description: null, price: 0, image: null },
          { id: 1045, slug: "truffle-sacchetti", name: { en: "Truffle Sacchetti", es: "Truffle Sacchetti" }, description: null, price: 0, image: null },
        ],
      },
      {
        id: 105,
        slug: "mains",
        name: { en: "Mains", es: "Mains" },
        description: null,
        show_images: false,
        children: [],
        items: [
          { id: 1051, slug: "a5-tomahawk", name: { en: "A5 Tomahawk", es: "A5 Tomahawk" }, description: null, price: 0, image: null },
          { id: 1052, slug: "ribeye", name: { en: "Ribeye", es: "Ribeye" }, description: null, price: 0, image: null },
          { id: 1053, slug: "filet-mignon", name: { en: "Filet Mignon", es: "Filet Mignon" }, description: null, price: 0, image: null },
          { id: 1054, slug: "sea-bass", name: { en: "Sea Bass", es: "Sea Bass" }, description: null, price: 0, image: null },
          { id: 1055, slug: "portobello-stacker", name: { en: "Portobello Stacker", es: "Portobello Stacker" }, description: null, price: 0, image: null },
          { id: 1056, slug: "herb-crusted-salmon", name: { en: "Herb Crusted Salmon", es: "Herb Crusted Salmon" }, description: null, price: 0, image: null },
          { id: 1057, slug: "airline-chicken", name: { en: "Airline Chicken", es: "Airline Chicken" }, description: null, price: 0, image: null },
          { id: 1058, slug: "8oz-golden-steak", name: { en: "8oz Golden Steak", es: "8oz Golden Steak" }, description: null, price: 0, image: null },
          { id: 1059, slug: "steak-diane", name: { en: "Steak Diane", es: "Steak Diane" }, description: null, price: 0, image: null },
          { id: 1060, slug: "lamb-chops", name: { en: "Lamb Chops", es: "Lamb Chops" }, description: null, price: 0, image: null },
        ],
      },
      {
        id: 106,
        slug: "sides",
        name: { en: "Sides", es: "Sides" },
        description: null,
        show_images: false,
        children: [],
        items: [
          { id: 1061, slug: "truffle-mashed-potatoes", name: { en: "Truffle Mashed Potatoes", es: "Truffle Mashed Potatoes" }, description: null, price: 0, image: null },
          { id: 1062, slug: "french-fries", name: { en: "French Fries", es: "French Fries" }, description: null, price: 0, image: null },
          { id: 1063, slug: "seasonal-veggies", name: { en: "Seasonal Veggies", es: "Seasonal Veggies" }, description: null, price: 0, image: null },
          { id: 1064, slug: "wild-mushrooms", name: { en: "Wild Mushrooms", es: "Wild Mushrooms" }, description: null, price: 0, image: null },
          { id: 1065, slug: "grilled-asparagus", name: { en: "Grilled Asparagus", es: "Grilled Asparagus" }, description: null, price: 0, image: null },
          { id: 1066, slug: "brussels-sprouts", name: { en: "Brussels Sprouts", es: "Brussels Sprouts" }, description: null, price: 0, image: null },
          { id: 1067, slug: "baby-potato", name: { en: "Baby Potato", es: "Baby Potato" }, description: null, price: 0, image: null },
        ],
      },
      {
        id: 107,
        slug: "desserts",
        name: { en: "Desserts", es: "Desserts" },
        description: null,
        show_images: false,
        children: [],
        items: [
          { id: 1071, slug: "voulez-vous-signature", name: { en: "Voulez Vous Signature", es: "Voulez Vous Signature" }, description: null, price: 0, image: null },
          { id: 1072, slug: "lava-cake", name: { en: "Lava Cake", es: "Lava Cake" }, description: null, price: 0, image: null },
          { id: 1073, slug: "creme-brulee", name: { en: "Crème Brûlée", es: "Crème Brûlée" }, description: null, price: 0, image: null },
          { id: 1074, slug: "mousse-cake", name: { en: "Mousse Cake", es: "Mousse Cake" }, description: null, price: 0, image: null },
          { id: 1075, slug: "fruit-platter", name: { en: "Fruit Platter", es: "Fruit Platter" }, description: null, price: 0, image: null },
        ],
      },
    ],
  },
  {
    menu: {
      id: 2,
      slug: "bar",
      name: { en: "Bar", es: "Bar" },
      description: {
        en: "A curated selection of cocktails, champagne, wines, and spirits.",
        es: "Una selección cuidada de cócteles, champán, vinos y destilados.",
      },
      heroImage: "/images/menu/bar-hero.jpg",
    },
    categories: [
      {
        id: 201,
        slug: "signature-cocktails",
        name: { en: "Signature Cocktails", es: "Cócteles de autor" },
        description: null,
        show_images: true,
        children: [],
        items: [
          { id: 2011, slug: "voulez-vous", name: { en: "Voulez-Vous", es: "Voulez-Vous" }, description: { en: "Champagne, cognac, gold dust, maraschino", es: "Champán, coñac, polvo de oro, maraschino" }, price: 1890, image: "/images/menu/signature-cocktail.jpg" },
          { id: 2012, slug: "red-velvet", name: { en: "Red Velvet", es: "Red Velvet" }, description: { en: "Tequila, pomegranate, hibiscus, lime", es: "Tequila, granada, hibisco, lima" }, price: 1590, image: "/images/menu/red-velvet-cocktail.jpg" },
          { id: 2013, slug: "midnight-gold", name: { en: "Midnight Gold", es: "Midnight Gold" }, description: { en: "Bourbon, honey, ginger, orange, bitters", es: "Bourbon, miel, jengibre, naranja, bitters" }, price: 1490, image: "/images/menu/old-fashioned.jpg" },
          { id: 2014, slug: "curtain-call", name: { en: "Curtain Call", es: "Curtain Call" }, description: { en: "Gin, Aperol, grapefruit, lemon, tonic", es: "Ginebra, Aperol, pomelo, limón, tónica" }, price: 1490, image: "/images/menu/signature-cocktail.jpg" },
          { id: 2015, slug: "spotlight", name: { en: "Spotlight", es: "Spotlight" }, description: { en: "Vodka, passion fruit, lemon, prosecco", es: "Vodka, fruta de la pasión, limón, prosecco" }, price: 1590, image: "/images/menu/martini.jpg" },
          { id: 2016, slug: "encore", name: { en: "Encore", es: "Encore" }, description: { en: "Smoky mezcal, pineapple, chili, lime", es: "Mezcal ahumado, piña, chile, lima" }, price: 1690, image: "/images/menu/signature-cocktail.jpg" },
        ],
      },
      {
        id: 202,
        slug: "classic-cocktails",
        name: { en: "Classic Cocktails", es: "Cócteles clásicos" },
        description: null,
        show_images: true,
        children: [],
        items: [
          { id: 2021, slug: "negroni", name: { en: "Negroni", es: "Negroni" }, description: { en: "Gin, Campari, sweet vermouth", es: "Ginebra, Campari, vermut dulce" }, price: 1290, image: "/images/menu/negroni.jpg" },
          { id: 2022, slug: "old-fashioned", name: { en: "Old Fashioned", es: "Old Fashioned" }, description: { en: "Bourbon, sugar, angostura bitters", es: "Bourbon, azúcar, bitters de angostura" }, price: 1290, image: "/images/menu/old-fashioned.jpg" },
          { id: 2023, slug: "martini", name: { en: "Martini", es: "Martini" }, description: { en: "Gin or vodka, dry vermouth, olive", es: "Ginebra o vodka, vermut seco, aceituna" }, price: 1290, image: "/images/menu/martini.jpg" },
          { id: 2024, slug: "manhattan", name: { en: "Manhattan", es: "Manhattan" }, description: { en: "Rye, sweet vermouth, angostura, cherry", es: "Rye, vermut dulce, angostura, cereza" }, price: 1390, image: "/images/menu/old-fashioned.jpg" },
          { id: 2025, slug: "espresso-martini", name: { en: "Espresso Martini", es: "Martini espresso" }, description: { en: "Vodka, Kahlua, espresso, simple syrup", es: "Vodka, Kahlua, espresso, sirope simple" }, price: 1390, image: "/images/menu/espresso-martini.jpg" },
          { id: 2026, slug: "aperol-spritz", name: { en: "Aperol Spritz", es: "Aperol Spritz" }, description: { en: "Aperol, prosecco, soda, orange", es: "Aperol, prosecco, soda, naranja" }, price: 1090, image: "/images/menu/negroni.jpg" },
        ],
      },
      {
        id: 203,
        slug: "champagne",
        name: { en: "Champagne", es: "Champán" },
        description: null,
        show_images: true,
        children: [],
        items: [
          { id: 2031, slug: "moet-chandon", name: { en: "Moët & Chandon Impérial", es: "Moët & Chandon Impérial" }, description: { en: "Glass / bottle", es: "Copa / botella" }, price: 1590, image: "/images/menu/champagne.jpg" },
          { id: 2032, slug: "veuve-clicquot", name: { en: "Veuve Clicquot Yellow Label", es: "Veuve Clicquot Yellow Label" }, description: { en: "Glass / bottle", es: "Copa / botella" }, price: 1790, image: "/images/menu/champagne.jpg" },
          { id: 2033, slug: "dom-perignon", name: { en: "Dom Pérignon Vintage", es: "Dom Pérignon Vintage" }, description: { en: "Bottle 0.75", es: "Botella 0.75" }, price: 34900, image: "/images/menu/dom-perignon.jpg" },
          { id: 2034, slug: "krug-grande", name: { en: "Krug Grande Cuvée", es: "Krug Grande Cuvée" }, description: { en: "Bottle 0.75", es: "Botella 0.75" }, price: 28900, image: "/images/menu/dom-perignon.jpg" },
          { id: 2035, slug: "ruinart-blanc", name: { en: "Ruinart Blanc de Blancs", es: "Ruinart Blanc de Blancs" }, description: { en: "Glass / bottle", es: "Copa / botella" }, price: 2290, image: "/images/menu/champagne.jpg" },
        ],
      },
      {
        id: 204,
        slug: "wines",
        name: { en: "Wines", es: "Vinos" },
        description: null,
        show_images: false,
        children: [],
        items: [
          { id: 2041, slug: "chablis-premier", name: { en: "Chablis Premier Cru, Burgundy", es: "Chablis Premier Cru, Borgoña" }, description: { en: "Chardonnay, mineral, crisp", es: "Chardonnay, mineral, fresco" }, price: 6490, image: null },
          { id: 2042, slug: "sancerre", name: { en: "Sancerre, Loire", es: "Sancerre, Loira" }, description: { en: "Sauvignon Blanc, citrus, precise", es: "Sauvignon Blanc, cítrico, preciso" }, price: 5490, image: null },
          { id: 2043, slug: "gavi-di-gavi", name: { en: "Gavi di Gavi, Piedmont", es: "Gavi di Gavi, Piamonte" }, description: { en: "Cortese, floral, elegant", es: "Cortese, floral, elegante" }, price: 4890, image: null },
          { id: 2044, slug: "gruner-veltliner", name: { en: "Grüner Veltliner, Wachau", es: "Grüner Veltliner, Wachau" }, description: { en: "Spicy white, peppery notes", es: "Blanco especiado, notas de pimienta" }, price: 3890, image: null },
          { id: 2045, slug: "barolo", name: { en: "Barolo Riserva, Piedmont", es: "Barolo Riserva, Piamonte" }, description: { en: "Nebbiolo, tannic, truffle, traditional", es: "Nebbiolo, tánico, trufa, tradicional" }, price: 9890, image: null },
          { id: 2046, slug: "brunello", name: { en: "Brunello di Montalcino, Tuscany", es: "Brunello di Montalcino, Toscana" }, description: { en: "Sangiovese, rich, long structure", es: "Sangiovese, rico, estructura larga" }, price: 8490, image: null },
          { id: 2047, slug: "chateauneuf", name: { en: "Châteauneuf-du-Pape, Rhône", es: "Châteauneuf-du-Pape, Ródano" }, description: { en: "GSM blend, garrigue, dark fruit", es: "GSM, garriga, fruta oscura" }, price: 6890, image: null },
          { id: 2048, slug: "malbec-mendoza", name: { en: "Malbec Reserva, Mendoza", es: "Malbec Reserva, Mendoza" }, description: { en: "Bold, ripe fruit, cocoa", es: "Potente, fruta madura, cacao" }, price: 4290, image: null },
          { id: 2049, slug: "douro-reserva", name: { en: "Douro Reserva, Portugal", es: "Douro Reserva, Portugal" }, description: { en: "Touriga Nacional blend, elegant", es: "Mezcla Touriga Nacional, elegante" }, price: 4890, image: null },
          { id: 2050, slug: "provence-rose", name: { en: "Côtes de Provence Rosé", es: "Côtes de Provence Rosé" }, description: { en: "Grenache-Cinsault, dry, elegant", es: "Grenache-Cinsault, seco, elegante" }, price: 3890, image: null },
          { id: 2051, slug: "tavel-rose", name: { en: "Tavel Rosé, Rhône", es: "Tavel Rosé, Ródano" }, description: { en: "Grenache, intense, structured", es: "Grenache, intenso, estructurado" }, price: 4290, image: null },
        ],
      },
      {
        id: 205,
        slug: "whisky",
        name: { en: "Whisky", es: "Whisky" },
        description: null,
        show_images: false,
        children: [],
        items: [
          { id: 2061, slug: "macallan-12", name: { en: "Macallan 12 Double Cask", es: "Macallan 12 Double Cask" }, description: { en: "Single malt, Highland, smooth", es: "Single malt, Highlands, suave" }, price: 1890, image: null },
          { id: 2062, slug: "lagavulin-16", name: { en: "Lagavulin 16", es: "Lagavulin 16" }, description: { en: "Single malt, Islay, smoky, intense", es: "Single malt, Islay, ahumado, intenso" }, price: 2290, image: null },
          { id: 2063, slug: "yamazaki-12", name: { en: "Yamazaki 12", es: "Yamazaki 12" }, description: { en: "Japanese single malt, elegant", es: "Single malt japonés, elegante" }, price: 2890, image: null },
          { id: 2064, slug: "jameson-black", name: { en: "Jameson Black Barrel", es: "Jameson Black Barrel" }, description: { en: "Irish, double barrel", es: "Irlandés, doble barrica" }, price: 1090, image: null },
          { id: 2065, slug: "monkey-shoulder", name: { en: "Monkey Shoulder", es: "Monkey Shoulder" }, description: { en: "Blended malt, smooth, versatile", es: "Malta mezclada, suave, versátil" }, price: 990, image: null },
        ],
      },
      {
        id: 206,
        slug: "soft-drinks",
        name: { en: "Soft Drinks", es: "Bebidas sin alcohol" },
        description: null,
        show_images: false,
        children: [],
        items: [
          { id: 2071, slug: "artisan-limonada", name: { en: "Artisan lemonade", es: "Limonada artesanal" }, description: { en: "Fresh, lavender", es: "Fresca, lavanda" }, price: 490, image: null },
          { id: 2072, slug: "djumbir-limun", name: { en: "Ginger-lemon", es: "Jengibre-limón" }, description: { en: "Fresh ginger, lemon, honey", es: "Jengibre fresco, limón, miel" }, price: 490, image: null },
          { id: 2073, slug: "espresso", name: { en: "Espresso", es: "Espresso" }, description: null, price: 290, image: null },
          { id: 2074, slug: "artisan-caj", name: { en: "Tea selection", es: "Selección de tés" }, description: { en: "Green, black, white blends", es: "Mezclas de té verde, negro, blanco" }, price: 390, image: null },
        ],
      },
    ],
  },
];

// Exposed untranslated for locations.ts menu summary; locations.ts translates itself
export const menus = rawMenus.map((m) => ({
  menu: {
    id: m.menu.id,
    slug: m.menu.slug,
    name: m.menu.name.en, // default english for summary
  },
}));
