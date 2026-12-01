# HearHer — Design spec

The final look for HearHer: warm paper, black ink and soft collage shapes, kept calm and clear for people with intellectual disabilities.
Mockups for four screens are in `docs/mockups/`. They are reference HTML: copy the exact values (colours, sizes, spacing, radii) from them, not the markup. Their `<x-dc>`, `<helmet>` and `<script type="text/x-dc">` tags are only for the design tool.

| Mockup | Screen | Route |
|---|---|---|
| `1-mode-select.html` | Who is using HearHer? | `/` |
| `2-pain-where.html` | Self mode: where does it hurt | `/pain` (step 1) |
| `3-pain-how-much.html` | Self mode: how much | `/pain` (step 3) |
| `4-caregiver-home.html` | Caregiver home | `/caregiver` |

---

## Two modes, two volumes

- **Self mode** is for the person with an intellectual disability. It uses one typeface (Atkinson Hyperlegible Next), big text, one question per screen, no movement, and a picture plus a word on every choice.
- **Caregiver mode** is a little more editorial. It uses Instrument Serif headings, DM Sans body text and small IBM Plex Mono labels.

---

## Colours

| Token | Hex | Use |
|---|---|---|
| `paper` | `#F2EFE4` | App background |
| `paper-light` | `#FBF8F0` | Unselected tiles, bottom nav, text on dark fills |
| `paper-warm` | `#F6F1E3` | Inset boxes inside cards |
| `ink` | `#101010` | All main text, borders, primary button |
| `ink-muted` | `#4A4741` | Secondary text (passes 4.5:1 on paper) |
| `mustard` | `#E0B44A` | Selected tile, "Me" tile, "Medium" pain, Ask about pain |
| `sage` | `#9AA46A` | "I help someone" tile, Guides |
| `sage-light` | `#C9D0A4` | "A little" pain |
| `oxblood` | `#8C3B48` | "A lot" pain, Social stories, active nav marker. Text on it: `paper-light` |
| `slate` | `#2C4A63` | Focus ring, Find products tile. Text on it: `paper-light` |
| `olive` | `#6E7A44` | Decorative blobs only, never for text |

Rules:
- **Never use colour alone to carry meaning.** Every choice has an icon and a word. Pain levels also show 1, 2 or 3 bars.
- Mustard text on paper fails contrast. Mustard is only ever a background with ink text on it.

---

## Fonts

Google Fonts:
```
https://fonts.googleapis.com/css2?family=Atkinson+Hyperlegible+Next:wght@400;600;700&family=Instrument+Serif&family=DM+Sans:opsz,wght@9..40,400;9..40,500;9..40,700&family=IBM+Plex+Mono:wght@500&display=swap
```

| Token | Family | Where |
|---|---|---|
| `font-easy` | Atkinson Hyperlegible Next | Everything in self mode, and the mode-select screen |
| `font-serif` | Instrument Serif | "HearHer" wordmark, caregiver headings |
| `font-sans` | DM Sans | Caregiver body text (400/500/700, **never 300**) |
| `font-mono` | IBM Plex Mono 500 | Caregiver labels only: uppercase, letter-spacing .12–.14em, minimum 10.5px |

### Type scale — self mode (Atkinson)
| Role | Size / line-height / weight |
|---|---|
| Screen question (h1) | 32px / 1.2 / 700 (30px if it wraps to two lines) |
| Big choice title | 27–32px / 1.1 / 700 |
| Tile label | 24px / 700 |
| Body / instruction | 19px / 1.35 / 400 |
| Small ("Step 1 of 4") | 17–18px, `ink-muted` |
| Buttons | 22px, 600 (secondary) / 700 (primary) |

### Type scale — caregiver mode
| Role | Style |
|---|---|
| h1 | Instrument Serif 34px / 1.08, letter-spacing -.02em |
| Summary line | DM Sans 19px / 500 |
| Card text | DM Sans 14.5px / 1.4 |
| Mono label | IBM Plex Mono 500, 11.5px (10.5px inside inset boxes), uppercase, .14em |
| Tile label | DM Sans 17px / 700 |
| Nav label | DM Sans 12.5px (500, active 700) |

---

## Shape and spacing

| Thing | Value |
|---|---|
| Screen padding | Self 24px sides, 52–56px top, 28–36px bottom. Caregiver 22px sides |
| Mode tiles (screen 1) | min-height 148px, radius 28px, 2px ink border, `box-shadow: 0 4px 0 #101010`, 84px icon circle |
| Body-part tiles (screen 2) | 2-column grid, gap 14px, height 136px, radius 26px |
| Pain-level rows (screen 3) | Full width, height 116px, gap 12px, radius 26px, 72px face |
| Caregiver cards | radius 24px, `border: 1px solid rgba(16,16,16,.14)`, `background: rgba(255,255,255,.72)`, `box-shadow: inset 0 1px 0 rgba(255,255,255,.8), 0 8px 22px rgba(0,0,0,.06)` |
| Caregiver tiles | 2-column grid, gap 12px, height 86px, radius 22px |
| Inset box | radius 14px, `paper-warm` |
| Bottom buttons (self) | height 64px, radius 32px. Back: 2px ink outline. Next: ink fill, paper text, flex 1.4 |
| Caregiver button | height 48px, pill, ink fill |
| Read-aloud button | 56px circle, 2px ink border, `rgba(255,255,255,.6)` fill, top right of every self-mode screen |
| Bottom nav (caregiver) | height 78px, `paper-light` at 92%, 1px top border, active item 700 + 18×3px oxblood bar |
| Progress | dots 10px; current step is a 28×10px filled pill; done steps filled; future steps 2px outline |

### Selected state (self mode)
Unselected: `paper-light` fill, 2px ink border.
Selected: **4px ink border + `0 4px 0 #101010` shadow + mustard fill** (oxblood for "A lot") **+ a tick badge** in the top-right corner (30–32px circle). Use `aria-pressed="true"`.

### Focus
`outline: 4px solid #2C4A63; outline-offset: 4px` (3px in caregiver mode) on every button and link.

---

## Icons
Inline stroke SVGs, `stroke-width` 2.6 (self mode) / 2 (caregiver), round caps and joins, ink colour. Copy them from the mockups. They're placeholders until the ARASAAC pictograms are in. Decorative SVGs get `aria-hidden="true"`.

## Decorative blobs
Soft organic shapes (`border-radius: 48% 52% 46% 54%` style) in olive, oxblood or mustard at 14–22% opacity, partly off-screen in the corners. **Static: no animation.** Mode-select and caregiver screens only. None on pain-board screens, so nothing pulls attention from the choices.

## Motion
None in self mode. Anything animated anywhere must respect `prefers-reduced-motion`.

## Accessibility rules (non-negotiable)
- Tap targets ≥ 44px (most are far bigger).
- Real `<button>` / `<a>` elements, never clickable `<div>`s.
- One question per screen in self mode.
- Every choice: icon + word.
- Text contrast ≥ 4.5:1.
