# Majid Company Website

## Current State
New project. No existing pages or backend logic.

## Requested Changes (Diff)

### Add
- Full single-page business website for "Majid Company" (digital services provider)
- Sticky navbar with logo text and smooth-scroll navigation links (Home, About, Services, Why Us, Contact)
- Hero section: company name, tagline, subtext, "Get Started" CTA linking to #contact
- About section: company description and mission
- Services section: 3 card items (Video Editing, Graphic Design, Digital Services) with icons and hover effects
- Why Choose Us section: 4 feature highlights with checkmark icons (Fast Delivery, Professional Quality, Affordable Price, Friendly Support)
- Contact section: phone (7868016295), email (yourgmail@gmail.com), WhatsApp note, WhatsApp button linking to https://wa.me/7868016295
- Footer with copyright info
- Scroll-triggered fade-in animations (IntersectionObserver)
- Hero background image (generated)

### Modify
- index.css: OKLCH tokens — deep navy primary, gold accent, clean neutrals; Mona Sans or Plus Jakarta Sans body font

### Remove
- Nothing (new project)

## Implementation Plan
1. Generate a hero background / logo image asset
2. Generate minimal Motoko backend (static site with no dynamic data needed — just a simple greeting/ping canister)
3. Build all frontend sections in App.tsx with design tokens applied
4. Wire smooth-scroll, sticky header, scroll animations
5. Validate, build, deploy
