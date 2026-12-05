# OptiPhys Website — Task List

## ✅ Completed

- [x] Core landing page (Hero, Problem, Footer)
- [x] What We Automate section (7 automation categories)
- [x] How It Works section (3-step process)
- [x] Solutions section (4 solution cards with metrics)
- [x] Contact form (validated form, success state)
- [x] **Full-page Contact Us route** (separate `ContactPage.jsx` with 7-service dropdown)
- [x] **"Let's Talk" landing section removed** (replaced by Contact page)
- [x] **Header CTA simplified** to single right-aligned blue "Contact Us" button
- [x] **Hero CTA reduced** to "Explore Workflows" only
- [x] **Premium single-service carousel** (one large card, chevron nav, "01 / 07" counter, smooth slide transitions, keyboard + touch support)
- [x] Smooth scroll navigation
- [x] Mobile menu
- [x] Scroll-reveal animations
- [x] **Scroll-driven canvas lead-pipeline animation** (`ScrollPipelineCanvas`, replaced the SVG cinematic animation; rAF-driven, time-based easing)
- [x] Logo rebranded to company image + vertical-cut wordmark
- [x] Social links removed from footer
- [x] CLAUDE.md documentation updated
- [x] **Removed deprecated dependencies from package.json** (Three.js, R3F, Drei, GSAP)
- [x] **Deleted legacy Three.js files** (`ecosystem/` directory, dead 3D props in `automations.js`)
- [x] **Build verified** 2026-12-05 (no errors, ~191 kB main / 61 kB gzip + 11.4 kB animation chunk)
- [x] **Mobile responsiveness verified** (animation uses `overflow-hidden`, `pointer-events-none`, `aria-hidden`; `prefers-reduced-motion` honored)
- [x] **Accessibility audit completed** (added skip-to-content link, `main` landmark, ARIA roles, keyboard focus states)
- [x] **SEO meta tags added** (Open Graph + Twitter Card + theme-color + robots)
- [x] **Contact form submits to Google Sheets** via Google Apps Script (`VITE_GOOGLE_APPS_SCRIPT_URL`), with formula-injection guard
- [x] **Floating WhatsApp click-to-chat button** (`WhatsAppButton.jsx`, number/message in `constants.js`)
- [x] **Real phone number** on Contact page (+91 78423 63232)
- [x] **Cloudflare deploy config** (`wrangler.jsonc`, serves `dist/` with SPA fallback)

## 📋 Maintenance

- [ ] Replace `/og-image.png` placeholder with real 1200×630 Open Graph image before deploying
- [ ] Delete unused legacy `src/components/sections/ContactSection.jsx` (not imported anywhere)
- [ ] Make sure `VITE_GOOGLE_APPS_SCRIPT_URL` is set in the Cloudflare build environment (the form silently "succeeds" if the script is misconfigured, because `no-cors` responses are opaque)
- [ ] Run periodic `npm audit` to check for dependency vulnerabilities

## 🚀 Future Enhancements (Lower Priority)

- [ ] Add testimonial section
- [ ] Add pricing / plans section
- [ ] Add case study / portfolio section
- [ ] Email notification on new contact (e.g. `MailApp` inside the Apps Script)
- [ ] Admin dashboard to view/export submitted leads (currently viewable in the Google Sheet)
- [ ] Dark/light mode toggle
- [ ] Add unit tests for hooks (`useScrollProgress`, `useSmoothScroll`)
- [ ] Add lighthouse CI to track performance scores
- [ ] Add structured data (JSON-LD) for Business / Organization
- [ ] Add sitemap.xml and robots.txt
