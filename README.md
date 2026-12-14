# AARSA Cafe — Premium Cinematic 3D Website

**Brand:** AARSA · *Every Cup Tells a Story.*

A luxury specialty cafe web application built with React, Vite, Tailwind CSS v4, Three.js / React Three Fiber, GSAP, Framer Motion, and React Router.

---

## Implemented Features

### 1. Stage 1 — Architecture & Design System
- Espresso Black (`#17110E`), Dark Mocha (`#302018`), Coffee Brown (`#68442F`), Champagne Gold (`#C6A16B`), Warm Cream (`#E9DCC7`), White (`#FFFFFF`).
- Editorial serif typography (`Playfair Display` / `Cormorant Garamond`) paired with `Inter`.
- Modular architecture across `src/animations`, `src/components`, `src/context`, `src/data`, `src/hooks`, `src/pages`, and `src/utils`.

### 2. Stage 2 — Cinematic 3D Exploded Coffee Cup Intro (`src/animations/`)
- Lazy-loaded WebGL 3D intro built with Three.js, `@react-three/fiber`, `@react-three/drei`, and GSAP timelines.
- **9 Distinct 3D Components:**
  1. Procedural ceramic coffee cup body with champagne-gold rim accent
  2. Separate curved ceramic handle
  3. Floating ceramic saucer with gold trim
  4. Custom GLSL-animated dark espresso liquid (visibly suspended above the cup during the explosion)
  5. Golden-brown coffee crema layer + splash crown
  6. Orbiting roasted coffee beans
  7. Suspended espresso & crema droplets
  8. Rising organic steam wisps
  9. Ambient champagne-gold dust particles
- **6-Scene Sequence (A–F):** Dark Intro → Cup Appearance → Slow-Motion Explosion (with visible suspended espresso & splash) → Cinematic Hold → Reassembly & Steam → Smooth Transition to Homepage.
- Includes **Skip Intro**, **Replay 3D Intro**, **LoadingScreen**, `prefers-reduced-motion` fallback, WebGL support fallback, and mobile optimization.

### 3. Stage 3 — Cinematic Homepage & Core Pages
- Full-screen hero with video-ready wrapper (`VITE_HERO_VIDEO_URL` or animated espresso motion backdrop; see `src/assets/videos/README.md`).
- Brand introduction, featured collection, coffee craftsmanship, signature drinks spotlight, cafe atmosphere, editorial gallery preview, clearly labelled demo testimonials, newsletter interface, and footer.
- Dedicated `Our Story` (`/about`), `Editorial Gallery` (`/gallery`), and `Visit & Contact` (`/contact`) pages with editable business contact placeholders.

### 4. Stage 4 — Interactive Menu & Demo Catalog (`src/pages/Menu.jsx`, `src/data/products.js`)
- 12 core demo products with exact INR pricing (`₹129` – `₹299`) + 1 seasonal unavailable demo item to demonstrate unavailable product handling.
- Animated category filter pills across all 9 categories (`Espresso`, `Cappuccino`, `Latte`, `Americano`, `Mocha`, `Cold Coffee`, `Frappes`, `Signature Drinks`, `Desserts`), live search, product details modal, quantity selector, and 3D-inspired hover elevations.

### 5. Stage 5 — Cart, Simulated Authentication & Checkout
- **Shopping Cart (`CartContext.jsx` & `currency.js`):** All subtotal, 5% GST tax, delivery fee (`₹49`, complimentary above `₹999` or on Cafe Pickup), and totals computed strictly in integer **paise** to eliminate floating-point rounding bugs. Includes LocalStorage persistence, flying product-to-cart animation, toast notification, slide-out drawer, and `/cart` page.
- **Authentication (`AuthContext.jsx` & `authService.js`):** Sign Up, Login, Password Visibility toggles, validation, Forgot Password interface, and `ProtectedRoute` guarding `/checkout`. Plaintext passwords are never stored in LocalStorage (salted SHA-256 digests used in Demo Mode). Ready for Firebase/Supabase adapter via `.env.example`.
- **Checkout & Order Confirmation (`/checkout`, `/order-success`):** Pickup/delivery toggle, customer & address validation, simulated demo payment methods, demo order reference generation, and cart clearing upon simulated order completion.

---

## Limitations & Demo Notes

1. **Hero Video Asset:** No licensed local `.mp4` video was supplied; the hero defaults to an animated multi-layer photographic espresso backdrop (`CinematicHeroBackdrop`). Place a licensed video at `src/assets/videos/aarsa-hero.mp4` and configure `VITE_HERO_VIDEO_URL` to use `<video>`.
2. **3D Depth of Field:** Uses lighting falloff, exponential fog, and radial cinematic vignette instead of `BokehPass` post-processing to maintain reliable performance and cross-GPU WebGL compatibility.
3. **Demo Data & Integrations:** Menu prices, testimonials, authentication, checkout payments, and contact details are clearly marked demo/editable placeholders. Real payment processing and Firebase/Supabase SDK calls are intentionally omitted until credentials are configured.

---

## Running Locally

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
npm run preview
```

---

## Deploying to Vercel

1. Push this repository to GitHub, GitLab, or Bitbucket.
2. Import the project in [Vercel](https://vercel.com) (Framework Preset: **Vite**).
3. Build command: `npm run build` · Output directory: `dist`.
4. `vercel.json` is included so client-side React Router routes rewrite cleanly to `/index.html`.
5. Optionally configure environment variables from `.env.example` in the Vercel dashboard.
