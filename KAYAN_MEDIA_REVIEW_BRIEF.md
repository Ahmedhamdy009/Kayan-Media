# Kayan Media Website Redesign — Complete Review Brief & Technical Handoff

> **Purpose of this file:** Share this complete document with external AI reviewers (such as Muse, Instinct, Claude, ChatGPT, or senior UI/UX & conversion engineers) to get deep, actionable design, UX, conversion, SEO, and engineering suggestions before finalizing the homepage and migrating internal pages / WordPress.

---

## 1. Project Snapshot

| Field | Value |
| :--- | :--- |
| Company Name | **كيان ميديا — Kayan Media** (founded 2008, Cairo — Nasr City & Maadi; serving Egypt, Saudi Arabia, Gulf, & Europe) |
| Live Current Official Site (WordPress) | `https://kayanmedia.com/` |
| Live Redesign Preview (Vercel) | `https://kayan-media-web.vercel.app` |
| GitHub Repository | `https://github.com/Ahmedhamdy009/Kayan-Media.git` |
| Primary Brand Colors | Red (`#E11D35` / hover `#BE1227`), Obsidian Black (`#070708` / `#0E0E11` / `#111116`), Pure White (`#FFFFFF`), Porcelain (`#F6F6F8`) |
| Primary Goal | Outperform both the existing Kayan Media website and direct competitors visually, structurally, and in lead conversion — **without losing a single indexed Google URL**. |
| Final Stage Constraint | After approving and finishing the Next.js web build, the final site will eventually be migrated to **WordPress** (Custom Theme / CPTs + ACF). Therefore, CSS/SVG/DOM/animations must stay cleanly portable (no exotic WebGL/Three.js lock-in). |

---

## 2. Direct Competitor Benchmarks Analyzed

1. **QeemaTech** (`https://qeematech.net/`)
   - *Stack:* WordPress + Elementor + Rank Math + Swiper.
   - *Strengths:* Rich descriptive dropdown mega-menus, huge portfolio volume (`117+` links), enterprise systems positioning (ERP/CRM), fast WhatsApp CTAs, strong proof numbers.
   - *Weaknesses:* No direct `tel:` phone CTA on homepage, crowded portfolio wall with no smart search / live dual-view / domain chrome, cyan/navy look.
2. **Method Agency** (`https://method.com.eg/`)
   - *Stack:* Custom ASP.NET + Bootstrap.
   - *Strengths:* Uses **Red / White / Black** (same color family as Kayan Media!), FAQ accordion, video demos, payment gateways/banks trust bar, direct call + WhatsApp + form, `/en/` toggle.
   - *Weaknesses:* Older Bootstrap aesthetic, `Arial` typography, limited visual craft/motion, flat portfolio filtering.

**Strategic Target:** Beat **Method** on the exact same Red/Black/White territory with far superior Swiss-Arabic typography, visual depth, motion choreography, and interactive proof — and beat **QeemaTech** on portfolio UX, searchability, call-to-action clarity, and performance.

---

## 3. Hard Business & SEO Requirements

1. **Clear High-Intent CTAs Everywhere:** Calls (`tel:01018287789`), WhatsApp (`https://wa.me/201018287789`), instant quote builder, and message form inviting visitors to call or message immediately.
2. **100% URL Preservation (Zero Lost Indexing):**
   - Exact live slugs preserved including hamza/number quirks:
     - `/` (Home)
     - `/تصميم-مواقع-انترنت/` (used as **"من نحن"** in live header/footer!)
     - `/خدماتنا/`
     - `/تصميم-مواقع-أنترنت/` (Web Design service — with hamza `أ`)
     - `/برمجة-التطبيقات/`
     - `/التسويق-الالكتروني-2/` (with `-2`)
     - `/تحسين-محركات-البحث-seo/`
     - `/تصميم-الهويات-التجارية/`
     - `/سابقة-الاعمال/`
     - `/أفضل-شركات-تصميم-مواقع-انترنت/` (Blog hub)
     - `/أتصل-بنا/` (with hamza `أ`)
   - Complete sitemap extracted from live site:
     - **35 real business/service/pricing/landing pages** (all kept!)
     - **58 portfolio projects** (ALL 58 now have real scraped images & live URLs!)
     - **143 blog posts** (all routes preserved!)
     - **40 Porto WordPress theme demo pages** + `10` `?porto_builder=` URLs excluded from the clean `sitemap.xml`!
   - **4 new clean pages added:** `/أنظمة-erp-و-crm/`, `/استضافة-مواقع-ودعم-فني/`, `/الأسئلة-الشائعة/`, `/طلب-عرض-سعر/`.
