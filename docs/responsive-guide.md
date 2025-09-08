# Responsive Design Guide - Przedszkole Strumyk

## Breakpoint System

### Primary Breakpoints
- **Mobile**: 320px - 767px
- **Tablet**: 768px - 1023px  
- **Desktop**: 1024px - 1199px
- **Large Desktop**: 1200px+

### Critical Breakpoints
- **480px**: Small mobile optimization point
- **768px**: Tablet/mobile transition
- **1024px**: Desktop transition
- **1200px**: Large screen optimization

## Layout Changes by Breakpoint

### Mobile (320px - 767px)
- Single column layout for all sections
- Stacked navigation with hamburger menu
- Hero image above text content
- Touch-friendly button sizes (min 44px)
- Simplified forms with single-column layout
- Reduced spacing and font sizes
- Hidden decorative elements

### Tablet (768px - 1023px)  
- Two-column layout where appropriate
- Collapsible navigation maintained
- Grid layouts with 2 columns max
- Moderate spacing adjustments
- Hybrid touch/mouse interactions

### Desktop (1024px - 1199px)
- Full multi-column layouts
- Horizontal navigation menu
- Complex grid systems (up to 3 columns)
- Hover effects and animations
- Full-featured forms

### Large Desktop (1200px+)
- Maximum content widths applied
- Enhanced spacing and typography
- Premium visual effects
- Optimized for large screen real estate

## Component Responsive Behavior

### Navigation
- **Mobile**: Hamburger menu with slide-down panel
- **Tablet**: Condensed horizontal menu  
- **Desktop**: Full horizontal menu with CTA button

### Hero Section
- **Mobile**: Stacked layout, image first, reduced text size
- **Tablet**: Side-by-side with equal proportions
- **Desktop**: Text-dominant with feature image

### Services Grid
- **Mobile**: Single column cards
- **Tablet**: 2-column grid
- **Desktop**: 3-column grid with featured card scaling

### Contact Form
- **Mobile**: Single column, simplified fields
- **Tablet**: Mixed single/double column
- **Desktop**: Strategic two-column layout

## Performance Considerations

### Mobile Optimizations
- Critical CSS inlined for above-fold content
- Lazy loading for images below fold
- Reduced image sizes for mobile viewports
- Minimized JavaScript execution
- Touch-optimized interactions

### Loading Strategy
- Progressive enhancement approach
- Mobile-first CSS delivery
- Conditional resource loading
- Optimized font loading with font-display: swap

## Testing Strategy

### Device Testing
- iPhone SE (375px) - Small mobile
- iPhone 12 (390px) - Standard mobile  
- iPad (768px) - Tablet portrait
- iPad Pro (1024px) - Tablet landscape
- Desktop (1200px) - Standard desktop
- Large Desktop (1440px+) - Large screens

### Browser Testing
- Chrome Mobile/Desktop
- Safari Mobile/Desktop
- Firefox Desktop
- Edge Desktop

### Accessibility Testing
- Screen reader navigation
- Keyboard-only navigation
- High contrast mode compatibility
- Touch target size validation

## Implementation Notes

### CSS Strategy
- Mobile-first media queries
- Flexbox and CSS Grid for layouts
- Container queries where supported
- CSS custom properties for responsive values

### JavaScript Considerations  
- Touch event handling
- Viewport change detection
- Performance throttling for scroll events
- Responsive image loading

### Content Strategy
- Progressive disclosure on mobile
- Essential content prioritization
- Shortened text on smaller screens
- Context-appropriate imagery