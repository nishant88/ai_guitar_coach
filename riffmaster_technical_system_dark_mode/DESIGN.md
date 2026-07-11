---
name: RIFFMASTER Technical System (Dark Mode)
colors:
  surface: '#10131a'
  surface-dim: '#10131a'
  surface-bright: '#363941'
  surface-container-lowest: '#0b0e15'
  surface-container-low: '#181c23'
  surface-container: '#1d2027'
  surface-container-high: '#272a31'
  surface-container-highest: '#32353c'
  on-surface: '#e0e2ec'
  on-surface-variant: '#c1c6d6'
  inverse-surface: '#e0e2ec'
  inverse-on-surface: '#2d3038'
  outline: '#8b919f'
  outline-variant: '#414754'
  surface-tint: '#acc7ff'
  primary: '#acc7ff'
  on-primary: '#002f67'
  primary-container: '#468fff'
  on-primary-container: '#00285a'
  inverse-primary: '#005cbd'
  secondary: '#bdf4ff'
  on-secondary: '#00363d'
  secondary-container: '#00e3fd'
  on-secondary-container: '#00616d'
  tertiary: '#ffb784'
  on-tertiary: '#502500'
  tertiary-container: '#df7306'
  on-tertiary-container: '#451f00'
  error: '#ffb4ab'
  on-error: '#690005'
  error-container: '#93000a'
  on-error-container: '#ffdad6'
  primary-fixed: '#d7e2ff'
  primary-fixed-dim: '#acc7ff'
  on-primary-fixed: '#001a40'
  on-primary-fixed-variant: '#004591'
  secondary-fixed: '#9cf0ff'
  secondary-fixed-dim: '#00daf3'
  on-secondary-fixed: '#001f24'
  on-secondary-fixed-variant: '#004f58'
  tertiary-fixed: '#ffdcc6'
  tertiary-fixed-dim: '#ffb784'
  on-tertiary-fixed: '#301400'
  on-tertiary-fixed-variant: '#713700'
  background: '#10131a'
  on-background: '#e0e2ec'
  surface-variant: '#32353c'
typography:
  headline-lg:
    fontFamily: Inter
    fontSize: 32px
    fontWeight: '600'
    lineHeight: 40px
    letterSpacing: -0.02em
  headline-md:
    fontFamily: Inter
    fontSize: 24px
    fontWeight: '600'
    lineHeight: 32px
    letterSpacing: -0.01em
  headline-sm:
    fontFamily: Inter
    fontSize: 20px
    fontWeight: '500'
    lineHeight: 28px
    letterSpacing: '0'
  body-lg:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
    letterSpacing: '0'
  body-md:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '400'
    lineHeight: 20px
    letterSpacing: '0'
  label-md:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: '600'
    lineHeight: 16px
    letterSpacing: 0.05em
  mono-data:
    fontFamily: JetBrains Mono
    fontSize: 13px
    fontWeight: '500'
    lineHeight: 16px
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
  gutter: 16px
  margin-mobile: 16px
  margin-desktop: 32px
  container-max: 1440px
---

## Brand & Style
The design system is a high-performance interface designed for technical precision and professional creative workflows. It adopts a **Surgical Minimalism** style, prioritizing clarity, speed, and cognitive efficiency over decorative elements. 

The aesthetic is inspired by high-end studio hardware and laboratory equipment—utilitarian yet sophisticated. It evokes an emotional response of focus, reliability, and mastery. The interface avoids "gamer" tropes (excessive glow, heavy gradients, or aggressive angles) in favor of strict alignment, calibrated spacing, and a disciplined use of color that highlights functional status rather than ornamentation.

## Colors
The color palette is built on a "Deep Space" foundation to maximize contrast for technical data and waveform visualization.

