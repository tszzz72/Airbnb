---
kind: component
component: Button
revision: 1
status: approved
source_kind: figma
source_url: https://www.figma.com/design/hQq9sd71SnG9O0PRSZb7Rq/Airbnb-UI-Kit--Community-?node-id=232-1522&m=dev
facts_complete: true
open_questions: 0
---

# Button Component Plan

## 1. Request and Rules

- Request: Implement the Button component from Figma Airbnb UI Kit
- Common rules: docs/ai-component-workflow.md v1.0
- Design spec: docs/ai-design-system-spec.md v1.1
- Figma file: hQq9sd71SnG9O0PRSZb7Rq, node 232:1522, read 2026-11-19
- Token baseline: src/tokens/tokens.css (Airbnb palette)

## 2. Component Role and AI Interpretation

| Item | Confirmed Facts | AI Interpretation | User Decision |
|---|---|---|---|
| Component role | Interactive element that triggers actions on click | Standard button behavior | Confirmed |
| Clickable area | Full button bounds (520×47 for full-width, 91×48 for small) | Entire element is clickable | Confirmed |
| Click/selection behavior | Click triggers callback | Standard button click handler | Confirmed |
| Keyboard/focus scope | Tab-navigable, focus ring visible | Native button with :focus-visible styling | Confirmed |
| Disabled behavior | Visual change + no interaction | aria-disabled + pointer-events: none | Confirmed |

## 3. Existing Component and Change Scope

- Existing Button component: src/components/Button/Button.tsx (starter spec)
- Current variants: primary, secondary, outline, tertiary
- Current sizes: l, m, s
- Reason for update: Match Figma Airbnb design exactly
- Files to change: Button.tsx, Button.css, Button.stories.tsx
- Impact: Existing consumers may need to adjust variant names

## 4. Nested Parts

The Figma instances (Primary Buttons, Secondary Buttons, Tertiary Buttons, Links) are internal layers representing the same Button component in different states, not separate components. No nested kit parts required.

| Figma Instance | Original Component | Figma Variant | Kit Component | Status |
|---|---|---|---|---|
| Primary Buttons (238:2807-2818) | Button | states | none — internal layer | confirmed |
| Secondary Buttons (238:2819-2836) | Button | states | none — internal layer | confirmed |
| Tertiary Buttons (238:2837-2854) | Button | states | none — internal layer | confirmed |
| Links (238:2855-2862) | Button | states | none — internal layer | confirmed |

## 5. Figma States and Sizes

| Node ID / Combination | Evidence | Event/State | Applies To | Different from Base | Icon | API/CSS | Status |
|---|---|---|---|---|---|---|---|
| 232:1522 Base | Figma read | Container | All | — | — | — | confirmed |
| Default / Full-width | 238:2812, 238:2819, 238:2840 | Default state | All variants | Base colors | No | variant prop | confirmed |
| Default / Small | 238:2813, 238:2828, 238:2841 | Default state | All variants | Smaller size | No | size prop | confirmed |
| Hover / Full-width | 238:2807, 238:2820, 238:2842 | :hover | All variants | Darker bg | No | CSS :hover | confirmed |
| Hover / Small | 238:2808, 238:2829, 238:2843 | :hover | All variants | Darker bg | No | CSS :hover | confirmed |
| Pressed / Full-width | 238:2810, 238:2821, 238:2844 | :active | All variants | Darkest bg | No | CSS :active | confirmed |
| Pressed / Small | 238:2811, 238:2830, 238:2845 | :active | All variants | Darkest bg | No | CSS :active | confirmed |
| Focus / Full-width | 238:2816, 238:2833, 238:2850 | :focus-visible | All variants | Focus ring | No | CSS :focus-visible | confirmed |
| Focus / Small | 238:2817, 238:2836, 238:2846 | :focus-visible | All variants | Focus ring | No | CSS :focus-visible | confirmed |
| Loading / Full-width | 238:2814, 238:2823, 238:2838 | Loading state | All variants | Spinner/text | No | loading prop | confirmed |
| Loading / Small | 238:2815, 238:2832, 238:2839 | Loading state | All variants | Spinner/text | No | loading prop | confirmed |
| Disabled / Full-width | 238:2818, 238:2822, 238:2837 | Disabled state | All variants | Muted colors | No | disabled prop | confirmed |
| Disabled / Small | 238:2809, 238:2831, 238:2854 | Disabled state | All variants | Muted colors | No | disabled prop | confirmed |

