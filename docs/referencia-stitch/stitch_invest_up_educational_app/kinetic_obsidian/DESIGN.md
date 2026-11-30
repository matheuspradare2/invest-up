---
name: Kinetic Obsidian
colors:
  surface: '#0f131c'
  surface-dim: '#0f131c'
  surface-bright: '#353942'
  surface-container-lowest: '#0a0e16'
  surface-container-low: '#181c24'
  surface-container: '#1c2028'
  surface-container-high: '#262a33'
  surface-container-highest: '#31353e'
  on-surface: '#dfe2ee'
  on-surface-variant: '#b9cbbd'
  inverse-surface: '#dfe2ee'
  inverse-on-surface: '#2c3039'
  outline: '#849588'
  outline-variant: '#3b4a3f'
  surface-tint: '#00e38f'
  primary: '#cdffdc'
  on-primary: '#003920'
  primary-container: '#00f59b'
  on-primary-container: '#006b41'
  inverse-primary: '#006d42'
  secondary: '#d0bcff'
  on-secondary: '#3c0091'
  secondary-container: '#571bc1'
  on-secondary-container: '#c4abff'
  tertiary: '#dff7ff'
  on-tertiary: '#003640'
  tertiary-container: '#7fe5ff'
  on-tertiary-container: '#006678'
  error: '#ffb4ab'
  on-error: '#690005'
  error-container: '#93000a'
  on-error-container: '#ffdad6'
  primary-fixed: '#53ffab'
  primary-fixed-dim: '#00e38f'
  on-primary-fixed: '#002111'
  on-primary-fixed-variant: '#005231'
  secondary-fixed: '#e9ddff'
  secondary-fixed-dim: '#d0bcff'
  on-secondary-fixed: '#23005c'
  on-secondary-fixed-variant: '#5516be'
  tertiary-fixed: '#acedff'
  tertiary-fixed-dim: '#4cd7f6'
  on-tertiary-fixed: '#001f26'
  on-tertiary-fixed-variant: '#004e5c'
  background: '#0f131c'
  on-background: '#dfe2ee'
  surface-variant: '#31353e'
typography:
  display-hero:
    fontFamily: Plus Jakarta Sans
    fontSize: 48px
    fontWeight: '800'
    lineHeight: 56px
    letterSpacing: -0.03em
  display-hero-mobile:
    fontFamily: Plus Jakarta Sans
    fontSize: 36px
    fontWeight: '800'
    lineHeight: 44px
    letterSpacing: -0.025em
  headline-lg:
    fontFamily: Plus Jakarta Sans
    fontSize: 32px
    fontWeight: '700'
    lineHeight: 40px
    letterSpacing: -0.02em
  headline-lg-mobile:
    fontFamily: Plus Jakarta Sans
    fontSize: 26px
    fontWeight: '700'
    lineHeight: 34px
    letterSpacing: -0.015em
  headline-md:
    fontFamily: Plus Jakarta Sans
    fontSize: 22px
    fontWeight: '700'
    lineHeight: 28px
    letterSpacing: -0.01em
  title-lg:
    fontFamily: Plus Jakarta Sans
    fontSize: 18px
    fontWeight: '600'
    lineHeight: 24px
    letterSpacing: 0em
  body-lg:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
    letterSpacing: -0.005em
  body-md:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '400'
    lineHeight: 20px
    letterSpacing: 0em
  body-sm:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: '400'
    lineHeight: 16px
    letterSpacing: 0.01em
  label-lg:
    fontFamily: Plus Jakarta Sans
    fontSize: 14px
    fontWeight: '700'
    lineHeight: 18px
    letterSpacing: 0.02em
  label-md:
    fontFamily: Plus Jakarta Sans
    fontSize: 12px
    fontWeight: '700'
    lineHeight: 16px
    letterSpacing: 0.03em
  label-caps:
    fontFamily: Plus Jakarta Sans
    fontSize: 11px
    fontWeight: '800'
    lineHeight: 14px
    letterSpacing: 0.08em
rounded:
  sm: 0.5rem
  DEFAULT: 1rem
  md: 1.5rem
  lg: 2rem
  xl: 3rem
  full: 9999px
spacing:
  gutter: 1rem
  gutter-desktop: 1.5rem
  margin: 1rem
  margin-tablet: 1.5rem
  margin-desktop: 2.5rem
  space-xs: 0.25rem
  space-sm: 0.5rem
  space-md: 1rem
  space-lg: 1.5rem
  space-xl: 2.5rem
---

## Brand & Style

This design system drives an energetic, high-conviction financial playground tailored for the next generation of wealth builders. It synthesizes the addictive loop mechanics of modern gamified learning with the ultra-refined, trustworthy execution of next-generation neo-banking interfaces.

