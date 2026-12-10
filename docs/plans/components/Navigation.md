---
kind: component
component: Navigation
revision: 1
status: approved
source_kind: figma
source_url: https://www.figma.com/design/L3nQNa9QL81EzfSsiG00Q6/Final-Airbnb-UI-Kit--Community-?node-id=235-2441&m=dev
facts_complete: true
open_questions: 0
---

# Navigation Component Plan

## 1. Request and Rules

- Request: Implement the Navigation component from Figma with 3 variants
- Common rules: docs/ai-component-workflow.md v1.0
- Design spec: docs/ai-design-system-spec.md v1.1
- Figma file: L3nQNa9QL81EzfSsiG00Q6, node 235:2441, read 2026-12-08
- Token baseline: src/tokens/tokens.css (Airbnb palette)

## 2. Component Role and AI Interpretation

| Item | Confirmed Facts | AI Interpretation | User Decision |
|---|---|---|---|
| Component role | Top navigation bar with logo, search, and user actions | Site header/navigation | Confirmed |
| Clickable area | Login button, search button, menu items | Interactive elements | Confirmed |
| Keyboard/focus scope | Tab-navigable | Native button/link behavior | Confirmed |

## 3. Existing Component and Change Scope

- Existing Navigation component: None (new component)
- Reason for creation: Match Figma Airbnb design
- Files to create: Navigation.tsx, Navigation.css, Navigation.stories.tsx, Navigation.figma.tsx
- Impact: New component, no existing consumers

## 4. Nested Parts

| Figma Instance | Original Component | Figma Variant | Kit Component | Status |
|---|---|---|---|---|
| Logo (8:227) | Airbnb Logo | — | Internal (img tag) | confirmed — use Figma PNG asset |

## 5. Figma States and Sizes

| Node ID / Combination | Evidence | Event/State | Applies To | Different from Base | Size | Status |
|---|---|---|---|---|---|---|
| 8:297 Main Navigation | Figma read | Base variant | All | 1438×80 | Full width nav | confirmed |
| 235:2440 Stays Navigation | Figma read | Variant | Stays | 355×48 | Compact search bar | confirmed |
| 234:4360 Expanded Stays Navigation | Figma read | Variant | Expanded | 743×63 | Expanded search bar | confirmed |

## 6. Color and Token Mapping

| Element / State | Figma Value | Primitive | Semantic Role | CSS Value | Match | Notes |
|---|---|---|---|---|---|---|
| Nav background | rgba(255,255,255,0.6) | — | — | rgba(255,255,255,0.6) | ✓ | Semi-transparent white with backdrop blur |
| Dropdown border | #EBEBEB | neutral-02 | — | var(--color-neutral-02) | ✓ | Light gray border |
| Primary text | #222222 | shade-02 | --color-text | var(--color-text) | ✓ | Dark text |
| Secondary text | #717171 | neutral-07 | --color-text-secondary | var(--color-text-secondary) | ✓ | Gray text (expanded) |
| Expanded border | #D3D3D3 | neutral-04 | — | var(--color-neutral-04) | ✓ | Medium gray border |

- New tokens needed: `--color-neutral-02` for borders (already exists)
- Background uses backdrop-filter: blur(25px) for frosted glass effect

## 7. Icons and Assets

| Asset | Source | Size/Color | States | Confirmed |
|---|---|---|---|---|
| Logo | imgLogo PNG | 102×32 | All variants | ✓ |
| Search icon | imgGroup2 SVG | 32×32 | All variants | ✓ |
| Globe icon | imgFrame17 SVG | 14×8 | All variants | ✓ |
| Menu icon | Multiple SVGs | Various | All variants | ✓ |
| Divider lines | imgLine1, imgLine2 SVGs | 24×1 | All variants | ✓ |

## 8. Public API

| Prop / Event | Evidence | Default/Allowed | Behavior | Keyboard/Disabled | User Decision |
|---|---|---|---|---|---|
| type | Figma variants | "main" \| "stays" \| "expanded" | Visual layout | — | Confirmed |
| logoSrc | Logo image | string | Logo image URL | — | Confirmed |
| onSearchClick | Search button | function | Open search | Enter/Space | Confirmed |
| onLoginClick | Login button | function | Open login | Enter/Space | Confirmed |
| onMenuClick | Menu button | function | Open menu | Enter/Space | Confirmed |

## 9. Q&A

| Q# | Open Item | Options | User Answer | Status |
|---|---|---|---|---|
| 1 | Logo source | Figma asset / Custom | Figma logo asset | resolved |

## 10. Verification Plan

| Check | Expected | Method | Evidence |
|---|---|---|---|
| Main Navigation renders | 1438×80, logo + dropdown + login | Storybook story | Visual review |
| Stays Navigation renders | 355×48, compact search bar | Storybook story | Visual review |
| Expanded Stays Navigation renders | 743×63, expanded search | Storybook story | Visual review |
| Backdrop blur effect | Frosted glass background | Computed style | Visual check |
| Token usage | Semantic only | pnpm ds:guard | Pass |
| Type safety | No TypeScript errors | pnpm typecheck | Pass |

Required commands: pnpm ai:check Navigation, pnpm ai:verify Navigation, pnpm typecheck, pnpm ds:guard

## 11. User Review

- Pending approval
- Approved revision: —
- Conditions before implementation: User approval of this plan
