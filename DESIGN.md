---
name: Alex Meyer-Gleaves Blog
description: A neon-industrial technical blog balancing expressive cyberpunk styling with disciplined long-form readability.
colors:
  signal-amber: "#d99c43"
  signal-amber-bright: "#ecc478"
  signal-teal: "#46c4be"
  signal-teal-bright: "#66d6d0"
  ink-amber-light: "#865513"
  ink-teal-dark: "#88d6d2"
  page-bg-light: "#f2f5f6"
  page-bg-dark: "#0a1216"
  panel-light: "#f6f8f9"
  panel-glass-light: "#ffffff"
  panel-mist-light: "#ebf0f2"
  panel-dark: "#0d171d"
  chip-bg-light: "#f5ede0"
  chip-hover-light: "#efe0c7"
  border-light: "#849da5"
  border-dark: "#253d47"
  border-card-dark: "#2a4550"
  shadow-void: "#03070a"
  text-primary-light: "#162d35"
  text-primary-dark: "#cad9de"
  text-body-light: "#2d4852"
  text-body-dark: "#a8bfc6"
  text-secondary-light: "#4a6671"
  text-secondary-dark: "#829ca5"
  code-bg-light: "#e0e8eb"
  code-bg-dark: "#14252d"
typography:
  display:
    fontFamily: "Nunito, sans-serif"
    fontSize: "2.5rem"
    fontWeight: 800
    lineHeight: 1.2
  body:
    fontFamily: "Cabin, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: "Nunito, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 700
    lineHeight: 1.3
  eyebrow:
    fontFamily: "Cabin, sans-serif"
    fontSize: "0.72rem"
    fontWeight: 400
    lineHeight: 1.4
    letterSpacing: "0.2em"
  code:
    fontFamily: "Inconsolata, monospace"
    fontSize: "0.875rem"
    fontWeight: 400
    lineHeight: 1.5
rounded:
  sm: "0.375rem"
  md: "0.5rem"
  lg: "0.75rem"
  xl: "1rem"
  pill: "9999px"
spacing:
  xs: "0.25rem"
  sm: "0.5rem"
  md: "0.75rem"
  lg: "1rem"
  xl: "1.5rem"
  xxl: "2rem"
components:
  control-base:
    backgroundColor: "#ebf0f2"
    textColor: "#162d35"
    rounded: "{rounded.sm}"
    padding: "0.5rem"
  control-base-dark:
    backgroundColor: "#132229"
    textColor: "#bcd0d6"
    rounded: "{rounded.sm}"
    padding: "0.5rem"
  signal-chip:
    backgroundColor: "#f5ede0"
    textColor: "#865513"
    rounded: "{rounded.pill}"
    padding: "0.25rem 0.75rem"
  signal-chip-dark:
    backgroundColor: "#132c33"
    textColor: "#88d6d2"
    rounded: "{rounded.pill}"
    padding: "0.25rem 0.75rem"
  nav-link:
    textColor: "#2d4852"
    typography: "{typography.label}"
  nav-link-dark:
    textColor: "#a8bfc6"
    typography: "{typography.label}"
---

# Design System: Alex Meyer-Gleaves Blog

## 1. Overview

**Creative North Star: "The Neon Field Manual"**

This system now reads as neon-industrial rather than minimal cyber: dual accent signals (amber + teal), layered atmospheric backgrounds, and scanner-like interaction effects shape the visual voice. The site keeps its editorial utility, but the styling has become more cinematic and tactile.

The interface still prioritizes technical readability through strong foreground/background contrast, stable type scale, and restrained body copy rhythm. Motion is intentional and state-driven (scanner sweeps, pulse halos, hover lifts), with a reduced-motion fallback that collapses animation to near-instant transitions.

This system explicitly rejects generic SaaS dashboard aesthetics, corporate consulting templates, and any redesign direction that erases the existing cyberpunk identity and visual energy.

**Key Characteristics:**
- Dual-accent signal language (amber and teal) used as semantic emphasis rails.
- Atmosphere layers (radial glows + subtle grid field) framing content without reducing legibility.
- Scanner and pulse interaction motifs on controls and navigation.
- Rounded utility controls with stronger panel geometry (`rounded-2xl`) for cards/surfaces.
- Code and table theming integrated into the same cybernetic palette.

## 2. Colors

The palette is a committed cyberpunk duo: burnished golden-amber warmth and atmospheric steel-cyan coolness balanced over deep obsidian-slate neutrals.

