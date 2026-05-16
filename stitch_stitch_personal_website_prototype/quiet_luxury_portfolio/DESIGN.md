---
name: Quiet Luxury Portfolio
colors:
  surface: '#fbf9f9'
  surface-dim: '#dbdad9'
  surface-bright: '#fbf9f9'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f5f3f3'
  surface-container: '#efeded'
  surface-container-high: '#e9e8e7'
  surface-container-highest: '#e4e2e2'
  on-surface: '#1b1c1c'
  on-surface-variant: '#444748'
  inverse-surface: '#303031'
  inverse-on-surface: '#f2f0f0'
  outline: '#747878'
  outline-variant: '#c4c7c7'
  surface-tint: '#5f5e5e'
  primary: '#000000'
  on-primary: '#ffffff'
  primary-container: '#1c1b1b'
  on-primary-container: '#858383'
  inverse-primary: '#c8c6c5'
  secondary: '#5d5f5f'
  on-secondary: '#ffffff'
  secondary-container: '#dfe0e0'
  on-secondary-container: '#616363'
  tertiary: '#000000'
  on-tertiary: '#ffffff'
  tertiary-container: '#081d2b'
  on-tertiary-container: '#728697'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#e5e2e1'
  primary-fixed-dim: '#c8c6c5'
  on-primary-fixed: '#1c1b1b'
  on-primary-fixed-variant: '#474646'
  secondary-fixed: '#e2e2e2'
  secondary-fixed-dim: '#c6c6c7'
  on-secondary-fixed: '#1a1c1c'
  on-secondary-fixed-variant: '#454747'
  tertiary-fixed: '#d0e5f8'
  tertiary-fixed-dim: '#b4c9db'
  on-tertiary-fixed: '#081d2b'
  on-tertiary-fixed-variant: '#354958'
  background: '#fbf9f9'
  on-background: '#1b1c1c'
  surface-variant: '#e4e2e2'
typography:
  headline-xl:
    fontFamily: ebGaramond
    fontSize: 64px
    fontWeight: '400'
    lineHeight: 72px
    letterSpacing: -0.02em
  headline-xl-mobile:
    fontFamily: ebGaramond
    fontSize: 40px
    fontWeight: '400'
    lineHeight: 48px
    letterSpacing: -0.01em
  headline-lg:
    fontFamily: ebGaramond
    fontSize: 48px
    fontWeight: '400'
    lineHeight: 56px
  headline-md:
    fontFamily: ebGaramond
    fontSize: 32px
    fontWeight: '400'
    lineHeight: 40px
  body-lg:
    fontFamily: hankenGrotesk
    fontSize: 20px
    fontWeight: '400'
    lineHeight: 32px
  body-md:
    fontFamily: hankenGrotesk
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 26px
  label-caps:
    fontFamily: hankenGrotesk
    fontSize: 12px
    fontWeight: '600'
    lineHeight: 16px
    letterSpacing: 0.15em
  label-sm:
    fontFamily: hankenGrotesk
    fontSize: 14px
    fontWeight: '500'
    lineHeight: 20px
rounded:
  sm: 0.125rem
  DEFAULT: 0.25rem
  md: 0.375rem
  lg: 0.5rem
  xl: 0.75rem
  full: 9999px
spacing:
  unit: 8px
  container-max: 1200px
  gutter: 32px
  margin-desktop: 80px
  margin-mobile: 24px
  stack-xl: 128px
  stack-lg: 64px
  stack-md: 32px
---

## Brand & Style
This design system is built upon the concept of "Curated Silence." It targets a high-end professional audience, specifically within the creative, architectural, or executive consulting sectors. The UI acts as a sophisticated frame for content, prioritizing legibility and breathability over decorative elements.

The style is **Minimalist** with a focus on editorial-grade typography. It leverages high-value whitespace to create a sense of exclusivity and calm. The aesthetic is "Gallery-Modern"—clean, intentional, and expensive-feeling. Every element exists for a reason, and there is no visual clutter to distract from the user's primary journey.

## Colors
The palette is strictly monochromatic to maintain a timeless, professional appearance, utilizing a subtle "Slate Blue" accent for functional focus.

- **Primary (#121212):** Used for typography and high-emphasis borders. Not a pure black, but a "Rich Ink" to soften the contrast against white.
- **Secondary (#F9F9F9):** Used for large surface areas and background sections to differentiate content blocks without introducing color.
- **Tertiary (#5E7282):** A muted Slate Blue used sparingly for interactive states, text links, and subtle call-to-action highlights.
- **Neutral (#707070):** Used for secondary text, metadata, and decorative dividers.

The design defaults to **light mode** to maximize the "paper" aesthetic of high-end stationery and editorial journals.

## Typography
The typographic hierarchy relies on the tension between a classical serif and a contemporary sans-serif.

- **Headlines:** Set in **EB Garamond**. These should utilize generous line height and tight letter-spacing for large sizes to maintain an editorial feel.
- **Body:** Set in **Hanken Grotesk**. This provides a sharp, technical contrast to the serif headings, ensuring maximum readability for long-form content.
- **Labels:** Small labels and navigational elements should use Hanken Grotesk in uppercase with increased letter-spacing to emphasize the "clean" and "architectural" nature of the design system.

## Layout & Spacing
The layout follows a **Fixed Grid** model for desktop to ensure the visual rhythm remains precise and gallery-like. 

- **Grid:** A 12-column system with a 1200px max-width container. 
- **Rhythm:** Spacing follows an 8px base unit. Use massive vertical "stacking" intervals (64px to 128px) between major sections to emphasize the minimalist use of space.
- **Mobile Adaptivity:** On mobile, margins reduce to 24px and the layout becomes a single fluid column. Typography scales significantly down (see `headline-xl-mobile`) to prevent awkward line breaks while maintaining the "Display" character of the serif font.

## Elevation & Depth
In this design system, depth is communicated through **Tonal Layers** and **Low-Contrast Outlines** rather than traditional shadows. 

The background should remain a flat, crisp white. Interactive surfaces (like cards) use a subtle #F9F9F9 fill or a 1px border in a very light gray (#E0E0E0). If a shadow is absolutely necessary to indicate a floating state (like a navigation menu), use a highly diffused, nearly invisible "Ambient" shadow: `0 20px 40px rgba(0,0,0,0.03)`. 

This approach ensures the UI feels "flat-packed" and lightweight, mimicking high-quality print production.

## Shapes
The shape language is primarily **Soft (Level 1)**. While the overall aesthetic is geometric and sharp, a tiny 4px radius on buttons and card containers prevents the UI from feeling aggressive or "brutalist." 

- **Standard Elements:** 0.25rem (4px) corner radius.
- **Large Containers:** 0.5rem (8px) corner radius for high-level sections.
- **Full Sharpness:** Dividers and input field underlines should remain at 0px to emphasize the grid lines.

## Components
- **Buttons:** Primary buttons should be solid `Primary Color` with `Secondary Color` text, utilizing the `label-caps` typography. Secondary buttons are "Ghost" style—thin 1px borders with no fill.
- **Inputs:** Minimalist bottom-border only (1px solid neutral). Labels should use `label-caps` positioned above the input.
- **Cards:** No shadows. Use a light background fill (#F9F9F9) and generous internal padding (32px or 40px) to give content room to breathe.
- **Chips/Tags:** Small, rectangular with a 2px radius. Low-contrast background (light gray) with `label-sm` text.
- **Lists:** Clean rows separated by thin 1px horizontal rules. No bullet points; use indentation or typography weight to denote hierarchy.
- **Navigation:** High-positioned, text-only links with an underline transition on hover. The underline should be the `tertiary` accent color.