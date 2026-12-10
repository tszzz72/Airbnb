---
kind: component
component: Callout
revision: 1
status: approved
source_kind: figma
source_url: https://www.figma.com/design/L3nQNa9QL81EzfSsiG00Q6/Final-Airbnb-UI-Kit--Community-?node-id=235-2639&m=dev
facts_complete: true
open_questions: 0
---

# Callout Component Plan

## 1. Request and Rules

- Request: Implement the Callout component from Figma (Cancelation variant)
- Common rules: docs/ai-component-workflow.md v1.0
- Design spec: docs/ai-design-system-spec.md v1.1
- Figma file: L3nQNa9QL81EzfSsiG00Q6, node 235:2639, read 2026-12-08
- Token baseline: src/tokens/tokens.css (Airbnb palette)

## 2. Component Role and AI Interpretation

| Item | Confirmed Facts | AI Interpretation | User Decision |
|---|---|---|---|
| Component role | Notification callout that displays reservation status | Informational banner with image and details | Confirmed |
| Clickable area | Not clickable | No click handler | Confirmed |
| Keyboard/focus scope | Not focusable | No keyboard interaction | Confirmed |

## 3. Existing Component and Change Scope

- Existing Callout component: None (new component)
- Reason for creation: Match Figma Airbnb design for cancelation callout
- Files to create: Callout.tsx, Callout.css, Callout.stories.tsx, Callout.figma.tsx
- Impact: New component, no existing consumers

## 4. Nested Parts

No nested kit parts. All elements are drawn inside this component.

| Figma Instance | Original Component | Figma Variant | Kit Component | Status |
|---|---|---|---|---|
| — | — | — | none — all drawn inside | confirmed |

## 5. Figma States and Sizes

| Node ID / Combination | Evidence | Event/State | Applies To | Different from Base | Icon | API/CSS | Status |
|---|---|---|---|---|---|---|---|
| 235:2639 Cancelation | Figma read | Base variant | All | 1280×165 | — | variant="cancelation" | confirmed |

- Size: 1280×165px (full width, fixed height)
- Border radius: 12px
- Border: 1px solid #DDDDDD
- Padding: 24px

## 6. Color and Token Mapping

| Element / State | Figma Value | Primitive | Semantic Role | CSS Value | Match | Notes |
|---|---|---|---|---|---|---|
| Card background | #FFFFFF | shade-01 | --color-surface-raised | var(--color-surface-raised) | ✓ | White background |
| Card border | #DDDDDD | neutral-03 | --color-border | var(--color-border) | ✓ | Light gray border |
| Title text | #222222 | shade-02 | --color-text | var(--color-text) | ✓ | Dark text |
| Status text (CANCELED) | #C13515 | error-02 | --color-danger | var(--color-danger) | ✓ | Red/danger color |
| Stay name text | #222222 | shade-02 | --color-text | var(--color-text) | ✓ | Dark text |
| Reservation code text | #222222 | shade-02 | --color-text | var(--color-text) | ✓ | Dark text (12pt) |
| Image placeholder | #DDDDDD | neutral-03 | --color-border | var(--color-border) | ✓ | Gray placeholder |

- All colors map to existing semantic tokens

## 7. Icons and Assets

| Asset | Source | Size/Color | States | Confirmed |
|---|---|---|---|---|
| None | — | — | — | No icons in this variant |

## 8. Public API

| Prop / Event | Evidence | Default/Allowed | Behavior | Keyboard/Disabled | User Decision |
|---|---|---|---|---|---|
| variant | Figma property | "cancelation" | Visual style | — | Confirmed |
| title | Figma text | string | "Your reservation" | — | Confirmed |
| status | Figma text | string | "CANCELED" | — | Confirmed |
| stayName | Figma text | string | "tiny house, tiny farm" | — | Confirmed |
| reservationCode | Figma text | string | "XMPQKAPZ6D" | — | Confirmed |
| image | Figma image area | ReactNode \| string | Image content or URL | — | Confirmed |
| children | React | ReactNode | Custom content slot | — | Confirmed |

## 9. Q&A

| Q# | Open Item | Options | User Answer | Status |
|---|---|---|---|---|
| 1 | Should Callout be a standalone component or part of Card? | Standalone / Card variant | Standalone component | resolved |

## 10. Verification Plan

| Check | Expected | Method | Evidence |
|---|---|---|---|
| Cancelation variant renders | 1280×165px, correct layout | Storybook story | Visual review |
| Title displays | "Your reservation" (18pt semibold) | DOM inspection | Visual check |
| Status displays | "CANCELED" in red (#C13515) | Computed color | Visual check |
| Stay name displays | "tiny house, tiny farm" (16pt semibold) | DOM inspection | Visual check |
| Reservation code displays | "Reservation code: XMPQKAPZ6D" (12pt) | DOM inspection | Visual check |
| Image placeholder | Gray #DDDDDD, 108×72px, 12px radius | Computed style | Screenshot |
| Token usage | Semantic only | pnpm ds:guard | Pass |
| Type safety | No TypeScript errors | pnpm typecheck | Pass |

Required commands: pnpm ai:check Callout, pnpm ai:verify Callout, pnpm typecheck, pnpm ds:guard

## 11. User Review

- Pending approval
- Approved revision: —
- Conditions before implementation: User approval of this plan
