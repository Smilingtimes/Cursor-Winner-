---
name: LocalEdge AI
colors:
  surface: '#fcf9f8'
  surface-dim: '#dcd9d9'
  surface-bright: '#fcf9f8'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f6f3f2'
  surface-container: '#f0edec'
  surface-container-high: '#ebe7e7'
  surface-container-highest: '#e5e2e1'
  on-surface: '#1c1b1b'
  on-surface-variant: '#414755'
  inverse-surface: '#313030'
  inverse-on-surface: '#f3f0ef'
  outline: '#717786'
  outline-variant: '#c1c6d7'
  surface-tint: '#005bc1'
  primary: '#0058bc'
  on-primary: '#ffffff'
  primary-container: '#0070eb'
  on-primary-container: '#fefcff'
  inverse-primary: '#adc6ff'
  secondary: '#6249c2'
  on-secondary: '#ffffff'
  secondary-container: '#9a83ff'
  on-secondary-container: '#300491'
  tertiary: '#006b27'
  on-tertiary: '#ffffff'
  tertiary-container: '#008733'
  on-tertiary-container: '#f7fff2'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#d8e2ff'
  primary-fixed-dim: '#adc6ff'
  on-primary-fixed: '#001a41'
  on-primary-fixed-variant: '#004493'
  secondary-fixed: '#e6deff'
  secondary-fixed-dim: '#cbbeff'
  on-secondary-fixed: '#1d0061'
  on-secondary-fixed-variant: '#4a2ea9'
  tertiary-fixed: '#72fe88'
  tertiary-fixed-dim: '#53e16f'
  on-tertiary-fixed: '#002107'
  on-tertiary-fixed-variant: '#00531c'
  background: '#fcf9f8'
  on-background: '#1c1b1b'
  surface-variant: '#e5e2e1'
typography:
  display-lg:
    fontFamily: Inter
    fontSize: 48px
    fontWeight: '700'
    lineHeight: 56px
    letterSpacing: -0.02em
  display-lg-mobile:
    fontFamily: Inter
    fontSize: 36px
    fontWeight: '700'
    lineHeight: 44px
    letterSpacing: -0.02em
  headline-xl:
    fontFamily: Inter
    fontSize: 32px
    fontWeight: '700'
    lineHeight: 40px
    letterSpacing: -0.015em
  headline-md:
    fontFamily: Inter
    fontSize: 24px
    fontWeight: '600'
    lineHeight: 32px
    letterSpacing: -0.01em
  body-lg:
    fontFamily: Inter
    fontSize: 18px
    fontWeight: '400'
    lineHeight: 28px
    letterSpacing: 0em
  body-md:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
    letterSpacing: 0em
  label-md:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '500'
    lineHeight: 20px
    letterSpacing: 0.01em
  label-sm:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: '600'
    lineHeight: 16px
    letterSpacing: 0.02em
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  base: 8px
  xs: 4px
  sm: 12px
  md: 24px
  lg: 48px
  xl: 80px
  container-max: 1440px
  gutter: 24px
  margin-mobile: 16px
---

## Brand & Style
The design system embodies a premium, "Apple-inspired" aesthetic tailored for high-stakes business intelligence. It prioritizes clarity, precision, and an intuitive "AI-native" feel. The style is **Modern/Minimalist** with heavy influences from **Glassmorphism**, utilizing generous whitespace, subtle depth, and a refined editorial layout to make complex data feel accessible.

The interface should feel breathable and high-end, evoking the reliability of enterprise software with the fluidity of a world-class consumer app. The target audience—executives and data analysts—expects a tool that feels fast, smart, and unobtrusive.

## Colors
The palette is rooted in a "Clean Canvas" philosophy. The background uses a soft off-white to reduce eye strain, while surfaces are pure white to create distinct depth.

- **Primary & Secondary:** Accent Blue (#007AFF) drives primary actions, while Accent Purple (#6E56CF) is reserved for AI-augmented insights and data intelligence features.
- **Functional Colors:** Success, Warning, and Danger colors follow standard iOS-inspired conventions for immediate recognition.
- **Grayscale:** Primary text uses a deep near-black (#111111) for maximum contrast, paired with a medium gray (#6B7280) for metadata and secondary descriptions.

## Typography
Since "SF Pro" is a system-restricted font, this design system utilizes **Inter** (as a proxy for its Swiss-inspired, high-legibility characteristics) to maintain the premium technical feel. 

- **Headlines:** Use tight tracking and bold weights to create a strong visual anchor.
- **Body:** Use regular weights with generous line heights to ensure long-form data reports remain readable.
- **Labels:** Use medium or semi-bold weights at smaller sizes to maintain hierarchy in navigation and data visualization legends.

## Layout & Spacing
The layout follows a **Fluid Grid** model based on an 8px scale. 

- **Desktop:** A 12-column grid with a 1440px max-width. Gutters are fixed at 24px to provide ample separation between data modules.
- **Tablet:** An 8-column grid with 20px gutters.
- **Mobile:** A 4-column grid with 16px margins. 

Large, open margins (48px+) should be used between major sections to emphasize the premium, uncluttered nature of the platform. Elements should prioritize vertical stack alignment on mobile, while utilizing horizontal "Cards" for data groupings on desktop.

## Elevation & Depth
Depth is created through a combination of **Glassmorphism** and **Multi-layered Shadows**. 

1.  **Level 0 (Base):** The #FAFAFA background.
2.  **Level 1 (Cards):** Pure white surface, 1px border (#F2F2F2), and a soft, diffused shadow: `0px 4px 20px rgba(0, 0, 0, 0.03)`.
3.  **Level 2 (Modals/Popovers):** Higher elevation with a stronger blur and a backdrop-filter: `blur(20px)`. Background should be semi-transparent white `rgba(255, 255, 255, 0.8)`. 
4.  **Level 3 (Floating Actions):** Crisp shadows with a slight tint of the primary color to suggest interaction.

## Shapes
The shape language is friendly yet professional, moving away from sharp edges to create a "soft-tech" feel.

- **Cards & Containers:** Use a 20px radius (`rounded-lg` or `rounded-xl` equivalent) for a modern, hardware-like look.
- **Buttons:** Primary buttons use `rounded-xl` (approx 12-16px) or a full pill shape for high-visibility CTAs.
- **Inputs:** Use a consistent 12px radius to match the softer aesthetic of the dashboard.

## Components
- **Buttons:** 
  - *Primary:* Solid #007AFF with white text. High-gloss finish optional.
  - *Secondary:* Ghost style with #007AFF text or a very subtle gray background (#F5F5F7).
- **Cards:** Must feature a 1px #F2F2F2 stroke. Content within cards should have 24px of internal padding.
- **Status Badges:** Pill-shaped with 10% opacity backgrounds of their respective status color (e.g., Success is #34C759 at 10% alpha) and 100% opacity text.
- **Input Fields:** Minimalist design with a subtle light gray background. On focus, the border should transition to #007AFF with a soft blue outer glow (3px spread, 15% opacity).
- **AI-Insights Component:** Uses the Accent Purple (#6E56CF) with a very subtle mesh gradient background to distinguish "Smart" data from "Standard" data.
- **Lists:** Clean rows separated by 1px #F2F2F2 lines, with generous 16px vertical padding for touch-friendly interaction.