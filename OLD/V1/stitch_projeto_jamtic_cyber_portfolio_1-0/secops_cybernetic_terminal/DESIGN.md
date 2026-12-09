---
name: SecOps Cybernetic Terminal
colors:
  surface: '#101419'
  surface-dim: '#101419'
  surface-bright: '#36393f'
  surface-container-lowest: '#0b0e14'
  surface-container-low: '#181c21'
  surface-container: '#1c2025'
  surface-container-high: '#272a30'
  surface-container-highest: '#31353b'
  on-surface: '#e0e2ea'
  on-surface-variant: '#bac9cc'
  inverse-surface: '#e0e2ea'
  inverse-on-surface: '#2d3136'
  outline: '#849396'
  outline-variant: '#3b494c'
  surface-tint: '#00daf3'
  primary: '#c3f5ff'
  on-primary: '#00363d'
  primary-container: '#00e5ff'
  on-primary-container: '#00626e'
  inverse-primary: '#006875'
  secondary: '#f5fff4'
  on-secondary: '#00391f'
  secondary-container: '#16ff9e'
  on-secondary-container: '#007243'
  tertiary: '#f7e7ff'
  on-tertiary: '#490080'
  tertiary-container: '#e4c4ff'
  on-tertiary-container: '#7e22cc'
  error: '#ffb4ab'
  on-error: '#690005'
  error-container: '#93000a'
  on-error-container: '#ffdad6'
  primary-fixed: '#9cf0ff'
  primary-fixed-dim: '#00daf3'
  on-primary-fixed: '#001f24'
  on-primary-fixed-variant: '#004f58'
  secondary-fixed: '#56ffa8'
  secondary-fixed-dim: '#00e38b'
  on-secondary-fixed: '#002110'
  on-secondary-fixed-variant: '#00522f'
  tertiary-fixed: '#f0dbff'
  tertiary-fixed-dim: '#ddb7ff'
  on-tertiary-fixed: '#2c0051'
  on-tertiary-fixed-variant: '#6900b3'
  background: '#101419'
  on-background: '#e0e2ea'
  surface-variant: '#31353b'
typography:
  headline-xl:
    fontFamily: Geist
    fontSize: 3rem
    fontWeight: '700'
    lineHeight: 3.5rem
    letterSpacing: -0.03em
  headline-xl-mobile:
    fontFamily: Geist
    fontSize: 2rem
    fontWeight: '700'
    lineHeight: 2.5rem
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Geist
    fontSize: 2rem
    fontWeight: '600'
    lineHeight: 2.5rem
    letterSpacing: -0.02em
  headline-lg-mobile:
    fontFamily: Geist
    fontSize: 1.5rem
    fontWeight: '600'
    lineHeight: 2rem
    letterSpacing: -0.01em
  headline-md:
    fontFamily: Geist
    fontSize: 1.25rem
    fontWeight: '600'
    lineHeight: 1.75rem
    letterSpacing: -0.01em
  body-lg:
    fontFamily: JetBrains Mono
    fontSize: 0.9375rem
    fontWeight: '400'
    lineHeight: 1.5rem
    letterSpacing: 0em
  body-md:
    fontFamily: JetBrains Mono
    fontSize: 0.8125rem
    fontWeight: '400'
    lineHeight: 1.25rem
    letterSpacing: 0.01em
  body-sm:
    fontFamily: JetBrains Mono
    fontSize: 0.75rem
    fontWeight: '400'
    lineHeight: 1.125rem
    letterSpacing: 0.02em
  label-md:
    fontFamily: JetBrains Mono
    fontSize: 0.6875rem
    fontWeight: '600'
    lineHeight: 1rem
    letterSpacing: 0.08em
  label-sm:
    fontFamily: JetBrains Mono
    fontSize: 0.625rem
    fontWeight: '700'
    lineHeight: 0.875rem
    letterSpacing: 0.12em
rounded:
  sm: 0.125rem
  DEFAULT: 0.25rem
  md: 0.375rem
  lg: 0.5rem
  xl: 0.75rem
  full: 9999px
spacing:
  gutter: 1rem
  gutter-mobile: 0.5rem
  margin: 1.5rem
  margin-mobile: 1rem
  space-2xs: 0.125rem
  space-xs: 0.25rem
  space-sm: 0.5rem
  space-md: 0.75rem
  space-lg: 1.25rem
  space-xl: 2rem
  space-2xl: 3rem
---

## Brand & Style

This design system establishes an ultra-precise, mission-critical console aesthetic engineered for Security Operations Centers (SOC), incident response war rooms, and infrastructure engineering environments. The design language rejects decorative fluff in favor of absolute functional clarity, high information density, and instant situational awareness.

