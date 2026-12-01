# Kosovare Murseli: Next.js + Tailwind CSS

Teknologjia: **Next.js 16 · React 19 · Tailwind CSS 4 · Motion (animacionet) · TypeScript**

## Nisja në kompjuter
```
npm install
cp .env.example .env.local   # vendosni ADMIN_PASSWORD
npm run dev                  # http://localhost:3000
```
Për version të shpejtë (production):
```
npm run build
npm start
```

## Ku ndryshohet çka
Pothuajse gjithçka është te **`content/site.ts`**:

| Çka | Ku në `content/site.ts` |
|---|---|
| **Ndiz/fik seksionet** | `sections` (`true` = shfaqet, `false` = fshihet) |
| Telefoni, WhatsApp, emaili, adresa, rrjetet sociale | `contact` |
| Portreti, foto në Kuvend, videoja "Pse kandidoj" | `media` (fotot vendosini te `public/img/`, p.sh. `/img/portreti.png`) |
| Titulli, fjalia kryesore, teksti i ballinës | `person` |
| Programi, arritjet, takimet, lajmet, galeria, para/pas, sondazhi, fshatrat | listat përkatëse |

Fshini `sample: true` kur e zëvendësoni një shembull me të dhëna reale, që të hiqet etiketa SHEMBULL.
Ngjyrat janë te `app/globals.css`: `--color-brand: #2e96d2` dhe `--color-sky: #87ceeb`.

## Paneli admin: /admin
Hyrja: `admin` (ose `ADMIN_USER`) dhe `ADMIN_PASSWORD`.
Aty shihni sondazhin, problemet nga terreni me foto, vullnetarët dhe mesazhet, dhe i shkarkoni në Excel (CSV).
Fotot e qytetarëve **nuk janë publike**: shihen vetëm brenda panelit.

## Vendosja në Hostinger (Business)
1. hPanel → **Websites → Add Website → Node.js Apps**.
2. Ngarkoni zip-in (pa `node_modules` dhe `.next`), ose lidhni repo-n në GitHub.
3. Framework: **Next.js** · Node version: **20 ose 22** · Build: `npm run build` · Start: `npm start`.
4. Environment variables: `ADMIN_PASSWORD`, `NEXT_PUBLIC_SITE_URL` (p.sh. https://kosovaremurseli.com), dhe për emailet `BREVO_*` (shih më poshtë).
5. Deploy dhe lidhni domenin.

> Dosjet `data/` dhe `uploads/` mbajnë mesazhet dhe fotot e qytetarëve. Para çdo përditësimi, shkarkoni listat (CSV) nga paneli admin.

## Emailet me Brevo
Kur dikush dërgon një formular (problem, vullnetar, mesazh), faqja mund të dërgojë email përmes [Brevo](https://www.brevo.com):
- **njoftim te ju** me të gjitha fushat (butoni "Reply" i përgjigjet direkt qytetarit, kur ka lënë email);
- **konfirmim te qytetari** (opsionale, `BREVO_AUTOREPLY=true`);
- **shtim në listën e kontakteve** vetëm për ata që e shënojnë "Dua të marr njoftime" (opsionale, `BREVO_LIST_ID`).

Hapat: krijoni llogari në Brevo → **SMTP & API → API Keys** → krijoni çelës; te **Senders, Domains & Dedicated IPs** verifikoni adresën/domenin dërgues. Pastaj vendosni variablat `BREVO_*` nga `.env.example` (lokalisht te `.env.local`, në Hostinger te Environment variables).
Pa `BREVO_API_KEY` faqja punon si më parë. Mesazhet ruhen gjithmonë edhe në panelin admin, edhe nëse Brevo dështon.
