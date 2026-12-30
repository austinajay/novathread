---
name: "NovaThread — Editorial Intelligence"
description: "Warm Ivory, Deep Obsidian, and Warm Terracotta design system for NovaThread, an intelligent AI chat, multi-LLM, and web research workspace."
---

## Overview

NovaThread is an intelligent AI chat, multi-LLM, and web research workspace designed for researchers, engineers, and analysts who value clarity, provenance, and speed. Rather than the cold blue-indigo aesthetic of generic chatbots, NovaThread pairs a **Warm Ivory** reading canvas and **Crisp White** cards with a **Deep Obsidian** collapsible navigation rail, **Warm Terracotta** primary actions, and **Sage Emerald** indicators for live streaming and verified web citations.

The design style blends **Editorial Minimalism** with **Technical Precision**: generous reading margins, hairline stone dividers, crisp typographic hierarchy in **Plus Jakarta Sans**, and tabular **JetBrains Mono** metadata for model tags, token latency, code blocks, and timestamps.

## Colors

The palette anchors on four brand colors: Warm Ivory (`#FAF9F6`) for the primary workspace canvas, Crisp White (`#FFFFFF`) for elevated cards and composers, Deep Obsidian (`#18181B`) for the collapsible sidebar and primary ink, Warm Terracotta (`#EA580C`) for primary accents and send CTAs, and Sage Emerald (`#059669`) for live streaming and verified web search citations. Hairline stone borders (`#E7E5E4`) define structure without heavy shadows.

- **Brand Anchors:** `warm-ivory`, `crisp-white`, `deep-obsidian`, `warm-terracotta`, `sage-emerald`, and `stone-border` are preserved verbatim for brand surfaces, marks, and accents.
- **Accessible Interactive Roles:** `primary` (`#C2410C`) and `secondary` (`#006C4A`) provide WCAG AA >= 4.5:1 contrast with `#FFFFFF` text on filled buttons and badges, while `warm-terracotta` (`#EA580C`) and `sage-emerald` (`#059669`) serve as high-energy accents, borders, and active indicators.
- **Sidebar Surfaces:** `sidebar` (`#18181B`) pairs with `on-sidebar` (`#FAF9F6`) and `on-sidebar-muted` (`#A1A1AA`) for effortless legibility in the navigation rail.

```yaml
colors:
  warm-ivory: "#FAF9F6"
  crisp-white: "#FFFFFF"
  deep-obsidian: "#18181B"
  warm-terracotta: "#EA580C"
  sage-emerald: "#059669"
  stone-border: "#E7E5E4"
  primary: "#C2410C"
  on-primary: "#FFFFFF"
  primary-container: "#FFEDE7"
  on-primary-container: "#5A1C00"
  secondary: "#006C4A"
  on-secondary: "#FFFFFF"
  secondary-container: "#D1FAE5"
  on-secondary-container: "#002114"
  surface: "#FAF9F6"
  on-surface: "#18181B"
  on-surface-variant: "#57534E"
  surface-container-lowest: "#FFFFFF"
  surface-container-low: "#F5F4F0"
  surface-container: "#EFECE6"
  surface-container-high: "#E7E5E4"
  sidebar: "#18181B"
  on-sidebar: "#FAF9F6"
  on-sidebar-muted: "#A1A1AA"
  sidebar-surface: "#27272A"
  sidebar-border: "#2E2E32"
  outline: "#78716C"
  outline-variant: "#E7E5E4"
  error: "#BA1A1A"
  on-error: "#FFFFFF"
  error-container: "#FFDAD6"
  on-error-container: "#410002"
  warning: "#B45309"
  on-warning: "#FFFFFF"
  warning-container: "#FEF3C7"
  on-warning-container: "#451A03"
```

## Typography

NovaThread uses **Plus Jakarta Sans** across all headings, conversational prose, and interface controls, paired with **JetBrains Mono** for code blocks, model identifiers, latency/token telemetry, citation indices, and timestamps. All numeric metrics and timestamps use `tabular-nums` for vertical alignment.

