---
name: Essential Needs Store
colors:
  surface: '#f8f9ff'
  surface-dim: '#cbdbf5'
  surface-bright: '#f8f9ff'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#eff4ff'
  surface-container: '#e5eeff'
  surface-container-high: '#dce9ff'
  surface-container-highest: '#d3e4fe'
  on-surface: '#0b1c30'
  on-surface-variant: '#45464d'
  inverse-surface: '#213145'
  inverse-on-surface: '#eaf1ff'
  outline: '#76777d'
  outline-variant: '#c6c6cd'
  surface-tint: '#565e74'
  primary: '#000000'
  on-primary: '#ffffff'
  primary-container: '#131b2e'
  on-primary-container: '#7c839b'
  inverse-primary: '#bec6e0'
  secondary: '#0058be'
  on-secondary: '#ffffff'
  secondary-container: '#2170e4'
  on-secondary-container: '#fefcff'
  tertiary: '#000000'
  on-tertiary: '#ffffff'
  tertiary-container: '#191c1e'
  on-tertiary-container: '#818486'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#dae2fd'
  primary-fixed-dim: '#bec6e0'
  on-primary-fixed: '#131b2e'
  on-primary-fixed-variant: '#3f465c'
  secondary-fixed: '#d8e2ff'
  secondary-fixed-dim: '#adc6ff'
  on-secondary-fixed: '#001a42'
  on-secondary-fixed-variant: '#004395'
  tertiary-fixed: '#e0e3e5'
  tertiary-fixed-dim: '#c4c7c9'
  on-tertiary-fixed: '#191c1e'
  on-tertiary-fixed-variant: '#444749'
  background: '#f8f9ff'
  on-background: '#0b1c30'
  surface-variant: '#d3e4fe'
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
  headline-md:
    fontFamily: Inter
    fontSize: 30px
    fontWeight: '600'
    lineHeight: 38px
    letterSpacing: -0.01em
  headline-sm:
    fontFamily: Inter
    fontSize: 24px
    fontWeight: '600'
    lineHeight: 32px
  body-lg:
    fontFamily: Inter
    fontSize: 18px
    fontWeight: '400'
    lineHeight: 28px
  body-md:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
  label-caps:
    fontFamily: JetBrains Mono
    fontSize: 12px
    fontWeight: '500'
    lineHeight: 16px
    letterSpacing: 0.05em
  button-text:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '600'
    lineHeight: 20px
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  unit: 8px
  container-max: 1280px
  gutter: 24px
  margin-desktop: 64px
  margin-mobile: 20px
  section-gap: 80px
---

## Brand & Style

The design system is rooted in **Modern Minimalism** with a focus on high-tech precision and professional reliability. It targets a discerning audience looking for efficiency and quality, evoking an emotional response of trust and clarity.

The aesthetic avoids unnecessary ornamentation, leaning into a "Digital Atelier" feel where products are the heroes. By utilizing generous whitespace and a restricted, high-end color palette, the UI feels premium and editorial rather than purely transactional. The visual language balances the structured logic of enterprise software with the elegant air of a luxury tech catalog.

## Colors

The palette is centered on a foundation of **Deep Slate (#0F172A)**, providing a sophisticated, "pro-tech" anchor for text and primary branding. This is contrasted against **Clean White** and **Cool Grays** to maintain a sense of space.

The **Action Accent (#3B82F6)** is a vibrant, high-energy blue reserved exclusively for conversion-driving elements like "Buy Now" buttons and active selection states. This creates a psychological "fast-track" for the user, clearly distinguishing utility from action. Neutral tones are used for secondary information and borders to ensure the visual hierarchy remains focused on product imagery.

## Typography

This design system utilizes **Inter** for its systematic, neutral, and highly readable qualities. It provides the professional "tech" backbone required for a product catalog. Headlines use a tighter letter-spacing and heavier weights to command attention.

For technical metadata and small labels (e.g., SKU numbers or categories), **JetBrains Mono** is introduced sparingly. This adds a subtle "high-tech" layer to the typography, reinforcing the precision of the brand. Hierarchy is established through stark weight contrasts rather than excessive size variations.

## Layout & Spacing

The layout follows a **Fixed Grid** model on desktop to maintain an editorial, "center-stage" feel, while transitioning to a fluid model on mobile. A strict 8px base unit governs all dimensions.

Margins are intentionally large to create "breathable" luxury. Product grids should utilize ample gutters (24px+) to prevent the interface from feeling cluttered. On mobile, padding is reduced but remains significant enough to avoid "edge-to-edge" visual fatigue. Elements should align to a 12-column grid on desktop, often utilizing offset columns to create dynamic, modern compositions.

## Elevation & Depth

Visual hierarchy is achieved through **Tonal Layering** and **Soft Ambient Shadows**. Surfaces are primarily flat and white, using subtle 1px borders in Light Slate (#E2E8F0) for definition. 

Elevated states (like hovered product cards) use a "Natural Depth" shadow: a multi-layered, low-opacity blur that makes the element appear to lift slightly off the page without looking heavy. Backdrop blurs are used exclusively for navigation bars to maintain context while scrolling through high-resolution product imagery.

## Shapes

The shape language is defined as **Rounded (Level 2)**. A standard radius of **8px** is applied to most UI elements, including buttons and input fields, while larger containers like product cards utilize **12px or 16px (rounded-lg)**. 

This specific radius strikes the balance between the "sharpness" of high-tech professional tools and the "approachability" of modern consumer retail. Circular shapes are reserved strictly for icons and status indicators.

## Components

### Buttons
Primary "Buy Now" buttons use the Action Accent blue with white text, featuring a subtle 2px vertical lift on hover. Secondary buttons use a ghost style with a Slate-900 border.

### Product Cards
Cards are the core of the system. They feature a 1px border and no shadow by default. On hover, the border color darkens, and the Natural Depth shadow is applied. Imagery within cards should have a 4:5 or 1:1 aspect ratio.

### Input Fields
Fields are minimalist with 8px corner radius and a 1px border. Focus states use a 2px Action Accent glow. Labels are positioned above the field using the `label-caps` typography style.

### Chips & Tags
Used for categories (e.g., "New Arrival," "In Stock"). These use a light gray background with Slate-700 text in the `label-caps` style to keep them secondary to the main CTA.

### Data Lists
For product specifications, use a clean list with horizontal dividers in a very light gray (#F1F5F9). Keys are bolded; values are regular weight.