3. **Real Official Data Preserved:**
   - Logo: `https://kayanmedia.com/wp-content/uploads/2026/04/new_logo_kayan-removebg-preview.webp`
   - Real counters: `+4,500` تصميم احترافي, `+500` عملاء سعداء, `+220` تهيئة مواقع لمحركات البحث, `+18` عاماً من الخبرة (منذ 2008).
   - Branches: مدينة نصر (`2 محسن رشدي، أمام معهد الألسن`) & المعادي (`11/3 شارع الجزائر`).
   - Phone: `01018287789` | Emails: `info@kayanmedia.com`, `support@kayanmedia.com`.
   - Real YouTube testimonial videos: `7PxXWEQQ5RQ` & `02Q6YkQ2U7E`.
   - Real social links currently known: Facebook & YouTube (awaiting LinkedIn/Instagram/TikTok/Behance if available).

---

## 4. Tech Stack & Project Structure

- **Framework:** Next.js 15.5 (`App Router`, `trailingSlash: true`, `images: { unoptimized: true }`)
- **Language:** TypeScript (strict)
- **Styling:** Tailwind CSS v4 + CSS custom properties (`globals.css`)
- **Icons & Motion:** `lucide-react`, `framer-motion` (transform/opacity only for easy WordPress port!)
- **Fonts:** `IBM Plex Sans Arabic` + `Cairo` (`next/font/google`, RTL `lang="ar" dir="rtl"`)
- **Hosting / CI:** GitHub (`main`) → Vercel auto-deploy

```text
src/
├── app/
│   ├── globals.css
│   ├── layout.tsx                   # RTL, fonts, JSON-LD Organization, ScrollProgress, Navbar, Footer, FloatingDock
│   ├── page.tsx                     # 13-band flagship Homepage
│   ├── not-found.tsx
│   ├── robots.ts
│   ├── sitemap.ts                   # Clean sitemap (35 pages + 58 portfolio + 143 posts + 4 new)
│   └── [...slug]/page.tsx           # Universal SEO preservation router for all 236+ Arabic URLs
├── components/
│   ├── Navbar.tsx                   # Utility bar + 3-column full-width Mega-Menu with live Snood Hotels spotlight
│   ├── HeroShowcaseV2.tsx           # Full-width (max 1680px) viewport-filling hero + live browser stage + KPI strip
│   ├── MotionPrimitives.tsx         # ScrollProgressBar, Reveal, AnimatedCounter
│   ├── ServicesStageV2.tsx          # Split-screen numbered index + sticky dark KPI showcase (user's favorite!)
│   ├── PortfolioGalleryV2.tsx       # 38 unique curated real clients, SSL browser spotlight + thumbnail rail, live search, category counts, market filter, Grid/Index toggle, cinema lightbox
│   ├── IndustriesSectionV2.tsx      # 6 sector blueprint tabs paired with real sector projects
│   ├── ProcessTimelineV2.tsx        # Scroll-linked crimson vertical rail + icons, timing, deliverables & SLA card
│   ├── PerformanceCompareV2.tsx     # Animated SVG score rings + hairline comparison matrix vs templates
│   ├── QuoteBuilder.tsx             # Interactive 30-sec project brief builder -> Copy / 1-click WhatsApp / Call
│   ├── TestimonialsEditorialV2.tsx  # 4s auto-advance slider + pause + 2 real YouTube video facades + values cards
│   ├── InfrastructureSectionV4.tsx  # Live server status widget, 4 SLA pillar bars, dark-surface hosting partner marquee, filterable brand-styled payment gateway cards
│   ├── FaqAccordion.tsx
│   ├── ContactSection.tsx           # Validated form + WhatsApp handoff + both official branches
│   ├── FloatingDock.tsx             # Refined bottom glass pill (Call pulse + WhatsApp + Request Quote)
│   ├── Footer.tsx                   # Executive dark footer + payment integration badges strip
│   └── InternalPageView.tsx         # Dynamic views for services, about, 58 real-image portfolio pages, 143 posts
└── data/
    ├── kayan-data.ts
    ├── kayan-seo-routes.json        # 35 real pages + 40 demo flagged + 58 portfolio + 143 posts
    ├── portfolio-media.json         # ALL 58 portfolio items with verified images + live client URLs
    └── featured-posts.json          # 8 fresh non-2024 verified blog posts with real covers
```