The emotional objective is absolute operational command: cold confidence, surgical precision, and low cognitive friction under high-stress triage events. Drawing from technical brutalism, glass-milled instrumentation panels, and high-performance developer tool ergonomics, this design system combines raw graphite chassis surfaces with razor-sharp electric cyan, telemetry green, and hyper-tactile signal indicators. Structural micro-grids, optical reticles, and monospaced telemetry tokens transform raw data streams into actionable defense vectors.

## Colors

The palette operates on high-contrast luminescence against deep void backdrops. The core ecosystem relies on surgical light emitters suspended over absorbing, low-reflectance substrates.

### Baseline Substrates & Canvas
- **Chassis Core (`#06090e`):** The primary canvas background. Absolute deep graphite minimizing visual fatigue during sustained surveillance.
- **Surface Elevation 01 (`#0a0f1d`):** Primary panel containers, navigation rails, and sidebar structural columns.
- **Surface Elevation 02 (`#0f172a`):** Interactive card hulls, terminal containers, log streams, and data table rows.
- **Surface Elevation 03 (`#111e38`):** Hover states, elevated modal inspectors, and active drawer overlays.
- **Structural Outlines (`#1e293b`):** Base structural borders. When targeted or active, outlines transition to 20% alpha glow layers (`#00e5ff33` or `#00ff9d33`).

### Signal & Spectral Accents
- **Primary Cyber Cyan (`#00e5ff`):** Primary focus rings, system telemetry anchors, active interactive controls, and tactical highlights. Secondary cyan tint (`#38bdf8`) serves for low-contrast text links.
- **Telemetry Neon Green (`#00ff9d` / `#10b981`):** Operational baseline, verified cryptographic states, operational health status, and live connection pulses.
- **Alert Orange / Hazard Vector (`#ff5e00` / `#f97316`):** Active threat alerts, anomaly detection, firewall spikes, and quarantine signals.
- **SecOps Purple (`#a855f7`):** Privilege escalations, internal governance tokens, cryptographic payloads, and lab sandbox demarcations.
- **Monochrome Text Spectrum:** `#f8fafc` (Display & High-Value Metrics), `#94a3b8` (System Subtext & Parameters), `#475569` (Inactive Timestamps & Terminal Prefixes).

## Typography

Typography in this system acts as precision telemetry. The split between `Geist` and `JetBrains Mono` bifurcates structural framing from machine reality.

- **Geist (Display & Operational Framing):** Utilized strictly for structural headlines, section indices, view titles, and modal headers. Its geometric, tightly kerned characteristics ground the high-density interface with institutional authority.
- **JetBrains Mono (Telemetry, Controls & Content Engine):** Serves as the primary workhorse across all data metrics, code traces, IP/CIDR matrices, UI labels, terminal outputs, and interactive controls. Fixed character widths ensure scan alignment across dense multi-column telemetry tables.
- **Micro-Labels & Hex Readouts:** Sub-system tags and micro-labels enforce uppercase transformations with deliberate tracking (`0.08em` to `0.12em`) to maximize optical separation in compressed viewport headers.

## Layout & Spacing

The layout is built upon a deterministic 4px computational grid system tuned for dense multi-monitor dashboards and ultra-widescreen telemetry setups.

### Structural Flow & Grid Architecture
- **Desktop (1440px+):** 12-column or 16-column continuous fluid grid with unified 16px (`gutter`) gutters and 24px (`margin`) outer offsets. Supports dockable modular panels, side inspectors, and continuous terminal split-screens.
- **Tablet & Compact Console (768px - 1439px):** 8-column layout. Sidebar navigation collapses to an iconified, high-contrast tool rail. Secondary inspector drawers collapse into slide-out sheets.
- **Mobile Handheld (320px - 767px):** 4-column layout with 8px gutters and 16px margins. Telemetry panels reflow into single-column vertical telemetry stacks with horizontal scroll arrays for raw terminal logs.

### Rhythm & Density Rules
Component padding leans strictly toward compact (`space-xs` and `space-sm`) for status readouts and telemetry tables, expanding to `space-md` for standard cards and inputs, and reserving `space-xl` solely for canvas section bounding. Elements prioritize data density over vast decorative whitespace.

## Elevation & Depth

This design system avoids traditional blurry, bulbous drop shadows, which dilute technical precision. Depth is created through tonal layering, sub-pixel outlines, and targeted luminescent photon glows.

