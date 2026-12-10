---
kind: component
component: ReviewScale
revision: 1
status: approved
source_kind: figma
source_url: https://www.figma.com/design/L3nQNa9QL81EzfSsiG00Q6/Final-Airbnb-UI-Kit--Community-?node-id=223-1533&m=dev
facts_complete: true
open_questions: 0
---

# ReviewScale Component Plan

## 1. Request and Rules

- Request: Implement the ReviewScale component from Figma
- Common rules: docs/ai-component-workflow.md v1.0
- Design spec: docs/ai-design-system-spec.md v1.1
- Figma file: L3nQNa9QL81EzfSsiG00Q6, node 223:1533, read 2026-12-09
- Token baseline: src/tokens/tokens.css (Airbnb palette)
- Scope: Build ONLY ReviewScale — do NOT modify Navigation, Card, Callout, or global theme files

## 2. Component Role and AI Interpretation

| Item | Confirmed Facts | AI Interpretation | User Decision |
|---|---|---|---|
| Component role | Rating scale showing category scores with progress bars | Display component (not interactive) | Confirmed |
| Clickable area | Not clickable | No click handlers | Confirmed |
| Keyboard/focus scope | Not focusable | No keyboard interaction | Confirmed |

## 3. Existing Component and Change Scope

- Existing ReviewScale component: None (new component in src/components/Review/)
- Reason for creation: Match Figma Airbnb design for review rating scale
- Files to create: ReviewScale.tsx, Review.css, ReviewScale.stories.tsx
- Impact: New component only — no existing files modified

## 4. Figma Design Structure (567×102px for full scale)

Each row contains:
- Label (174px wide, 14pt regular, #222222)
- Progress bar (104px wide, 4px height, rounded 4px)
  - Background: #D3D3D3
  - Fill: #222222 (proportional to score)
- Score text (12pt medium weight 510, #222222)

Categories: Cleanliness, Accuracy, Communication, Location, Check-in, Value
Default score: 4.8 out of 5 for all categories

## 5. Color and Token Mapping

| Element | Figma Value | Semantic Role | CSS Value | Match |
|---|---|---|---|---|
| Label text | #222222 | --color-text | var(--color-text) | ✓ |
| Bar background | #D3D3D3 | --color-neutral-04 | var(--color-neutral-04) | ✓ |
| Bar fill | #222222 | --color-text | var(--color-text) | ✓ |
| Score text | #222222 | --color-text | var(--color-text) | ✓ |

## 6. Public API

| Prop | Type | Default | Description |
|---|---|---|---|
| items | ReviewScaleItem[] | 6 default categories | Array of {label, score, maxScore?} |

## 7. Verification Plan

| Check | Expected | Method |
|---|---|---|
| ReviewScale renders | 6 rows with labels, bars, scores | Storybook story | Visual review |
| Bar fill proportional | 4.8/5 = 96% width | Computed style | Visual check |
| Token usage | Semantic only | pnpm ds:guard | Pass |
| Type safety | No TypeScript errors | pnpm typecheck | Pass |
| No other components changed | Navigation, Card, Callout unchanged | git diff | Pass |

## 8. User Review

- Pending approval
- Approved revision: —