---

## 5. Complete Homepage Sections Inventory (V7 Current State)

1. **Navbar & 3-Column Mega-Menu:** Utility bar + services split (Dev vs Growth) + live project spotlight + Call + Red CTA.
2. **Full-Width Cinematic Hero (`HeroShowcaseV2`):** Edge-to-edge dark architectural hero (`100vh` balanced), live rotating 5-project browser showcase (`snoodhotels.sa`, `alfanaruniversity.com`, `lcentre.co.uk`, `elmishkah.com`, `3omrtk.com`), bottom glass KPI strip (`+4,500`, `+500`, `+220`, `+18`).
3. **Kinetic Outline Manifesto Ticker + Dual-Row Real Partner Logos:** Infinite scroll ticker + 14 real partner logos with **luminance-matched tile backgrounds** (white-ink logos on dark `#111116` tiles, dark-ink logos on light `#f6f6f8` tiles!).
4. **Interactive Split-Screen Services Stage (`ServicesStageV2`):** Numbered index (`01`–`08`) driving a sticky dark showcase stage with deliverables, KPI bars, and direct CTAs *(approved as favorite by stakeholder)*.
5. **Flagship Real-Screenshot Portfolio Showcase (`PortfolioGalleryV2`):** 38 deduplicated real clients, full-frame SSL browser spotlight + 6-project visual thumbnail rail (replaced awkward cropped phone frame), live search, market filter (`مصر` / `السعودية` / `دولي`), Grid vs Index view, load-more expansion, keyboard-navigable cinema lightbox.
6. **Industry Solutions Blueprints (`IndustriesSectionV2`):** 6 tabs (مقاولات وعقارات، متاجر وتجزئة، سياحة وفنادق، عيادات وعناية، تعليم وأكاديميات، شحن وخدمات) paired with real sector sites.
7. **Scroll-Linked Execution Timeline (`ProcessTimelineV2`):** Animated vertical crimson rail, icons, milestone duration pills, delivered artifact per step, sticky SLA guarantee card.
8. **Engineering Performance Comparison (`PerformanceCompareV2`):** Animated SVG Core Web Vitals rings (`98/100/99/97` vs template averages) + comparison matrix.
9. **Interactive Quote Builder (`QuoteBuilder`):** 30-second scope configurator outputting pre-filled WhatsApp brief + copy + direct call.
10. **Auto-Advancing Testimonials + Real YouTube Videos + Core Values (`TestimonialsEditorialV2`):** 4-second auto-slider with crimson countdown progress bar, play/pause, 2 embedded lazy YouTube video modals (`7PxXWEQQ5RQ`, `02Q6YkQ2U7E`), and animated icon cards for الهدف / الرؤية / الرسالة.
11. **Enterprise Infrastructure, Hosting & Payment Gateways (`InfrastructureSectionV4`):** Live telemetry widget, 4 SLA pillar bars, **dark-tile infinite marquee for pure-white Hosting/CMS PNG logos** (`WordPress`, `cPanel`, `Hostinger`, `Bluehost`, `GoDaddy`), **filterable brand-styled payment gateway cards** (`Paymob`, `MyFatoorah`, `Stripe`, `Fawry`, `Tap`, `Tabby`, `Tamara`, `HyperPay`) with monogram badges, market tags, and supported methods.
12. **Visual Editorial Articles Magazine:** 8 fresh **non-2024** verified blog posts with real covers (2 large featured cards + 6 horizontal thumbnail rows).
13. **Split FAQ + Closing Contact Experience + Payment Footer + Glass Floating Dock.**

---

## 6. Issues Already Caught & Fixed Across Iterations

