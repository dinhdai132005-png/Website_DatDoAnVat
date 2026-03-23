# Frontend Structure Proposal

## Recommended stack
- Next.js
- React
- Tailwind CSS
- TypeScript

## Suggested structure
```text
src/
├─ app/
│  ├─ layout.tsx
│  ├─ page.tsx
│  └─ globals.css
├─ components/
│  ├─ layout/
│  │  ├─ site-header.tsx
│  │  ├─ site-footer.tsx
│  │  ├─ mobile-menu-drawer.tsx
│  │  └─ page-container.tsx
│  ├─ home/
│  │  ├─ hero-section.tsx
│  │  ├─ category-section.tsx
│  │  ├─ best-seller-section.tsx
│  │  ├─ combo-section.tsx
│  │  ├─ brand-usp-section.tsx
│  │  ├─ ordering-steps-section.tsx
│  │  ├─ featured-suggestions-section.tsx
│  │  ├─ reviews-section.tsx
│  │  └─ final-cta-section.tsx
│  ├─ ui/
│  │  ├─ button.tsx
│  │  ├─ icon-button.tsx
│  │  ├─ badge.tsx
│  │  ├─ tag.tsx
│  │  ├─ section-header.tsx
│  │  ├─ product-card.tsx
│  │  ├─ combo-card.tsx
│  │  ├─ usp-card.tsx
│  │  ├─ step-card.tsx
│  │  ├─ review-card.tsx
│  │  ├─ cart-button.tsx
│  │  └─ search-button.tsx
│  └─ icons/
│     ├─ cart-icon.tsx
│     ├─ search-icon.tsx
│     ├─ menu-icon.tsx
│     ├─ arrow-right-icon.tsx
│     └─ social-icons.tsx
├─ data/
│  └─ home-data.ts
├─ types/
│  └─ home.ts
├─ lib/
│  └─ utils.ts
└─ styles/
   └─ tokens.css
```


## UI direction reminders
- Use bright background tones
- Keep the interface professional and premium
- Prefer SVG icons
- Use effects sparingly and intentionally
- Prioritize mobile-first responsiveness, then polish desktop