### Core Philosophy
- **Dynamic Feedback:** Financial education is demystified through visceral visual milestones, tactile interactions, and clear progress rewards.
- **Precision Dark-Mode Fidelity:** High-depth, midnight canvas architecture prevents eye fatigue, elevates contrast, and transforms abstract numbers into physical, vibrant assets.
- **Accessible Sophistication:** The interface avoids both institutional financial dryness and juvenile aesthetics, striking an authoritative yet exhilarating tone.

### Visual Aesthetic
A hybrid of **Tonal Glassmorphism** and **High-Contrast Neon Precision**. The visual field relies on obsidian-layered foundations, vivid bioluminescent edge illumination, soft back-projected glows, and ultra-sculpted contours that make financial interfaces feel interactive, rewarding, and premium.

## Colors

The palette balances dark canvas foundations against radiant accents that command focus and trigger dopamine-driven task completion.

### Palette Architecture
- **Primary (`#00F59B`):** Bioluminescent growth green. Reserved for portfolio increases, affirmative milestones, primary completion CTA states, and positive learning velocity.
- **Secondary (`#8B5CF6`):** Electric amethyst. Governs streaks, experience tiers (XP), level progressions, and loyalty unlocks.
- **Tertiary (`#06B6D4`):** Hyper-cyan. Used for interactive data metrics, charts, module exploration, and real-time simulations.
- **System Accents:**
  - **Alert Coral (`#FF4757`):** Downward market vectors, streak hazard warnings, and validation failures.
  - **Amber Spark (`#F59E0B`):** Quest multipliers, daily crates, and dynamic achievement medals.

### Canvas & Surface Hierarchy
- **Base Obsidian (`#0B0F17`):** The global viewport backdrop.
- **Surface Elevation 1 (`#131A2A`):** Standard container cards, module trays, and navigation sheets.
- **Surface Elevation 2 (`#1E293B`):** Interactive inputs, nested badges, and elevated modal panels.
- **Surface Stroke Overlay (`rgba(255, 255, 255, 0.08)`): Crisp structural dividers and non-active card borders.

### Luminance Discipline
Neon accents must never occupy large surface fills simultaneously. Keep primary/secondary fills localized to distinct actions, chips, icons, and progress meters. Glow values must be strictly controlled through semi-transparent drop shadows (alpha between 0.18 and 0.32) to prevent visual noise.

## Typography

The type scale integrates two complementary typefaces: **Plus Jakarta Sans** delivers punchy, welcoming, high-impact personality for display headers, numeric data, and actionable triggers; **Inter** provides neutral, effortless legibility across granular educational content, financial breakdowns, and terms.

### Structural Rules
- **Monospace Alignment on Currency & Counters:** All portfolio balances, stock pricing feeds, and XP tickers must leverage tabular figure variants (`font-feature-settings: 'tnum' on, 'zero' on`) to avoid visual shifting during counter animations.
- **Hierarchy Tiers:**
  - Headlines leverage heavy weights (`700` and `800`) with tight negative tracking to maintain punchiness.
  - Body text uses `Inter` regular (`400`) and medium (`500`) with neutral letter spacing to maintain clarity on pitch-black viewports.
  - Data pill metrics, badges, and progress tags deploy `label-caps` styled in full uppercase to emphasize tier and state distinctions.

## Layout & Spacing

Layouts follow an adaptable 8pt structural rhythm optimized for dynamic vertical feeds, mobile thumb zones, and tablet/desktop multi-column operational hubs.

### Grid Foundations
- **Mobile (< 640px):** 4-column fluid layout with `1rem` outer margins and `1rem` inter-column gutters. Primary touch interactions are pinned within the bottom thumb arc.
- **Tablet (640px - 1023px):** 8-column layout with `1.5rem` outer margins. Lessons and financial stats reflow into side-by-side modular panes.
- **Desktop (≥ 1024px):** 12-column layout with a fixed max-width container of `1280px` centered on the viewport. Outer margin scales to `2.5rem` with `1.5rem` gutters. Left rail hosts navigation and daily quest streaks; center rail hosts educational progression paths; right rail surfaces real-time paper-trading simulators and market feeds.

### Spatial Spacing Rhythm
- **Micro-Gaps (`space-xs` to `space-sm`):** Reserved for icon-to-label alignments, inline badge offsets, and segmented progress bar segments.
- **Standard Separation (`space-md`):** Interior container padding for small action units, list cell separation, and input groupings.
- **Macro Distribution (`space-lg` to `space-xl`):** Card boundary padding, major section delineation, and lesson milestone stops along the gamified track.

## Elevation & Depth

Visual hierarchy does not use murky drop shadows; it relies on **Tonal Stratification**, **Frosted Backdrops**, and **Neon-Infused Luminescence**.