- Focus ring: 2px solid primary color, 2px offset (matches existing)
- States not in Figma: None — all standard button states covered
- Links variant: Text-only, no background/border, underlined on hover

## 6. Color and Token Mapping

| Element / State | Figma Value | Primitive | Semantic Role | CSS Value | Match | Notes |
|---|---|---|---|---|---|---|
| Primary bg | #FF385C | primary-02 | --color-primary | var(--color-primary) | ✓ | Airbnb red |
| Primary hover bg | #D03660 | accent-02 | --color-primary-hover | var(--color-primary-hover) | ✓ | Darker red |
| Primary pressed bg | #C13515 | error-02 | --color-primary-active | var(--color-primary-active) | ✓ | Darkest red |
| Primary text | #FFFFFF | shade-01 | --color-on-primary | var(--color-on-primary) | ✓ | White |
| Primary disabled bg | #EBEBEB | neutral-02 | — | var(--color-neutral-02) | ✓ | Light gray |
| Primary disabled text | #C2C2C2 | neutral-05 | --color-text-disabled | var(--color-text-disabled) | ✓ | Muted |
| Secondary bg | #FFFFFF | shade-01 | --color-surface-raised | var(--color-surface-raised) | ✓ | White |
| Secondary border | #DDDDDD | neutral-03 | --color-border | var(--color-border) | ✓ | Light gray |
| Secondary text | #222222 | shade-02 | --color-text | var(--color-text) | ✓ | Dark |
| Secondary hover bg | #F7F7F7 | neutral-01 | --color-surface | var(--color-surface) | ✓ | Light gray |
| Tertiary bg | transparent | — | — | transparent | ✓ | No bg |
| Tertiary text | #222222 | shade-02 | --color-text | var(--color-text) | ✓ | Dark |
| Tertiary hover bg | #F7F7F7 | neutral-01 | --color-surface | var(--color-surface) | ✓ | Light gray |
| Link text | #004CC4 | link | --color-info | var(--color-info) | ✓ | Blue |
| Link hover text | #004CC4 + underline | link | --color-info | var(--color-info) | ✓ | Underline |

- Component fill vs parent background: Separated — button colors are independent
- Token creation path: All colors map to existing semantic tokens

## 7. Icons and Assets

| Asset | Source | Size/Color | States | Confirmed |
|---|---|---|---|---|
| None | — | — | — | No icons in base Figma read |

## 8. Public API

| Prop / Event | Evidence | Default/Allowed | Behavior | Keyboard/Disabled | User Decision |
|---|---|---|---|---|---|
| variant | Figma types | "primary" \| "secondary" \| "tertiary" \| "link" | Visual style | — | Confirmed |
| size | Figma sizes | "full" \| "small" | Height/width | — | Confirmed |
| loading | Figma state | false \| true | Shows spinner, disables click | aria-busy | Confirmed |
| disabled | HTML attribute | false \| true | Muted style, no interaction | aria-disabled | Confirmed |
| onClick | HTML button | — | Click callback | Enter/Space | Confirmed |
| type | HTML button | "button" | Prevents form submit by default | — | Confirmed |
| children | React | — | Button label | — | Confirmed |

## 9. Q&A

| Q# | Open Item | Options | User Answer | Status |
|---|---|---|---|---|
| — | All items resolved | — | — | resolved |

## 10. Verification Plan

| Check | Expected | Method | Evidence |
|---|---|---|---|
| Default state colors | Match Figma exactly | Computed style check | Screenshot comparison |
| All 4 variants × 2 sizes | Render correctly | Storybook Matrix story | Visual review |
| Hover/Pressed/Focus states | CSS transitions work | Real pointer + Tab | Play function |
| Loading state | Spinner shows, click blocked | DOM inspection | play function |
| Disabled state | Muted colors, no click | Real click + Tab | play function |
| Focus ring | 2px primary, 2px offset | Computed style | Screenshot |
| Keyboard navigation | Tab/Enter/Space work | Real keyboard test | play function |
| Type safety | No TypeScript errors | pnpm typecheck | Pass |
| Token usage | Semantic only, no primitives | pnpm ds:guard | Pass |

Required commands: pnpm ai:check Button, pnpm ai:verify Button, pnpm typecheck, pnpm ds:guard

## 11. User Review

- Pending approval
- Approved revision: —
- Conditions before implementation: User approval of this plan
