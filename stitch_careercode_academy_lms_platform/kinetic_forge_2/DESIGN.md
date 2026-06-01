---
name: Kinetic Forge
colors:
  surface: '#131314'
  surface-dim: '#131314'
  surface-bright: '#3a393a'
  surface-container-lowest: '#0e0e0f'
  surface-container-low: '#1c1b1c'
  surface-container: '#201f20'
  surface-container-high: '#2a2a2b'
  surface-container-highest: '#353436'
  on-surface: '#e5e2e3'
  on-surface-variant: '#b9cacb'
  inverse-surface: '#e5e2e3'
  inverse-on-surface: '#313031'
  outline: '#849495'
  outline-variant: '#3b494b'
  surface-tint: '#00dbe9'
  primary: '#dbfcff'
  on-primary: '#00363a'
  primary-container: '#00f0ff'
  on-primary-container: '#006970'
  inverse-primary: '#006970'
  secondary: '#d0bcff'
  on-secondary: '#3c0091'
  secondary-container: '#571bc1'
  on-secondary-container: '#c4abff'
  tertiary: '#f5ff76'
  on-tertiary: '#2f3300'
  tertiary-container: '#d6e403'
  on-tertiary-container: '#5d6400'
  error: '#ffb4ab'
  on-error: '#690005'
  error-container: '#93000a'
  on-error-container: '#ffdad6'
  primary-fixed: '#7df4ff'
  primary-fixed-dim: '#00dbe9'
  on-primary-fixed: '#002022'
  on-primary-fixed-variant: '#004f54'
  secondary-fixed: '#e9ddff'
  secondary-fixed-dim: '#d0bcff'
  on-secondary-fixed: '#23005c'
  on-secondary-fixed-variant: '#5516be'
  tertiary-fixed: '#dfed1a'
  tertiary-fixed-dim: '#c3d000'
  on-tertiary-fixed: '#1b1d00'
  on-tertiary-fixed-variant: '#454a00'
  background: '#131314'
  on-background: '#e5e2e3'
  surface-variant: '#353436'
  deep-charcoal: '#0A0A0B'
  surface-elevated: '#161618'
  border-glass: rgba(255, 255, 255, 0.08)
  neon-cyan: '#00F0FF'
  electric-purple: '#8B5CF6'
  data-yellow: '#E4F222'
typography:
  headline-xl:
    fontFamily: Geist
    fontSize: 48px
    fontWeight: '700'
    lineHeight: 56px
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Geist
    fontSize: 32px
    fontWeight: '600'
    lineHeight: 40px
    letterSpacing: -0.01em
  headline-lg-mobile:
    fontFamily: Geist
    fontSize: 24px
    fontWeight: '600'
    lineHeight: 32px
  body-md:
    fontFamily: Geist
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
  body-sm:
    fontFamily: Geist
    fontSize: 14px
    fontWeight: '400'
    lineHeight: 20px
  code-md:
    fontFamily: JetBrains Mono
    fontSize: 14px
    fontWeight: '400'
    lineHeight: 20px
  label-caps:
    fontFamily: Geist
    fontSize: 12px
    fontWeight: '600'
    lineHeight: 16px
    letterSpacing: 0.05em
rounded:
  sm: 0.125rem
  DEFAULT: 0.25rem
  md: 0.375rem
  lg: 0.5rem
  xl: 0.75rem
  full: 9999px
spacing:
  unit: 4px
  gutter: 24px
  margin-mobile: 16px
  margin-desktop: 40px
  max-width: 1280px
---

## Brand & Style

The brand identity is engineered for high-performance developers and technical leaders. It evokes a sense of "precision craft" and "focused intensity," mirroring the flow state of a professional engineer. The aesthetic is a sophisticated blend of **Minimalism** and **Glassmorphism**, heavily inspired by the "Linear" design movement.