### Surface Hierarchy
1. **Canvas (Ground 0):** Pure `#0B0F17`. Non-interactive baseline.
2. **Sub-Surface Containers (Tier 1):** `#131A2A` bordered with `1px solid rgba(255, 255, 255, 0.06)`. Houses background lists and structural card backdrops.
3. **Elevated Floating Cards (Tier 2):** `#1E293B` bordered with `1px solid rgba(255, 255, 255, 0.12)`. Casts a subtle deep-slate shadow: `0 12px 32px -4px rgba(0, 0, 0, 0.6)`.
4. **Interactive Overlays & Floating Bars (Tier 3):** Glassmorphic fill `rgba(19, 26, 42, 0.75)` with `backdrop-filter: blur(16px)` and an upper edge stroke highlight: `inset 0 1px 0 rgba(255, 255, 255, 0.2)`.

### Dynamic Accent Glows
- **Growth Focus:** When an element represents milestone success or active trade completion, apply a luminous underlay: `0 0 24px -2px rgba(0, 245, 155, 0.28)`.
- **Streak & XP Focus:** For milestone levels and streak shields, apply an amethyst aura: `0 0 24px -2px rgba(139, 92, 246, 0.32)`.

## Shapes

The geometric structure relies heavily on deep, ergonomic curvature, creating an approachable, tactile environment that offsets the intimidating complexity of investment theory.

### Geometric Application
- **Base Components & Standard Cards:** `rounded-lg` (2rem / 32px) for primary learning modules, challenge cards, and sheet popups.
- **Micro Units, Chips & Buttons:** Pure pill contours (`rounded-full` / 9999px) for XP trackers, action pills, category chips, and floating status badges.
- **Inputs & In-Card Sub-Panels:** Scaled at `rounded-md` (1rem / 16px) to maintain nested proportional alignment inside 32px card shells.
- **Edge Highlighting:** All curved boundaries feature a hairline interior edge highlight (`1px`) to give curves a machined, glass-like edge quality under ambient light.

## Components

### Buttons
- **Primary Action (Growth CTA):** Pill-shaped, high-gloss background in `#00F59B` with high-contrast `#0B0F17` bold typography. Hover/Active triggers scale `transform: scale(0.98)` paired with an ambient drop-glow (`0 0 20px rgba(0, 245, 155, 0.4)`).
- **Secondary (XP / Gamified Event):** `#8B5CF6` background with crisp white text. Active states display a subtle chromatic shift toward violet-cyan.
- **Tertiary / Ghost:** Pill outline with `1.5px` border in `rgba(255, 255, 255, 0.15)`, transparent fill, and white typography. On hover, background transitions to `rgba(255, 255, 255, 0.05)`.
- **Dimensions:** Touch targets maintain a minimum vertical height of `52px` on mobile with `24px` horizontal padding.

### Chips & XP Pills
- **XP Pill:** Compact pill container configured with `rgba(139, 92, 246, 0.15)` fill and `1px solid rgba(139, 92, 246, 0.4)`. Displays a glowing lightning or fire vector paired with numeric tracking in `label-md`.
- **Streak Counter:** Deep slate background `#1E293B` housing dynamic colored flames (Cyan for warm, Coral for hot, Emerald for god-tier), accented with subtle rim lighting.

### Cards & Lesson Nodes
- **Lesson Track Nodes:** Circular or squircle nodes (`64px` to `72px`) arranged in a progression path. Unlocked states radiate using primary green rings; locked nodes sit at 40% opacity in `#1E293B` with muted slate padlocks.
- **Card Containers:** `32px` corner radius with `#131A2A` background and an ultra-subtle gradient overlay running from `rgba(255, 255, 255, 0.03)` at the top down to `transparent`.

### Gamified Progress Rings
- SVG-driven multi-track circular gauges.
- Track backdrop set to `#1E293B`. Active progress track uses a high-contrast gradient from `#00F59B` to `#06B6D4` with round line-caps and an SVG drop-shadow filter injecting a continuous localized glow.

### Form Inputs & Selectors
- **Input Fields:** Minimum `56px` height. Built on `#131A2A` fill with a `1.5px` perimeter stroke (`#1E293B`). Upon focus, transition the stroke to `#00F59B` with an ambient glow (`0 0 0 3px rgba(0, 245, 155, 0.15)`). Text renders crisp in `#F8FAFC`.
- **Checkboxes & Radios:** `24px` rounded geometric boxes (`8px` radius for checks, full circle for radios). Unselected state holds an empty dark cavity framed by slate borders; selected state snaps to `#00F59B` with bold `#0B0F17` check icons.

### Lists
- Separated card-style rows ("Floating Cells") rather than hairline-divided stacked lists. Each cell uses a `16px` border radius, `#131A2A` background, `16px` horizontal padding, and an active spring-scale feedback on touch (`scale: 0.99`).