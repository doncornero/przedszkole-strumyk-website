# Przedszkole Strumyk Design System

## Brand Overview
A modern, conversion-focused design system for Żłobek i Przedszkole Językowo Artystyczne Strumyk that combines Anthropic's clean minimalism with child-friendly warmth.

## Color Palette

### Primary Colors
- **Brand Blue**: #2E86AB (extracted from logo)
- **Brand Blue Light**: #5BA4C7 (40% lighter)
- **Brand Blue Dark**: #1F5F7A (30% darker)

### Background Colors
- **Primary Background**: #F0EEE6 (specified brand background)
- **Secondary Background**: #FFFFFF (pure white for contrast)
- **Section Background**: #FAFAF8 (subtle variation)

### Accent Colors
- **Warm Orange**: #F39C12 (playful accent for CTAs)
- **Soft Green**: #27AE60 (success/positive messaging)
- **Warm Red**: #E74C3C (alerts/important information)

### Neutral Colors
- **Text Dark**: #2C3E50 (primary text)
- **Text Medium**: #7F8C8D (secondary text)
- **Text Light**: #BDC3C7 (tertiary text)
- **Border**: #E8E8E8 (subtle borders)

## Typography

### Font Stack
- **Primary**: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif
- **Secondary**: 'Poppins', 'Inter', sans-serif (for headings)

### Type Scale
- **H1**: 3.5rem (56px) / 3.75rem line-height / 700 weight
- **H2**: 2.5rem (40px) / 2.75rem line-height / 600 weight
- **H3**: 1.875rem (30px) / 2.125rem line-height / 600 weight
- **H4**: 1.5rem (24px) / 1.75rem line-height / 500 weight
- **H5**: 1.25rem (20px) / 1.5rem line-height / 500 weight
- **Body Large**: 1.125rem (18px) / 1.625rem line-height / 400 weight
- **Body**: 1rem (16px) / 1.5rem line-height / 400 weight
- **Body Small**: 0.875rem (14px) / 1.25rem line-height / 400 weight
- **Caption**: 0.75rem (12px) / 1.125rem line-height / 400 weight

### Mobile Adjustments
- H1: 2.5rem (40px)
- H2: 2rem (32px)
- H3: 1.5rem (24px)

## Spacing System

### Base Unit: 8px

- **XS**: 4px (0.25rem)
- **SM**: 8px (0.5rem)
- **MD**: 16px (1rem)
- **LG**: 24px (1.5rem)
- **XL**: 32px (2rem)
- **2XL**: 48px (3rem)
- **3XL**: 64px (4rem)
- **4XL**: 96px (6rem)
- **5XL**: 128px (8rem)

## Layout System

### Container Widths
- **Mobile**: 100% with 16px padding
- **Tablet**: 768px max-width
- **Desktop**: 1200px max-width
- **Large Desktop**: 1400px max-width

### Grid System
- 12-column grid with 24px gutters
- Responsive breakpoints: 480px, 768px, 1024px, 1200px

## Components

### Buttons

#### Primary Button
- Background: Brand Blue (#2E86AB)
- Text: White
- Padding: 16px 32px
- Border-radius: 8px
- Font-weight: 500
- Hover: Brand Blue Dark (#1F5F7A)
- Box-shadow: 0 4px 12px rgba(46, 134, 171, 0.2)

#### Secondary Button
- Background: Transparent
- Border: 2px solid Brand Blue
- Text: Brand Blue
- Padding: 14px 30px
- Hover: Background Brand Blue, Text White

#### CTA Button (Conversion-focused)
- Background: Warm Orange (#F39C12)
- Text: White
- Padding: 18px 36px
- Border-radius: 8px
- Font-weight: 600
- Hover: #E67E22
- Box-shadow: 0 6px 16px rgba(243, 156, 18, 0.3)

### Cards
- Background: White
- Border-radius: 12px
- Box-shadow: 0 4px 16px rgba(0, 0, 0, 0.08)
- Padding: 32px
- Hover: Box-shadow: 0 8px 24px rgba(0, 0, 0, 0.12)

### Forms
- Input padding: 16px
- Border: 1px solid #E8E8E8
- Border-radius: 8px
- Focus: Border Brand Blue, Box-shadow: 0 0 0 3px rgba(46, 134, 171, 0.1)

## Conversion Psychology Principles

### Visual Hierarchy
1. Headlines use contrast and size to draw attention
2. CTAs use warm colors (orange) to stand out from cool brand palette
3. White space guides eye movement toward conversion elements

### Trust Signals
- Professional photography placement
- Testimonial card designs
- Certification badge styling
- Contact information prominence

### Friction Reduction
- Single-column mobile layout
- Minimal form fields
- Clear progress indicators
- Obvious clickable elements

### Mobile-First Approach
- Touch-friendly button sizes (minimum 44px)
- Readable text without zooming
- Fast-loading optimized images
- Thumb-friendly navigation

## Accessibility Standards

### Color Contrast
- All text meets WCAG AA standards (4.5:1 ratio minimum)
- Interactive elements have clear focus states
- Color is never the only way to convey information

### Typography
- Minimum 16px body text
- Clear hierarchy with semantic HTML
- High contrast for readability

## Image Guidelines

### Photography Style
- Natural lighting
- Children engaged in activities
- Clean, organized environments
- Authentic moments, not overly posed

### Technical Specifications
- WebP format for web optimization
- Retina-ready (2x resolution)
- Lazy loading implementation
- Alt text for all images

### Usage
- Hero: Large format (1400x800px)
- Section backgrounds: Subtle overlays
- Gallery: Square format (400x400px)
- Thumbnails: Circular crop (120x120px)

## Implementation Notes

### Performance
- Critical CSS inlined
- Web fonts with font-display: swap
- Images optimized and properly sized
- Minimal JavaScript for core functionality

### SEO Considerations
- Semantic HTML structure
- Proper heading hierarchy
- Meta descriptions and titles
- Schema markup for local business

### Conversion Optimization
- Above-fold value proposition
- Clear call-to-action hierarchy
- Social proof placement
- Mobile-optimized forms
- Fast page load times (< 3 seconds)