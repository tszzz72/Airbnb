---
kind: component
component: Card
revision: 1
status: approved
source_kind: figma
source_url: https://www.figma.com/design/L3nQNa9QL81EzfSsiG00Q6/Final-Airbnb-UI-Kit--Community-?node-id=238-2378&m=dev
facts_complete: true
open_questions: 0
---

# Card Component Plan

## 1. Request and Rules

- Request: Implement the Card component from Figma with all 6 variants
- Common rules: docs/ai-component-workflow.md v1.0
- Design spec: docs/ai-design-system-spec.md v1.1
- Figma file: L3nQNa9QL81EzfSsiG00Q6, node 238:2378, read 2026-12-07
- Token baseline: src/tokens/tokens.css (Airbnb palette + gradients)

## 2. Component Role and AI Interpretation

| Item | Confirmed Facts | AI Interpretation | User Decision |
|---|---|---|---|
| Component role | Surface that groups related content (stay info, reservation details) | Container with image, text, icons | Confirmed |
| Clickable area | Card itself is not clickable (per page spec) | No click handler on root | Confirmed |
| Heart toggle | Heart icon toggles full/empty on click | Interactive heart button | Confirmed |
| Keyboard/focus scope | Focus ring around entire card | :focus-visible styling | Confirmed |
| Disabled behavior | N/A | — | Confirmed |

## 3. Existing Component and Change Scope

- Existing Card component: src/components/Card/Card.tsx (starter spec)
- Current: Basic container with border and shadow
- Reason for update: Match Figma Airbnb design with 6 variants
- Files to change: Card.tsx, Card.css, Card.stories.tsx, Card.figma.tsx
- Impact: Existing consumers may need to add cardType prop

## 4. Nested Parts

No nested kit parts. All elements (heart icon, star icon, dots) are drawn inside this component from Figma SVG assets.

| Figma Instance | Original Component | Figma Variant | Kit Component | Status |
|---|---|---|---|---|
| — | — | — | none — all drawn inside | confirmed |

## 5. Figma States and Sizes

| Node ID / Combination | Evidence | Event/State | Applies To | Different from Base | Icon | API/CSS | Status |
|---|---|---|---|---|---|---|---|
| 238:2494 Default Card | Figma read | Base variant | All | 303×387 | heart, star, dots | cardType="default" | confirmed |
| 238:2379 Sleep Card | Figma read | Variant | Sleep | 319×268 | heart, star, dots | cardType="sleep" | confirmed |
| 238:2383 Reservation Card | Figma read | Variant | Reservation | 373×532 | heart, star, calendar, gradient | cardType="reservation" | confirmed |
| 238:2420 Reservation Confirmation Card | Figma read | Variant | Confirmation | 477×509 | heart, star, image | cardType="confirmation" | confirmed |
| 238:2461 Discount Card | Figma read | Variant | Discount | 324×429 | heart, star, gradient | cardType="discount" | confirmed |
| 238:2517 Map Card | Figma read | Variant | Map | 327×289 | heart, star, map pin | cardType="map" | confirmed |

- Focus ring: 2px solid primary color, 2px offset (matches Button)
- Heart toggle: Works on all variants, not saved after reload
- Image placeholder: Gray (#B0B0B0) when no image provided

## 6. Color and Token Mapping

| Element / State | Figma Value | Primitive | Semantic Role | CSS Value | Match | Notes |
|---|---|---|---|---|---|---|
| Image placeholder bg | #B0B0B0 | neutral-06 | --color-border-strong | var(--color-border-strong) | ✓ | Gray placeholder |
| Primary text | #222222 | shade-02 | --color-text | var(--color-text) | ✓ | Location, price |
| Secondary text | #5E5E5E | neutral-08 | — | var(--color-neutral-08) | ✓ | Area, dates (no semantic role) |
| Border | #DDDDDD | neutral-03 | --color-border | var(--color-border) | ✓ | Card borders |
| Success text | #008A05 | discounts | --color-success | var(--color-success) | ✓ | Discount amounts |
| Secondary text alt | #717171 | neutral-07 | --color-text-secondary | var(--color-text-secondary) | ✓ | Reviews, labels |
| White text on dark | #FFFFFF | shade-01 | --color-on-primary | var(--color-on-primary) | ✓ | Text on gradients |
| Reservation Card bg | gradient | — | — | var(--gradient-card-1) | ✓ | Gradient background |
| Reservation Card gradient overlay | gradient | — | — | var(--gradient-card-2) | ✓ | Gradient overlay |
| Discount Card bg | gradient | — | — | var(--gradient-card-3) | ✓ | Gradient background |
| Shadow | elevation-03 | — | — | var(--elevation-03) | ✓ | 0px 6px 16px #0000001F |

- New token needed: `--color-neutral-08` (#5E5E5E) for secondary text — currently no semantic role
- All gradients use `background-image: var(--gradient-*)` — never write gradient values directly

## 7. Icons and Assets

| Asset | Source | Size/Color | States | Confirmed |
|---|---|---|---|---|
| Heart | imgHeart SVG | 24×24, toggles outline/filled | All variants | ✓ |
| Star | imgStar1 SVG | 16×16, black | All variants | ✓ |
| Dots (carousel) | imgGroup1 SVG | 49×6 | Default, Sleep | ✓ |
| Calendar icon | imgBootstrapCalendarRange SVG | 24×24 | Reservation | ✓ |
| Map pin | imgGroup12 SVG | 24×24 | Map | ✓ |

All SVGs will be inlined as React components to preserve exact geometry.

## 8. Public API

| Prop / Event | Evidence | Default/Allowed | Behavior | Keyboard/Disabled | User Decision |
|---|---|---|---|---|---|
| cardType | Figma variants | "default" \| "sleep" \| "reservation" \| "confirmation" \| "discount" \| "map" | Visual layout | — | Confirmed |
| image | Figma image area | ReactNode \| string | Image content or URL | — | Confirmed |
| title | Figma text | string | Main text (location, stay name) | — | Confirmed |
| subtitle | Figma text | string | Secondary text (area, dates) | — | Confirmed |
| price | Figma text | string | Price display | — | Confirmed |
| rating | Figma text | number | Star rating value | — | Confirmed |
| reviews | Figma text | number | Review count | — | Confirmed |
| hearted | Figma heart state | boolean | Heart filled/empty | — | Confirmed |
| onHeartClick | Heart interaction | function | Toggle heart callback | Enter/Space | Confirmed |
| children | React | ReactNode | Custom content slot | — | Confirmed |

## 9. Q&A

| Q# | Open Item | Options | User Answer | Status |
|---|---|---|---|---|
| — | All items resolved | — | — | resolved |

## 10. Verification Plan

| Check | Expected | Method | Evidence |
|---|---|---|---|
| All 6 variants render | Correct layout per Figma | Storybook Matrix story | Visual review |
| Heart toggle | Fills/empties on click | Real click + play function | play function |
| Image placeholder | Gray #B0B0B0 when no image | Computed style | Screenshot |
| Gradient backgrounds | Match Figma exactly | Computed background-image | Screenshot |
| Focus ring | 2px primary, 2px offset | Tab navigation | Screenshot |
| Token usage | Semantic only (except --color-neutral-08) | pnpm ds:guard | Pass |
| Type safety | No TypeScript errors | pnpm typecheck | Pass |

Required commands: pnpm ai:check Card, pnpm ai:verify Card, pnpm typecheck, pnpm ds:guard

## 11. User Review

- Pending approval
- Approved revision: —
- Conditions before implementation: User approval of this plan
