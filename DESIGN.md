# LaunchPad Design System: Event Horizon

## Brand & Style
This design system embodies the high-stakes, precision-oriented world of aerospace engineering. The brand personality is authoritative yet pioneering—feeling like a mission control interface from the near future. It targets aerospace engineers, satellite operators, and logistics commanders who require clarity under pressure.

The aesthetic blends **Glassmorphism** with a **High-Contrast Futuristic** edge. It utilizes ultra-dark "Neon Black" surfaces as the vacuum of space, punctuated by "Midnight Red" atmospheric glows. Visuals are sleek and technical, leaning into the "head-up display" (HUD) look with translucent layers, subtle scanline textures, and rhythmic light-bleed effects.

## Colors
The palette is anchored in a dark-mode-only environment to mimic the isolation of space and minimize eye strain during long-duration monitoring.

### Core Palette
- **Neon Black (#050505):** The foundation. A deep, rich black that serves as the primary canvas.
- **Midnight Red (#450A0A):** Used for structural depth and low-energy surfaces. It provides a warm, visceral undertone to the dark environment.
- **Ignition Red (#FF0033):** The primary accent. High-vibrancy neon used for critical data, active states, and glowing UI indicators.
- **Stellar White (#F8FAFC):** High-contrast typography color to ensure maximum legibility against dark backgrounds.

### System Colors
- **Surface:** `#131313`
- **Surface Bright:** `#3a3939`
- **Surface Variant:** `#353534`
- **On-Surface:** `#e5e2e1`
- **Primary:** `#ffb3af`
- **On-Primary:** `#68000e`
- **Secondary:** `#ffb3ad`
- **Error:** `#ffb4ab`
- **Outline:** `#b08784`
- **Background:** `#131313`

## Typography
Typography functions as a data-visualization tool within the design system. **Space Grotesk** is used for headings and labels to provide a technical, geometric character that feels engineered. **Inter** is utilized for body copy to ensure peak readability for complex technical documentation and logs.

- **Display XL:** Space Grotesk | 64px | Bold (700) | Line-Height: 1.1 | Letter-Spacing: -0.04em
- **Headline Large:** Space Grotesk | 32px | Semi-Bold (600) | Line-Height: 1.2 | Letter-Spacing: -0.02em
- **Headline Medium:** Space Grotesk | 24px | Semi-Bold (600) | Line-Height: 1.3
- **Body Large:** Inter | 18px | Regular (400) | Line-Height: 1.6
- **Body Medium:** Inter | 16px | Regular (400) | Line-Height: 1.5
- **Label Caps:** Space Grotesk | 12px | Bold (700) | Line-Height: 1 | Letter-Spacing: 0.1em
- **Mono Data:** Space Grotesk | 14px | Medium (500) | Line-Height: 1.4

## Elevation & Depth
Depth is achieved through **Glassmorphism** and **Tonal Layering** rather than traditional drop shadows.

1. **Base Layer:** Solid Neon Black (#050505).
2. **Mantle Layer:** Midnight Red (#450A0A) at 20% opacity with a 20px backdrop blur.
3. **Floating Layer:** Translucent black at 40% opacity with a 40px backdrop blur and a 1px inner border in semi-transparent Ignition Red.

*Note: Instead of shadows, use **Outer Glows** (bloom) for active elements. An active button or status light should have a soft, diffused glow of its accent color.*

## Shapes
The shape language is "Soft-Technical." Most containers use a `0.25rem` (4px) corner radius to feel precise and mechanical. Larger cards or sections may use up to `0.75rem` (12px) for "rounded-xl". Use "clipped corners" (45-degree chamfers) for decorative elements or primary action buttons to reinforce the aerospace aesthetic.
