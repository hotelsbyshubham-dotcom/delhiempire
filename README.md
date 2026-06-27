# Hotel Delhi Empire DX — Website

A fully responsive 5-page hotel website built with HTML5, CSS3, and vanilla JavaScript.
No build tools, no frameworks — just open `index.html` in a browser.

---

## Folder structure

```
/
├── index.html        — Home
├── about.html        — About Us
├── rooms.html        — Rooms & Amenities
├── gallery.html      — Photo Gallery (masonry + lightbox)
├── contact.html      — Contact (form + map)
├── sitemap.xml       — SEO sitemap
├── robots.txt        — Crawler instructions
├── css/styles.css    — Global stylesheet
├── js/main.js        — Mobile nav, gallery filters, lightbox, form
└── images/           — Hotel photos (see images/README.txt)
```

---

## Required action: add the hotel photos

The site references 14 photos inside `/images/`. The exact filenames the HTML
expects are listed in `images/README.txt`. Save each photo from your Google
Business Profile with the matching filename, drop them all into `/images/`,
and the site will be complete.

The most-used hero image is `hotel-exterior-building.jpg`.

---

## Business data wired into the site

| Field    | Value |
|----------|-------|
| Name     | Hotel Delhi Empire DX |
| Address  | 8678, Arakashan Rd, Arya Nagar, Paharganj, Central Delhi, New Delhi, Delhi, 110055, India |
| Phone    | +91 89206 61188 (`tel:+918920661188`) |
| Email    | gm@hoteldelhiempiredx.in |
| WhatsApp | `https://wa.me/918920661188` |
| Geo      | 28.6437° N, 77.2167° E (approx., Paharganj/Arakashan Rd) |
| URL      | https://www.hoteldelhiempiredx.in/ (update if your domain differs) |

If your final domain is different from `www.hoteldelhiempiredx.in`, find &
replace that string across all 5 HTML files plus `sitemap.xml`.

---

## SEO checklist (already done)

- [x] Unique `<title>` and `meta description` per page
- [x] Open Graph + Twitter card tags
- [x] Canonical URLs
- [x] Semantic HTML (`<header>`, `<nav>`, `<main>`, `<section>`, `<footer>`)
- [x] Strict heading hierarchy (one H1 per page → H2 → H3)
- [x] Descriptive `alt` text on every image with target keywords
- [x] JSON-LD structured data (Hotel + LocalBusiness + WebSite + WebPage / AboutPage / ContactPage / ImageGallery + BreadcrumbList)
- [x] `sitemap.xml` with image entries
- [x] `robots.txt` allowing all crawlers
- [x] Mobile responsive (320 px upwards)
- [x] Lazy loading on non-hero images, `fetchpriority="high"` on hero
- [x] Accessible: skip-link, ARIA labels, keyboard-navigable lightbox

---

## Global features

- **Sticky header** with hotel brand, full nav, **Call Now** (tel:) + **WhatsApp** buttons.
- **Mobile menu** below 960 px width; **floating call/WhatsApp FABs** on mobile.
- **Topbar** with address, email and NDLS distance.
- **Footer** with full address, phone, email, WhatsApp, sitemap links, and embedded Google Map iframe.
- **Auto year** in copyright (no manual updates needed).

---

## Local preview

```bash
# from /projects/sandbox
python3 -m http.server 8000
# then open http://localhost:8000
```

Or just double-click `index.html` — everything is static.