### Primary
- **Signal Amber** (#d99c43, hover glint #ecc478, accessible light ink #865513): Warm golden emphasis for active highlights, icon accents, chips, and interaction glow.
- **Signal Teal** (#46c4be, hover glint #66d6d0, accessible dark ink #88d6d2): Cool steel-cyan emphasis for dark-mode focus, hover treatments, chips, and motion glints.

### Neutral
- **Mist Field** (#f2f5f6): Light-mode base canvas.
- **Deep Bay** (#0a1216): Dark-mode base canvas.
- **Panel Glass** (#f6f8f9 / #0d171d, with #ffffff translucency and #ebf0f2 / #f5ede0 / #efe0c7 light-mode control & chip surfaces): Surface containers, nav bars, and footer blocks.
- **Structural Rail** (#849da5 / #253d47, with #2a4550 dark card edges and #03070a shadow base): Border and edge framing in light/dark.
- **Ink Main** (#162d35 / #cad9de): Primary headings and lead copy.
- **Ink Body** (#2d4852 / #a8bfc6): Navigation links, table cells, and body copy.
- **Ink Support** (#4a6671 / #829ca5): Secondary metadata and support text.
- **Code Surfaces** (#e0e8eb / #14252d): Inline code chip backgrounds.

### Named Rules (optional, powerful)
**The Dual-Signal Rule.** Amber and teal must appear as paired signals, never as competing decorative floods.

**The Read-First Rule.** Body text remains high-contrast against neutral fields; atmosphere layers never degrade readability.

## 3. Typography

**Display Font:** Nunito (with sans-serif fallback)  
**Body Font:** Cabin (with sans-serif fallback)  
**Label/Mono Font:** Inconsolata (with monospace fallback for code)

**Character:** Technical but expressive: strong, friendly heading weight with practical body/coding typography for deep reading.

### Hierarchy
- **Display** (800, 2.5rem, 1.2): Hero identity and major section headings.
- **Headline** (700, 1.5rem, 1.3): Post list titles and high-priority sectional headings.
- **Title** (600, 1.25rem, 1.35): Subsection titles and medium-prominence callouts.
- **Body** (400, 1rem, 1.6): Paragraph content and primary reading text (target line length: 65-75ch where possible).
- **Label** (700, 0.875rem, 1.3): Navigation links, metadata labels, and compact controls.
- **Eyebrow** (400, 0.72rem, 1.4, tracking 0.2em): Uppercase topic markers on the home hero card.

### Named Rules (optional)
**The Dual-Voice Rule.** Headings carry identity; body copy carries trust. Do not swap these duties.

## 4. Elevation

Depth is hybrid: tonal layering plus controlled glow/shadow stacks. Surfaces use translucent backgrounds and soft blur, while controls gain depth only during interaction through micro-lift and pulse effects.

### Shadow Vocabulary (if applicable)
- **Ambient Surface** (`0 20px 45px rgba(8,18,24,0.08)`): Light-mode panel depth for cards and container surfaces.
- **Night Surface** (`0 26px 50px rgba(4,8,12,0.48)`): Dark-mode panel depth to separate content layers.
- **Interaction Halo** (`0 0 12px rgba(217,156,67,0.22)` / `0 0 14px rgba(70,196,190,0.24)`): Scanner/pulse feedback for interactive controls.

### Named Rules (optional)
**The Controlled-Glow Rule.** Glow is reserved for interaction and framing moments; persistent ambient haze must stay subtle.

## 5. Components

### Buttons
- **Shape:** Utility controls use compact rounded corners (6px / 0.375rem); signature CTA outlines use larger radii.
- **Primary:** `bg-interactive` buttons use layered neutral fills with high-contrast text and border rails.
- **Hover / Focus:** `cyber-scanner` sweep + micro-lift + ring focus treatment in accent color.
- **Secondary / Ghost / Tertiary (if applicable):** `neon-outline-btn` and nav links operate as ghost/signal controls with accent border or underline feedback.

### Chips (if used)
- **Style:** Tag and signal chips are rounded-full with amber/teal semantic tinting and high local contrast.
- **State:** Hover introduces subtle lift and background intensification; keyboard focus uses accent-colored rings.

### Cards / Containers
- **Corner Style:** Panels and cards use generous geometry (`rounded-2xl`) for container-level grouping.
- **Background:** Translucent light/dark panels (`surface-panel`, `cyber-card`) preserve context behind content.
- **Shadow Strategy:** Soft ambient shadows at rest with stronger hover shadows for card affordance.
- **Border:** Color-tinted neutral rails reinforce structure without hard edges.
- **Internal Padding:** Core panel spacing follows 20px-24px (`p-5`, `p-6`) with compact controls on 8px-12px.

### Inputs / Fields
- **Style:** Field-like controls inherit `bg-interactive` surface language.
- **Focus:** Always visible focus rings in amber/teal variants by theme.
- **Error / Disabled:** Disabled controls maintain legibility with lowered opacity; semantic states should layer over, not replace, the core interaction vocabulary.

### Navigation
- **Style, typography, default/hover/active states, mobile treatment.** Navigation combines icon-led labels, scanner underlines, and a translucent/glow nav rail; mobile menu retains the same visual language with bordered panel treatment.

## 6. Do's and Don'ts

### Do:
- **Do** preserve the existing cyberpunk identity and visual energy while keeping body copy contrast at readable levels.
- **Do** use amber and teal as a coordinated dual-signal pair.
- **Do** keep scanner/pulse motion tied to interaction states, with reduced-motion parity.
- **Do** keep interaction geometry and spacing consistent across toggles, tags, pagination, and nav controls.
- **Do** maintain dark/light mode parity so hierarchy and clarity remain consistent in either theme.

### Don't:
- **Don't** drift into generic SaaS dashboard aesthetics.
- **Don't** adopt corporate consulting templates.
- **Don't** replace the current visual language with a neutral redesign that erases the existing cyberpunk identity and visual energy.
- **Don't** introduce side-stripe accent borders or hero-metric template scaffolding.
- **Don't** use decorative glow everywhere; concentrated signal moments are the point.
