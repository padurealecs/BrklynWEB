/**
 * 🍔  MENIU — editează produsele aici.
 *
 * Prețurile de mai jos sunt EXEMPLE (placeholder). Înlocuiește-le cu prețurile
 * reale din meniul restaurantului. Adaugă/șterge produse după nevoie.
 *
 * Categoriile corespund celor de pe site-ul actual.
 */

export type MenuItem = {
  name: string;
  description?: string;
  price: number; // în lei (RON)
  tags?: ("nou" | "popular" | "picant" | "vegetarian")[];
};

export type MenuCategory = {
  id: string; // folosit pentru filtrare și ancore (#burgers)
  title: string;
  blurb?: string;
  items: MenuItem[];
};

export const menu: MenuCategory[] = [
  {
    id: "starters",
    title: "Starters & Salads",
    blurb: "Aperitive și salate pentru început.",
    items: [
      { name: "Bruschette Brooklyn", description: "Pâine prăjită, roșii, busuioc, ulei de măsline.", price: 24 },
      { name: "Aripioare BBQ", description: "Aripioare glazurate în sos BBQ de casă.", price: 32, tags: ["popular"] },
      { name: "Salată Caesar", description: "Salată romană, pui, parmezan, crutoane, dressing Caesar.", price: 34 },
      { name: "Salată Greacă", description: "Roșii, castravete, ardei, măsline, feta.", price: 30, tags: ["vegetarian"] },
    ],
  },
  {
    id: "pasta",
    title: "Pasta & Risotto",
    blurb: "Paste proaspete și risotto cremos.",
    items: [
      { name: "Spaghetti Carbonara", description: "Guanciale, ou, pecorino, piper negru.", price: 39 },
      { name: "Penne Arrabbiata", description: "Sos de roșii picant, usturoi, ardei iute.", price: 34, tags: ["picant", "vegetarian"] },
      { name: "Risotto cu ciuperci", description: "Orez Arborio, ciuperci, parmezan, unt.", price: 42, tags: ["vegetarian"] },
      { name: "Tagliatelle cu pui", description: "Tagliatelle, piept de pui, sos cremos de smântână.", price: 41 },
    ],
  },
  {
    id: "finest",
    title: "Brooklyn's Finest",
    blurb: "Preparatele semnătură ale casei.",
    items: [
      { name: "Brooklyn Ribeye", description: "Antricot maturat, garnitură la alegere.", price: 89, tags: ["popular"] },
      { name: "Coaste glazurate", description: "Coaste de porc, sos BBQ, coleslaw.", price: 64 },
      { name: "Somon la grătar", description: "File de somon, legume, sos de lămâie.", price: 58 },
    ],
  },
  {
    id: "grills",
    title: "Grills & Plates",
    blurb: "De la grătar, servite cu garnitură.",
    items: [
      { name: "Piept de pui la grătar", description: "Cu legume la grătar.", price: 44 },
      { name: "Ceafă de porc", description: "Marinada casei, cartofi wedges.", price: 46 },
      { name: "Mix grill Brooklyn", description: "Selecție de carne pentru două persoane.", price: 119, tags: ["popular"] },
    ],
  },
  {
    id: "burgers",
    title: "Burgers",
    blurb: "Burgeri cu chiflă de casă și carte de vită 100%.",
    items: [
      { name: "Classic Brooklyn Burger", description: "Vită, cheddar, salată, roșii, sos special.", price: 42, tags: ["popular"] },
      { name: "Bacon & Cheese", description: "Vită, bacon crocant, dublu cheddar.", price: 46 },
      { name: "Spicy Jalapeño", description: "Vită, jalapeño, sos picant, ceapă crocantă.", price: 45, tags: ["picant"] },
      { name: "Veggie Burger", description: "Chiftea de legume, avocado, salată.", price: 39, tags: ["vegetarian"] },
    ],
  },
  {
    id: "kids",
    title: "Kids Menu",
    blurb: "Porții pentru cei mici.",
    items: [
      { name: "Mini burger", description: "Burger mic cu cartofi.", price: 26 },
      { name: "Crispy strips", description: "Fâșii de pui pane cu cartofi.", price: 24 },
      { name: "Paste cu unt și parmezan", price: 22, tags: ["vegetarian"] },
    ],
  },
  {
    id: "sides",
    title: "Garnituri, Salate & Sosuri",
    blurb: "Alături de orice preparat.",
    items: [
      { name: "Cartofi prăjiți", price: 14, tags: ["vegetarian"] },
      { name: "Cartofi wedges", price: 16, tags: ["vegetarian"] },
      { name: "Coleslaw", price: 12, tags: ["vegetarian"] },
      { name: "Sos de casă", description: "BBQ / usturoi / picant.", price: 6 },
    ],
  },
  {
    id: "desert",
    title: "Desert",
    blurb: "Final dulce.",
    items: [
      { name: "Cheesecake New York", description: "Clasicul cheesecake american.", price: 26, tags: ["popular"] },
      { name: "Brownie cu înghețată", description: "Brownie cald, înghețată de vanilie.", price: 24 },
      { name: "Lava cake", description: "Ciocolată caldă cu miez curgător.", price: 25 },
    ],
  },
];

/** Lista de categorii (id + titlu) — pentru meniul de filtrare. */
export const menuCategories = menu.map((c) => ({ id: c.id, title: c.title }));
