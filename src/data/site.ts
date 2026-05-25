/**
 * ⚙️  CONFIGURARE SITE — editează DOAR aici datele de contact.
 *
 * Toate paginile (header, footer, contact, rezervări) citesc din acest fișier,
 * așa că nu mai rămâne niciun text "demo" prin site. Înlocuiește valorile
 * marcate cu  // TODO  cu cele reale ale restaurantului.
 */

export const site = {
  name: "Brooklyn",
  city: "Timișoara",
  tagline: "Food, Drinks & More",
  description:
    "Restaurant cu bucătărie americană în inima Timișoarei. Burgeri, grills, paste și un loc de joacă pentru cei mici.",
  openedYear: 2025,

  // ─── Contact (date REALE) ────────────────────────────────────────────────
  phone: "+40 720 680 745", // confirmat de pe site-ul actual
  // TODO: pune emailul real al restaurantului (NU support@gmail.com)
  email: "contact@brooklyntimisoara.ro",
  // TODO: pune adresa REALĂ (pe site era text demo „56 Main Street, Australia”)
  address: {
    street: "Strada ___",
    number: "",
    city: "Timișoara",
    county: "Timiș",
    country: "România",
  },
  // Link Google Maps către locația reală (folosit la butonul „Vezi pe hartă”)
  mapsUrl: "https://www.google.com/maps/search/?api=1&query=Brooklyn+Timisoara",
  // Iframe embed pentru hartă — înlocuiește cu embed-ul locației reale din Google Maps
  mapsEmbedUrl:
    "https://www.google.com/maps?q=Timisoara&output=embed",

  // ─── Program (TODO: pune programul real) ─────────────────────────────────
  hours: [
    { days: "Luni – Joi", time: "12:00 – 23:00" },
    { days: "Vineri – Sâmbătă", time: "12:00 – 00:00" },
    { days: "Duminică", time: "12:00 – 22:00" },
  ],

  // ─── Social media (TODO: pune linkurile reale) ───────────────────────────
  social: {
    facebook: "https://facebook.com/",
    instagram: "https://instagram.com/",
    tiktok: "",
  },
} as const;

/** Telefon în format pentru link tel: (fără spații). */
export const phoneHref = `tel:${site.phone.replace(/\s+/g, "")}`;

/** Număr de WhatsApp în format internațional fără „+” și spații (ex: 40720680745). */
export const whatsappNumber = site.phone.replace(/[^\d]/g, "");

/** Adresa pe un singur rând, pentru afișare. */
export const addressLine = [
  `${site.address.street} ${site.address.number}`.trim(),
  site.address.city,
  site.address.country,
]
  .filter(Boolean)
  .join(", ");
