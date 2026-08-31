# Coffee Land Hotel — Website

A production-ready hotel website built with React (JavaScript, no
TypeScript), plain CSS3, and Bootstrap 5. Distinct design direction
from a restaurant site — a warmer, greener "coffee estate lodge" look
(Fraunces + Inter, forest green + terracotta) built for a hotel with
rooms and outdoor terrace dining.

## Getting Started

```bash
npm install
npm run dev       # start local dev server
npm run build      # production build (outputs to /dist)
npm run preview    # preview the production build locally
```

## Structure

```
src/
  components/       # one folder per section, each with its own CSS
  data/              # roomsData.js, testimonialsData.js, galleryData.js
  hooks/useReveal.js # shared scroll-reveal animation hook
  App.jsx
  index.css          # design tokens (colors, type, spacing) + globals
```

## Notes for the client handoff

- All images are placeholder photos from Unsplash. Replace the URLs
  in `src/data/*.js`, `Hero.css`, `About.jsx`, and `OutdoorSeating.jsx`
  with real photos of the hotel before launch.
- The Booking and Newsletter forms are frontend-only (no backend).
  Wire them up to a real booking/email service before going live.
- The Google Map in `Contact.jsx` is a generic embed for "Bonga,
  Ethiopia" — swap in the exact pinned location once confirmed.
- Update phone, email, address, and room prices to match the real
  property.