- Fixed Vercel preset (`Other` + manual overrides → `Next.js` + `vercel.json`).
- Replaced text-only portfolio cards with **all 58 real project screenshots & live URLs** (deduplicated to 38 unique polished clients in homepage gallery while preserving all 58 URL paths).
- Fixed **25 wrong-month `404` image paths** across Hero, Portfolio, and Industries (HTTP audit now `90/90` `200 OK`, `0` broken, `0` non-ASCII).
- Removed awkward cropped desktop-inside-mobile overlay frame in Portfolio Spotlight; replaced with crisp full-frame SSL desktop browser + clickable thumbnail rail.
- Fixed **5 invisible pure-white Hosting/CMS PNG logos** (`lum=255.0` sitting on `bg-white`!) by moving them onto dark `#191922 → #111116` glass cards.
- Fixed **4 light-ink client logos** (`3OMRTK-LOGO`, `artlogo`, `LAWER`, `MAYSLOGO-1`) by automatically pairing them with dark tiles while keeping dark-ink logos on light tiles.
- Upgraded plain-text payment gateway cards to brand-accented monogram integration cards with filter tabs and supported checkout method pills.
- Replaced outdated `2024` homepage featured article slots with fresh timeless/2025/2026 articles (while keeping all old URLs preserved in SEO routes & sitemap).

---

## 7. Known Gaps & Upcoming Phases (Not Yet Finished)

1. **Full Internal Content Migration:** The 35 preserved pages, 58 portfolio detail pages, and 143 blog posts currently have preserved routes, metadata, and real portfolio images/links — full body copy & extra inner galleries still need to be pulled from `kayanmedia.com`.
2. **Real Backend Form Submission:** `ContactSection` currently validates and prepares a 1-click WhatsApp handoff; needs a real email endpoint (e.g., Resend / Formspree / API route) to deliver straight to `info@kayanmedia.com` in addition to WhatsApp.
3. **Real SVG Brand Logos for Payment Gateways (Optional Upgrade):** Currently uses custom monogram badges (`PM`, `MF`, `S`, `FW`, `TP`, `tb`, `tm`, `HP`); could be upgraded to official crisp monochrome SVG logos.
4. **Extra Social Links & Additional Testimonial Videos:** Currently links Facebook & YouTube (`2` videos); awaiting LinkedIn / Instagram / TikTok / Behance URLs and any extra review videos.
5. **Bilingual English Support (`/en/`):** Optional future differentiator against QeemaTech (matching Method).
6. **301 Redirect Map for the 40 Porto Theme Demo URLs:** Needed during final production launch & WordPress migration.
7. **Core Web Vitals / Asset Self-Hosting:** Currently images hotlink directly to `kayanmedia.com/wp-content/uploads/...`. Before launching or replacing `kayanmedia.com`, assets must be mirrored/local or retained on the WordPress media library.
8. **Final WordPress Migration:** Custom Block/PHP theme + CPTs (`portfolio`, `services`) + ACF fields + identical Arabic permalinks.

---

## 8. Review Prompt / Questions for External AI Models (Muse / Instinct / etc.)

Please review `https://kayan-media-web.vercel.app` alongside this brief and answer critically (no fluff or sycophancy):

1. **First-Impression & Visual Hierarchy:** Does the full-width Hero + dark/light alternating rhythm feel like a top-tier regional agency, or does any section still feel dense, repetitive, or template-like?
2. **Homepage Length & Pacing:** With 13 bands on the homepage, which sections should be tightened, merged, reordered, or removed to maximize conversion and reduce scroll fatigue — especially **should the Articles section stay on the homepage or be moved/condensed**?
3. **Conversion & CTA Friction:** Are the Calls to Action (Call, WhatsApp, Quote Builder, Contact Form, Floating Dock) clear and trustworthy, or are there *too many* competing buttons? What copy improvements would raise Egyptian & Saudi B2B leads?
4. **Portfolio Presentation:** How can the 38-client showcase feel even more authoritative (e.g., adding 2-line measurable case-study outcomes, client sector logos, or video walkthroughs)?
5. **Typography & RTL Craft:** Critique the balance between `IBM Plex Sans Arabic` display weights, English micro-labels (`VERIFIED`, `LIVE`, `SLA GUARANTEE`), spacing, and contrast on both desktop (1440–1920px) and mobile (390px).
6. **Infrastructure & Payment Section:** Do the dark-tile hosting marquee and monogram payment gateway cards look credible enough for enterprise buyers, or what specific visual proof would make them stronger?
7. **Trust Signals & Missing Differentiators:** Compared to `qeematech.net` and `method.com.eg`, what **one high-leverage feature or proof asset** is still missing?
8. **WordPress Portability & SEO Safety:** Flag any architectural or URL-encoding edge cases (Arabic hamza slugs, trailing slashes, hotlinked WP media, dynamic `[...slug]` vs static generation) to fix *before* final launch and WordPress migration.