```yaml
typography:
  display-lg:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 36px
    fontWeight: 700
    lineHeight: 44px
    letterSpacing: -0.5px
  display-lg-mobile:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 28px
    fontWeight: 700
    lineHeight: 36px
    letterSpacing: -0.25px
  headline-lg:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 24px
    fontWeight: 600
    lineHeight: 32px
    letterSpacing: -0.25px
  headline-md:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 20px
    fontWeight: 600
    lineHeight: 28px
    letterSpacing: -0.15px
  title-lg:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 18px
    fontWeight: 600
    lineHeight: 24px
  title-md:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 15px
    fontWeight: 600
    lineHeight: 22px
  body-lg:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 26px
  body-md:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 22px
  body-sm:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 13px
    fontWeight: 400
    lineHeight: 20px
  label-lg:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 14px
    fontWeight: 600
    lineHeight: 20px
  label-md:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 12px
    fontWeight: 600
    lineHeight: 16px
  label-sm:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 12px
    fontWeight: 600
    lineHeight: 14px
    letterSpacing: 0.2px
  mono-md:
    fontFamily: "JetBrains Mono"
    fontSize: 13px
    fontWeight: 500
    lineHeight: 20px
  mono-sm:
    fontFamily: "JetBrains Mono"
    fontSize: 12px
    fontWeight: 500
    lineHeight: 16px
```

## Layout & Spacing

Desktop screens target a **1440x1024** workspace split between a fixed **260px Deep Obsidian sidebar** (`#18181B`) and a **Fluid Warm Ivory main stage** (`#FAF9F6`). Conversational threads and the prompt studio center within a `768px` reading column (`max-w-3xl`) for comfortable 60–75 character line lengths, while Research Mode expands into a two-column split (synthesis on the left, Evidence & Web Sources drawer on the right). Spacing follows a strict **4px / 8px** grid.

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 16px
  gutter-lg: 24px
  gutter-xl: 32px
  section: 48px
  page-margin: 32px
```

## Elevation & Depth

NovaThread relies on **tonal surface layering** and **1px hairline stone borders (`#E7E5E4`)** rather than heavy drop shadows. The Warm Ivory canvas (`#FAF9F6`) sits at the base, while Crisp White (`#FFFFFF`) cards, floating prompt composers, and modals lift gently using a `1px` stone border paired with a subtle ambient shadow (`0 4px 20px -2px rgba(24, 24, 27, 0.05)`).

## Shapes

Corners are crisp and modern: `8px` (`DEFAULT`) for buttons, sidebar thread rows, and inputs; `12px` (`md`) for starter cards and source cards; `16px` (`lg`) for the floating prompt composer and modals; and `9999px` (`full`) for model selector pills, web search toggles, and citation chips.

```yaml
rounded:
  sm: 6px
  DEFAULT: 8px
  md: 12px
  lg: 16px
  xl: 20px
  full: 9999px
```

## Motion & Micro-interaction

Interactions feel crisp and immediate. Hover states, toggle switches, and button presses resolve in `120ms` (`ease-out`), while collapsible source panels and modals enter in `200ms` (`cubic-bezier(0.2, 0, 0, 1)`). Live streaming indicators use a subtle opacity pulse on the Sage Emerald badge only when actively streaming.

```yaml
motion:
  state-change:
    duration: 120ms
    delay: 0ms
    timingFunction: ease-out
  surface-enter:
    duration: 200ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
  surface-exit:
    duration: 150ms
    delay: 0ms
    timingFunction: cubic-bezier(0.3, 0, 1, 1)
```

## Voice & Content Strategy

NovaThread speaks in a **concise, technically literate, and calm** voice. Actions use clear verb-noun labels (`New Thread`, `Fork & Continue Thread`, `Copy Code`, `Search threads...`). Model names (`GPT-4o`, `Gemini 2.5 Pro`, `Claude 3.7 Sonnet`), latency metrics (`1.4s · 412 tok`), and citation indices (`[1]`, `[2]`) are rendered in `JetBrains Mono` to separate telemetry from human-readable prose.

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Chip** → `@components/chip.html` — `chip-action`, `chip-input`, `chip-with-icon`
- **Input Field** → `@components/input-field.html` — `input-field-text`, `input-field-icon`
- **Typography** → `@components/typography.html` — `typography-display`, `typography-body`, `typography-label`
