---
name: Kinetic Forge
colors:
  surface: '#131315'
  surface-dim: '#131315'
  surface-bright: '#39393b'
  surface-container-lowest: '#0e0e10'
  surface-container-low: '#1c1b1d'
  surface-container: '#201f21'
  surface-container-high: '#2a2a2c'
  surface-container-highest: '#353437'
  on-surface: '#e5e1e4'
  on-surface-variant: '#b9cacb'
  inverse-surface: '#e5e1e4'
  inverse-on-surface: '#313032'
  outline: '#849495'
  outline-variant: '#3b494b'
  surface-tint: '#00dbe9'
  primary: '#dbfcff'
  on-primary: '#00363a'
  primary-container: '#00f0ff'
  on-primary-container: '#006970'
  inverse-primary: '#006970'
  secondary: '#d1bcff'
  on-secondary: '#3c0090'
  secondary-container: '#7000ff'
  on-secondary-container: '#ddcdff'
  tertiary: '#fff3f4'
  on-tertiary: '#66002c'
  tertiary-container: '#ffccd6'
  on-tertiary-container: '#bb0058'
  error: '#ffb4ab'
  on-error: '#690005'
  error-container: '#93000a'
  on-error-container: '#ffdad6'
  primary-fixed: '#7df4ff'
  primary-fixed-dim: '#00dbe9'
  on-primary-fixed: '#002022'
  on-primary-fixed-variant: '#004f54'
  secondary-fixed: '#e9ddff'
  secondary-fixed-dim: '#d1bcff'
  on-secondary-fixed: '#23005b'
  on-secondary-fixed-variant: '#5700c9'
  tertiary-fixed: '#ffd9e0'
  tertiary-fixed-dim: '#ffb1c3'
  on-tertiary-fixed: '#3f0019'
  on-tertiary-fixed-variant: '#8f0041'
  background: '#131315'
  on-background: '#e5e1e4'
  surface-variant: '#353437'
typography:
  display-lg:
    fontFamily: Geist
    fontSize: 48px
    fontWeight: '700'
    lineHeight: 56px
    letterSpacing: -0.04em
  headline-lg:
    fontFamily: Geist
    fontSize: 32px
    fontWeight: '600'
    lineHeight: 40px
    letterSpacing: -0.02em
  headline-lg-mobile:
    fontFamily: Geist
    fontSize: 24px
    fontWeight: '600'
    lineHeight: 32px
    letterSpacing: -0.02em
  headline-md:
    fontFamily: Geist
    fontSize: 24px
    fontWeight: '600'
    lineHeight: 32px
    letterSpacing: -0.01em
  body-lg:
    fontFamily: Geist
    fontSize: 18px
    fontWeight: '400'
    lineHeight: 28px
    letterSpacing: '0'
  body-md:
    fontFamily: Geist
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
    letterSpacing: '0'
  body-sm:
    fontFamily: Geist
    fontSize: 14px
    fontWeight: '400'
    lineHeight: 20px
    letterSpacing: 0.01em
  label-md:
    fontFamily: Geist
    fontSize: 12px
    fontWeight: '600'
    lineHeight: 16px
    letterSpacing: 0.05em
  code-md:
    fontFamily: jetbrainsMono
    fontSize: 14px
    fontWeight: '400'
    lineHeight: 22px
    letterSpacing: '0'
rounded:
  sm: 0.125rem
  DEFAULT: 0.25rem
  md: 0.375rem
  lg: 0.5rem
  xl: 0.75rem
  full: 9999px
spacing:
  unit: 4px
  xs: 4px
  sm: 8px
  md: 16px
  lg: 24px
  xl: 40px
  gutter: 20px
  margin-mobile: 16px
  margin-desktop: 64px
  max-width-content: 800px
---

## Brand & Style