### Elevation Hierarchy
- **Level 0 (Floor):** Base canvas `#06090e` with optional background vector micro-grid lines (`rgba(30, 41, 59, 0.35)` spaced at 32px intervals).
- **Level 1 (Panels & Rails):** `#0a0f1d` with crisp hairline stroke: `1px solid #1e293b`.
- **Level 2 (Active Cards & Modules):** `#0f172a` bordered by `1px solid #1e293b`. On active hover or focused focus state, the border shifts to `1px solid rgba(0, 229, 255, 0.4)` accompanied by a laser-thin edge halo: `box-shadow: 0 0 12px -2px rgba(0, 229, 255, 0.15)`.
- **Level 3 (Alerts, Overlays & Command Bars):** `#111e38` suspended above content with a subtle glass filter (`backdrop-filter: blur(12px)` with 85% surface opacity) and structural borders keyed to their status context (`rgba(0, 255, 157, 0.3)` for healthy systems, `rgba(255, 94, 0, 0.4)` for threat intercepts).

## Shapes

The geometric signature is near-orthogonal, utilizing minimal softening (`roundedness: 1` equivalent to `0.25rem` / `4px`). This maintains the visual language of hardware instrumentation, rack-mounted server blades, and terminal consoles while eliminating the harshness of raw 0px corners.

- **Base Radius (`0.25rem` / 4px):** Standard interactive buttons, metric badges, code snippets, inputs, and checkboxes.
- **Container Radius (`0.5rem` / 8px):** Main canvas dashboard cards, logs terminals, and modular viewports.
- **Interior Notches & Angular Accents:** Key modal headers and terminal viewports may incorporate a 45-degree corner chamfer (clipped corner) via CSS `clip-path` on the top-right apex to reinforce military/aerospace console identity.

## Components

### Buttons & Interactive Triggers
- **Primary Action (Cyber Cyan):** Background `rgba(0, 229, 255, 0.1)`, border `1px solid #00e5ff`, typography `JetBrains Mono` label-md in `#00e5ff`. On hover, background shifts to `#00e5ff` with `#06090e` text, accompanied by an instantaneous `box-shadow: 0 0 16px rgba(0, 229, 255, 0.4)`. No slow transitions: micro-animations are fast and snappy (max 100ms linear).
- **Secondary Ghost Action:** Background `transparent`, border `1px solid #1e293b`, text `#94a3b8`. Hover shifts border to `#475569` and text to `#f8fafc`.
- **Destructive/Incident Killswitch:** Border `1px solid #ff5e00`, background `rgba(255, 94, 0, 0.08)`, text `#ff5e00`.

### Status Badges & Terminal Chips
- Formatted with bracketed syntax or leading pulse points: `[SYS: ONLINE]` or `● LIVE TRACE`.
- Height: 20px–24px. Padding: 0 8px.
- **Status OK / Verified:** Background `rgba(0, 255, 157, 0.08)`, border `1px solid rgba(0, 255, 157, 0.25)`, text `#00ff9d`.
- **Status Critical / Anomaly:** Background `rgba(255, 94, 0, 0.1)`, border `1px solid rgba(255, 94, 0, 0.35)`, text `#ff5e00`.
- **Status Quarantine / Privilege:** Background `rgba(168, 85, 247, 0.1)`, border `1px solid rgba(168, 85, 247, 0.35)`, text `#a855f7`.

### Terminal Viewports & Code Blocks
- Background `#0a0f1d`, inner padding `space-md`, border `1px solid #1e293b`.
- Window header bar displaying active process PID, shell indicator (`jamtic@secops-core:~$`), and window controls represented as monochrome vector dashes.
- Text selection highlighted in `#00e5ff` at 25% alpha.

### Inputs & Command Bars (Prompt Fields)
- Base background `#06090e`, border `1px solid #1e293b`, font `JetBrains Mono` body-md, text `#f8fafc`.
- Prepended by non-editable prompt glyphs: `>` or `$` in `#00e5ff`.
- Active focus state: border shifts to `#00e5ff` with zero blur delay; ghost caret glows in `#00e5ff`.

### Checkboxes, Radios & Toggles
- **Checkbox:** 14px x 14px square, radius 2px, border `1px solid #475569`, background `#06090e`. Checked state features `#00ff9d` solid fill with black terminal checkmark.
- **Toggle Switches:** Hard-edged track (28px x 16px), background `#0f172a`, border `1px solid #1e293b`. Thumb is an 10px x 10px orthogonal block sliding into active state with `#00e5ff` glow.

### Cards & Telemetry Pods
- Composed of modular surface `#0f172a`, wrapped in `1px solid #1e293b`.
- Top banner features an explicit 24px micro-header dividing label and metric value, with subtle grid crosshairs (`+`) rendered in the four exterior corners for targeting aesthetic.