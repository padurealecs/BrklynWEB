# Brooklyn Timișoara — site nou

Schelet de site pentru restaurant (Next.js + React + Tailwind CSS), cu **meniu pe categorii**, **rezervare funcțională** și **contact funcțional**.

## Pornire rapidă

```bash
npm install      # o singură dată
npm run dev      # pornește pe http://localhost:3000
```

Build de producție:

```bash
npm run build
npm run start
```

## Structura proiectului

```
src/
  app/
    layout.tsx            Layout global (Navbar + Footer + fonturi)
    page.tsx              Pagina ACASĂ (hero, despre, preview meniu, CTA, contact)
    meniu/page.tsx        Pagina MENIU (filtrare pe categorii)
    rezervari/page.tsx    Pagina REZERVĂRI (formularul care la vechiul site nu mergea)
    api/
      rezervare/route.ts  Primește cererile de rezervare
      contact/route.ts    Primește mesajele de contact
  components/             Navbar, Hero, Footer, MenuExplorer, ReservationForm, etc.
  data/
    site.ts               ⚙️  TOATE datele de contact (editează AICI)
    menu.ts               🍔  Produsele din meniu (nume, descriere, preț)
```

## Ce trebuie completat (marcat cu `TODO` în cod)

1. **`src/data/site.ts`** — adresa reală, emailul real, programul real, linkuri social media reale.
   (Pe site-ul vechi erau texte demo: „56 Main Street, Australia”, `support@gmail.com`.)
2. **`src/data/menu.ts`** — prețurile și produsele reale (cele din schelet sunt exemple).
3. **Harta** — în `site.ts`, `mapsEmbedUrl` și `mapsUrl` cu locația reală din Google Maps.
4. **Poză hero** — în `src/components/Hero.tsx`, înlocuiește cardul cu o fotografie a localului.

## Rezervările — cum funcționează

- Formularul trimite datele către `/api/rezervare`. Acum acestea se **loghează în terminal**.
- Există și buton **„Rezervă pe WhatsApp”** — funcționează imediat, fără configurare server.
- Ca să primești rezervările pe **email**, urmează instrucțiunile din comentariul din
  `src/app/api/rezervare/route.ts` (instalează `nodemailer`, completează `.env.local`).

## Pasul următor (opțional)

- **Delivery / comandă online** — coș de cumpărături + checkout (nu e inclus în acest schelet).
- Galerie foto, pagină „Despre noi” extinsă, integrare cu un sistem de rezervări extern.
