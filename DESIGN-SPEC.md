# Design Spec — Gupta Panipuri Center website

Inspiration: My Delhi Indian Streetary (Awwwards Honorable Mention, 17 Sep 2024, by Studio Smith-Cordell).
Only the *feel* is borrowed. No text, logo, images or code are copied.

## 1. What the inspiration does (observed)
- **Mood:** fun, loud, street-food energy. Bright orange (#FF5101) and black are the listed palette, with yellow headline type, a starburst behind the food photo and a Devanagari (Hindi) subtitle under the English headline.
- **Section order (home):** sticky header with a "Book" button → big hero ("Food From The Capital" + Hindi line) → grid of dish cards with small tags → feature block (drinks) → shop cards → events ("What's On") → news list → awards list repeated like a ticker → social → location cards → footer.
- **Signature interactions:** intro/hero motion, a menu with dietary filters, repeating text bands, bold custom buttons, a "Book a table" call to action that is always visible.

## 2. Adapted for Gupta Panipuri

### Layout
| Item | Decision |
|---|---|
| Max width | 1200px content container, centred |
| Spacing scale | 8 · 16 · 24 · 32 · 48 · 64 · 96 px |
| Header | `position: sticky`, black bar: logo left, nav, orange "Book a Counter" button right. Hamburger on mobile |
| Home order | Puri-crack intro → hero (starburst + photo, Hindi subtitle, rotating word) → moving text band → dish grid → live-counter block (Z-pattern) → events we cater → "since 1989" strip → location card → footer |
| Footer | 3 columns on desktop (about, quick links, visit/contact), 1 column on mobile |
| Sticky CTA | On phones a fixed bottom bar: "Call Us" + "Book on WhatsApp" |

### Typography
| Role | Font | Size | Weight |
|---|---|---|---|
| Title (h1) | Baloo 2 (closest free match to a chunky desi display face, also supports Hindi) | 46px desktop / 40px mobile | 800 |
| Section title (h2) | Baloo 2 | 40px | 800 |
| Subheading (h3) | Baloo 2 | 24px | 700 |
| Body | Poppins (sans-serif) | 16px, line-height 1.6 | 400 |
| Line length | max-width 560px ≈ 55–60 characters | | |
Fallback stack: `"Baloo 2", "Trebuchet MS", Arial, sans-serif` and `"Poppins", Arial, Helvetica, sans-serif`. No ALL-CAPS paragraphs.

### Colour palette
| Name | Hex | Use |
|---|---|---|
| Masala Orange | #FF5101 | Hero background, buttons, accents (taken from the inspiration) |
| Hover Orange | #D94300 | Button hover |
| Sap Green | #507D2A | Pudina-pani green: section backgrounds, tags |
| Deep Leaf | #1E3A14 | Footer, dark sections |
| Haldi Yellow | #FFC72C | Headline highlight on dark/orange, marquee text |
| Cream | #FFF6E5 | Page background |
| Ink | #19191A | Text, borders, header |
Contrast: ink on orange ≈ 6.6:1, white on sap green ≈ 4.9:1, yellow on ink ≈ 12:1.

### Imagery
- Real photos of the counter and dishes, 4:3 ratio for dish cards, wide (16:10) for hero/feature.
- Square corners with a thick 3px ink border (a bold "poster" look that also fits the syllabus, since border-radius isn't in it).
- Starburst illustration (SVG image) behind the hero photo, like the inspiration's food-in-a-starburst.

### Motion (JavaScript only, no CSS animation)
| Effect | How |
|---|---|
| Pani-puri crack intro | 5 SVG frames swapped with `setInterval` + `setAttribute("src")`; tap or auto-start; "Skip" button; overlay hidden with `classList.add("hidden")` |
| Rotating word in hero | `setInterval` every 1.8s, `index % words.length` |
| Moving text band | `setInterval` every 150ms moves the first character to the end with `.slice()` |
| Menu filter | buttons + `classList.toggle`, event delegation on the button group |
| Events slideshow | `setInterval` 4s + Prev/Next buttons |
| Hover | CSS `:hover` / `:active` colour swaps |
| Mobile menu, FAQ | `classList.toggle` |

### Responsive
- Mobile-first. Breakpoints: `min-width: 768px` (2 columns, nav shown) and `min-width: 1024px` (3 columns, hero side-by-side).
- `max-width: 767px`: show the sticky Call/WhatsApp bar, hide the desktop nav until the hamburger is tapped.
- Hero stacks (text above photo) on mobile; dish grid uses `repeat(auto-fit, minmax(260px, 1fr))`.