- **Surface (#0f1115):** The base layer for all views, providing a non-reflective, high-depth background.
- **Primary (#3d8bff):** A high-visibility technical blue used for active states, primary actions, and critical focus indicators.
- **Secondary/Accent (#00e5ff):** A clinical teal reserved for high-precision data points, performance metrics, and secondary toggles.
- **Surface-Container:** A hierarchy of slate grays (e.g., `#1a1d23`, `#242932`) used to define functional zones and nested components without relying on drop shadows.
- **Status:** Use a pure semantic red (`#ff4d4d`) for errors and a muted amber (`#ffb000`) for warnings, ensuring they are integrated into the technical aesthetic through thin stroke weights.

## Typography
This design system utilizes **Inter** for all UI elements to ensure maximum legibility at small sizes. For technical readouts and parameter values, a monospaced font (JetBrains Mono) is introduced to ensure numerical data remains aligned and scannable.

- **Case Strategy:** Labels for controls and headers should use uppercase with slight letter spacing to mimic industrial hardware labeling.
- **Contrast:** High-emphasis text uses White (`#ffffff`), while secondary information uses Slate Gray (`#94a3b8`).
- **Hierarchy:** Weight is used more frequently than size to denote importance, maintaining a compact layout suitable for data-dense environments.

## Layout & Spacing
The layout follows a **Strict Fluid Grid** model based on a 4px baseline unit. This "micro-grid" ensures that every technical component—from faders to input fields—is aligned with mathematical precision.

- **Grid:** 12-column desktop grid with 16px gutters.
- **Density:** High-density layout is preferred. Spacing between related controls should be minimal (4px or 8px) to keep all performance tools within the user's immediate field of vision.
- **Breakpoints:** 
  - Mobile (< 768px): Single column, full-width components.
  - Tablet (768px - 1024px): 6-column layout, compact sidebars.
  - Desktop (> 1024px): Full 12-column visibility with persistent utility panels.

## Elevation & Depth
Depth is communicated through **Tonal Layering** rather than shadows. In a technical dark mode, shadows can often create visual "muck"; instead, this design system uses subtle shifts in surface luminosity to indicate hierarchy.

- **Level 0 (Floor):** `#0f1115` - Background.
- **Level 1 (Panels):** `#1a1d23` - Primary workspace containers.
- **Level 2 (Modals/Popovers):** `#242932` - Floating elements.
- **Outlines:** Use thin (1px) borders in `#2d333d` for container definition. For active/focused states, use the Primary Blue (`#3d8bff`) at a 1px weight.
- **Interactions:** Hover states should be indicated by a subtle increase in surface brightness (+5%) or the appearance of a blue-tinted stroke.

## Shapes
The shape language is **Technical-Soft**. While the overall feel is structural, a small 4px (Soft) radius is applied to all components to improve visual comfort and distinguish UI elements from background data visualizations.

- **Standard Radius:** 4px for buttons, inputs, and cards.
- **Control Radius:** 2px for small internal components like fader caps or checkboxes to maintain a "machined" look.
- **Interactive Elements:** Active indicators (like the current track or focused input) use a sharp 0px vertical bar on the left edge to denote focus.

## Components
- **Buttons:** Primary buttons use a solid `#3d8bff` fill with white text. Secondary buttons use a transparent fill with a 1px `#2d333d` border. Ghost buttons are used for utility functions to reduce visual noise.
- **Inputs:** Darker than the container (`#0f1115`) with a subtle top-down inner highlight. Text is monochromatic until focused, at which point the border shifts to the Clinical Teal accent.
- **Status Chips:** Use a "Label + Indicator" style. Small circular indicators (LED style) provide status (Active/Idle/Error) without using large color blocks.
- **Lists/Tables:** Use thin horizontal dividers only (`#1a1d23`). Row zebra-striping is prohibited; use hover highlights for row tracking.
- **Cards:** No shadows. Defined strictly by 1px borders or a +2% surface color lift. 
- **Faders & Knobs:** Use high-contrast tracks (Deep Black) with Secondary Teal indicators for the current value. These are the only elements allowed to have a subtle "lit" effect to simulate hardware LEDs.