The design system is engineered for a high-performance developer community, blending technical precision with a futuristic, high-energy aesthetic. It evokes a sense of "digital craftsmanship" through deep-space backgrounds and hyper-focused interfaces.

The design style is a hybrid of **Minimalist-Glassmorphism**. It prioritizes extreme clarity and utility (Minimalism) while using depth-inducing translucent layers and vibrant blurs (Glassmorphism) to define hierarchy in a dark, high-density information environment. Every interaction should feel tactile and instantaneous, reflecting the "Kinetic" nature of the brand.

## Colors

The palette is anchored by a deep obsidian neutral (`#0a0a0c`) to minimize eye strain during long-form technical discussions. 

- **Primary (Neon Cyan):** Used for actionable items, primary CTA borders, and high-priority status indicators. It represents the "flow" state.
- **Secondary (Digital Violet):** Reserved for community milestones, user accolades, and secondary interactions.
- **Tertiary (Electric Rose):** Used sparingly for urgent notifications or "hot" discussion threads.
- **Surface Strategy:** Backgrounds use a gradient scale of the neutral color, while overlays utilize varying opacities of white (1% to 8%) to create the glass effect over dark surfaces.

## Typography

This design system utilizes **Geist** for its systematic, developer-centric clarity. The typeface provides a balance of geometric precision and high legibility in dark environments.

For technical documentation and code snippets within threads, **JetBrains Mono** is utilized to maintain the technical rigor of the Forge environment. All labels use a slight tracking increase (0.05em) and uppercase transformation to distinguish metadata from content.

## Layout & Spacing

The layout follows a **Fluid-Fixed Hybrid** model. Navigation and sidebars are fluid, while the core forum feed and discussion threads are constrained to a `max-width-content` of 800px to optimize readability and reduce line-length fatigue.

A strict 4px grid (Kinetic Grid) governs all spacing. Threaded comments use a progressive 24px indentation on desktop, which collapses to a 12px "accent line" on mobile to preserve screen real estate.

## Elevation & Depth

Depth is achieved through **Tonal Stacking** and **Backdrop Filtering**:

1.  **Level 0 (Base):** Deep obsidian (`#0a0a0c`).
2.  **Level 1 (Card/Feed):** 4% white opacity over base with a 1px solid stroke (10% white).
3.  **Level 2 (Hover/Active):** 8% white opacity with a 20px blur backdrop-filter.
4.  **Level 3 (Modals/Popovers):** 12% white opacity, 40px backdrop blur, and a subtle Cyan shadow glow (`rgba(0, 240, 255, 0.1)`).

Shadows are never pitch black; they are "glow-based" or "negative-light" diffusions.

## Shapes

The shape language is **Soft-Industrial**. We use a baseline `0.25rem` (4px) radius for most elements (buttons, inputs, chips) to maintain a sharp, technical feel. Larger containers like forum cards use `0.5rem`. Circular shapes are reserved exclusively for user avatars to create a visual distinction between "Human" elements and "System" elements.

## Components

### Forum & Social Specifics
- **Discussion Threads:** Main posts use Level 1 elevation. Replies are nested with a vertical "Kinetic Line" (1px width, Cyan to transparent gradient) on the left margin.
- **User Badges:** Small, high-contrast pills. Pro users feature a Cyan outer glow; Contributors feature a Violet glow.
- **Tags (#help, #showcase):** Monospaced (JetBrains Mono) text inside a Level 1 container. On hover, the `#` symbol glows Cyan.
- **Activity Feeds:** Compact list items with "Dot" indicators for unread status. Dots pulse with a Cyan glow when a thread is "Trending."

### Core UI
- **Buttons:** Primary buttons are solid Cyan with black text. Secondary buttons are "Ghost" style: 1px Cyan border, transparent background, Cyan text.
- **Input Fields:** Darker than the background with a bottom-only 2px Cyan border that activates on focus.
- **Cards:** Use Level 1 elevation. Titles are `headline-md` and always Cyan on hover.