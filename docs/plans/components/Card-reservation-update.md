---
kind: component
component: Card
revision: 2
status: approved
source_kind: figma
source_url: https://www.figma.com/design/L3nQNa9QL81EzfSsiG00Q6/Final-Airbnb-UI-Kit--Community-?node-id=238-2383&m=dev
facts_complete: true
open_questions: 0
---

# Card Component Plan — Reservation Card Update (Revision 2)

## 1. Request and Rules

- Request: Update the Reservation Card variant (cardType="reservation") to match Figma design exactly
- Common rules: docs/ai-component-workflow.md v1.0
- Figma file: L3nQNa9QL81EzfSsiG00Q6, node 238:2383, read 2026-12-07
- Token baseline: src/tokens/tokens.css (Airbnb palette + gradients)

## 2. Component Role and AI Interpretation

| Item | Confirmed Facts | AI Interpretation | User Decision |
|---|---|---|---|
| Component role | Price breakdown card for reservation details | Shows nightly price, fees, and total | Confirmed |
| Clickable area | Card itself is not clickable | No click handler on root | Confirmed |
| Keyboard/focus scope | Focus ring around entire card | :focus-visible styling | Confirmed |

## 3. Existing Component and Change Scope

- Existing Card component: src/components/Card/Card.tsx
- Current reservation variant: Simple layout with "Your reservation" header
- Reason for update: Match Figma Airbnb design with full price breakdown
- Files to change: Card.tsx, Card.css
- Impact: Reservation card will show detailed pricing instead of simple header

## 4. Figma Design Structure (373×532px)

| Section | Position | Content | Tokens |
|---|---|---|---|
| Root container | 0,0 | 373×532, white bg, border #DDDDDD, rounded 12px, shadow | --color-surface-raised, --color-border |
| Price header | 24,24 | $500 (strikethrough) + $440/night (gradient text) | --gradient-card-type-reservation-card-1 |
| Rating row | 209,30 | Star + 4.99 + dot + 337 reviews | --color-text, --color-neutral-08 |
| Date picker area | 24,74 | Two bordered boxes (CHECK-IN/CHECKOUT) with dates | --color-border-strong, --color-text-secondary |
| Calendar icon | 315,93 | Calendar icon (right side) | — |
| Gradient bar | 24,129 | Gray rectangle (image placeholder) | --color-border-strong |
| Guest info | 24,86/100 | GUESTS label + 1 guest value | --color-text, --color-text-secondary |
| Reserve button | 24,204 | "Reserve" button with gradient bg | --gradient-card-type-reservation-card-2 |
| Notice text | 102,276 | "You won't be charged yet" | --color-neutral-08 |
| Price breakdown | 24,317-489 | Itemized list with prices | --color-text, --color-success |
| Total line | 24,465 | Horizontal line separator | --color-border |
| Total row | 24,489 | "Total before taxes" + $2,400 (bold) | --color-text |

## 5. Color and Token Mapping

| Element | Figma Value | Semantic Role | CSS Value | Notes |
|---|---|---|---|---|
| Card background | #FFFFFF | --color-surface-raised | var(--color-surface-raised) | White card |
| Card border | #DDDDDD | --color-border | var(--color-border) | Light gray border |
| Primary text | #222222 | --color-text | var(--color-text) | Labels, prices |
| Secondary text | #5E5E5E | --color-neutral-08 | var(--color-neutral-08) | Dates, notice |
| Tertiary text | #717171 | --color-text-secondary | var(--color-text-secondary) | Nightly price label |
| Success/discount | #008A05 | --color-success | var(--color-success) | Discount amount |
| White on gradient | #FFFFFF | --color-on-primary | var(--color-on-primary) | Reserve button text |
| Image placeholder | #B0B0B0 | --color-border-strong | var(--color-border-strong) | Gray rectangle |
| Price gradient | gradient | — | var(--gradient-card-type-reservation-card-1) | $440 text |
| Button gradient | gradient | — | var(--gradient-card-type-reservation-card-2) | Reserve button bg |

## 6. Icons and Assets

| Asset | Source | Size | Position |
|---|---|---|---|
| Star | imgStar1 SVG | 16×16 | In rating row |
| Dot separator | imgEllipse16 SVG | 2×2 | Between rating and reviews |
| Calendar icon | imgBootstrapCalendarRange SVG | 24×24 | Right side of date area |
| Line (strikethrough) | imgLine16 SVG | 57×1 | Under $500 |
| Line (separator) | imgLine17 SVG | 325×1 | Above total row |
| Rectangle (image) | imgRectangle2 SVG | 325×56 | Gray bar |

## 7. Public API (Reservation-specific props)

| Prop | Type | Default | Description |
|---|---|---|---|
| nightlyPrice | string | — | Original nightly price (e.g., "$500") |
| discountedPrice | string | — | Discounted nightly price with gradient (e.g., "$440") |
| rating | number | — | Star rating (e.g., 4.99) |
| reviews | number | — | Review count (e.g., 337) |
| checkIn | string | — | Check-in date (e.g., "2/6/2023") |
| checkOut | string | — | Check-out date (e.g., "2/11/2023") |
| guests | number | — | Number of guests |
| priceBreakdown | array | — | Array of {label, value, isDiscount?} |
| totalLabel | string | "Total before taxes" | Total row label |
| totalValue | string | — | Total amount (e.g., "$2,400") |

## 8. Verification Plan

| Check | Expected | Method |
|---|---|---|
| Layout matches Figma | 373×532, all elements positioned correctly | Visual comparison |
| Gradient text | $440 shows gradient effect | Computed background-image |
| Reserve button | Gradient background, white text | Visual check |
| Price breakdown | All items listed with correct alignment | Visual check |
| Discount in green | -$300 shows in success color | Computed color |
| Token usage | All colors from semantic tokens | pnpm ds:guard |

## 9. User Review

- Pending approval
- Approved revision: —
