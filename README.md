# Kerala Trails - Angular Travel Website

Static, responsive Angular 18 site (standalone components, no backend needed).

## 1. Run it
Requires Node 18.19+ (or 20+).

    npm install
    npm start          # http://localhost:4200
    npm run build      # output in dist/kannaki-journeys/browser

Deploy the `dist/kannaki-journeys/browser` folder to any static host
(Netlify, GitHub Pages, Firebase Hosting, Nginx, or inside Spring Boot's `src/main/resources/static`).

## 2. Put in your details
Edit `src/app/data/site.config.ts`:
business name, WhatsApp number (digits with country code, e.g. 919876543210),
phone, email, Instagram / Facebook / YouTube links, address.

## 3. Add Kerala images (green, high quality)
Copy photos into `src/assets/images/` with these exact names
(JPG, about 1600px wide for hero, 800px for the rest, keep each under 300 KB):

    hero.jpg               (Munnar tea hills or Alleppey backwaters, wide)
    munnar.jpg  alleppey.jpg  thekkady.jpg  wayanad.jpg
    kovalam.jpg  varkala.jpg  kochi.jpg  athirappilly.jpg
    package-classic.jpg  package-backwater.jpg  package-hills.jpg

Free photo sources: unsplash.com, pexels.com, pixabay.com (check each licence).
Until an image exists, a green gradient is shown instead, so the page never looks broken.

## 4. Edit content
Destinations, packages, prices and "why us" items are in `src/app/data/travel.data.ts`.

## How the WhatsApp / Instagram parts work
- Floating WhatsApp + Instagram buttons (bottom right) on every screen size.
- Every "Book" / "Enquire" button opens `https://wa.me/<number>?text=...` with a prefilled message.
- The contact form builds a WhatsApp message from the fields (no server required).