The interface prioritizes utility and speed without sacrificing high-end visual polish. Expect high-contrast focus states, razor-sharp borders, and a deep sense of depth created through translucent layers and subtle luminescence. The overall emotional response should be one of professional reliability, cutting-edge technology, and elite exclusivity.

## Colors

The palette is anchored in a monochromatic dark range to minimize eye strain and maximize the impact of functional color. 

- **Primary (Neon Cyan):** Used strictly for primary actions, success states, and critical technical indicators.
- **Secondary (Electric Purple):** Used for accenting progression, "pro" features, and decorative glass blurs.
- **Neutral (Deep Charcoal):** The foundation. `#0A0A0B` serves as the canvas, with lighter variants for surface containers.
- **Glass Effects:** Border colors should never be solid; use varying opacities of white (`rgba(255, 255, 255, 0.08)`) to simulate light catching on the edge of a glass pane.

## Typography

The typography system relies on the technical precision of **Geist** for the majority of the interface, providing a clean, neo-grotesque feel that scales perfectly from tiny labels to massive headlines. 

For technical data, code snippets, and specific UI "metadata," **JetBrains Mono** is used to reinforce the developer-centric nature of the academy. Headlines should utilize tighter letter-spacing to maintain a "compact" and modern appearance, while labels use slightly increased tracking for legibility at small sizes.

## Layout & Spacing

The design system utilizes a **Fixed Grid** approach for content-heavy pages and a **Fluid Layout** for the workspace dashboard. 

- **Grid:** 12-column grid with a 24px gutter.
- **Background Pattern:** A subtle 32px or 64px square grid pattern should be applied to the base layer (`#0A0A0B`) using a low-opacity stroke (`rgba(255, 255, 255, 0.03)`).
- **Rhythm:** All spacing must be a multiple of 4px. Use generous whitespace between major sections to maintain a "premium" feel, while keeping component internals compact (8px-12px) for high-density information.

## Elevation & Depth

Hierarchy is established through **Backdrop Blurs** and **Tonal Layering** rather than traditional drop shadows.

1.  **Level 0 (Base):** Deep Charcoal `#0A0A0B` with a subtle grid.
2.  **Level 1 (Card/Surface):** Translucent background `rgba(22, 22, 24, 0.7)` with a 1px solid border of `rgba(255, 255, 255, 0.08)`. Apply a 20px - 40px backdrop-blur for a frosted effect.
3.  **Level 2 (Popovers/Modals):** Lighter surface `rgba(30, 30, 32, 0.8)` with a more prominent border.
4.  **Luminescence:** Use "Glow" effects (blurred circles of Neon Cyan or Electric Purple) positioned *behind* glass layers to simulate depth and branding.

## Shapes

The shape language is "Soft" yet disciplined. While the roundedness is present, it is subtle to maintain a professional, architectural feel. 

- **Default (0.25rem):** Standard buttons, input fields, and chips.
- **Large (0.5rem):** Cards, modals, and primary containers.
- **Extra Large (0.75rem):** Hero elements and main dashboard panels.

Avoid pill-shaped buttons; stick to the Soft (0.25rem) radius to differentiate from consumer-grade social apps and align with professional tools like IDEs.

## Components

- **Buttons:** 
    - *Primary:* Solid Neon Cyan with black text. No shadow, but a subtle "inner glow" border.
    - *Secondary:* Glass background with white text and a 1px border.
- **Input Fields:** Darker than the surface background. On focus, the 1px border transitions to Neon Cyan with a very subtle outer glow (0px 0px 8px).
- **Cards:** Must feature the frosted glass effect (`backdrop-filter: blur()`). Borders are mandatory to define edges in a dark environment.
- **Chips/Tags:** Monospace font (JetBrains Mono). Use a subtle background tint derived from the status (e.g., subtle purple tint for "Pro").
- **Code Blocks:** Deepest charcoal background, no borders, with a syntax highlighting theme that utilizes Cyan, Purple, and Yellow.
- **Progress Bars:** Thin (4px height). Background is a dark track; the fill is a gradient from Neon Cyan to Electric Purple.