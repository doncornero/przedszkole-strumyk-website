# Premium Fonts Implementation Guide

## Overview
This guide explains how to implement **Styrene A** (headlines) and **Tiempos Text** (body text) premium fonts in the Przedszkole Strumyk website.

## Current Status
✅ Font fallbacks implemented (Montserrat + Source Serif Pro via Google Fonts)  
✅ CSS variables updated for premium fonts  
✅ Typography hierarchy optimized  
✅ @font-face templates created  
⏳ Premium font files need to be added  

## Implementation Options

### Option 1: Self-Hosted Fonts (Recommended)
1. **Create fonts directory**: `mkdir fonts` in project root
2. **Add font files** in WOFF2/WOFF formats:
   ```
   fonts/
   ├── StyreneA-Regular.woff2
   ├── StyreneA-Medium.woff2
   ├── StyreneA-Semibold.woff2
   ├── StyreneA-Bold.woff2
   ├── TiemposText-Regular.woff2
   ├── TiemposText-Medium.woff2
   ├── TiemposText-Semibold.woff2
   └── TiemposText-Bold.woff2
   ```
3. **Enable premium fonts CSS** in HTML:
   ```html
   <link rel="stylesheet" href="css/premium-fonts.css">
   ```
4. **Remove fallback fonts** from HTML (optional)

### Option 2: CDN Implementation
1. **Update HTML** with CDN links:
   ```html
   <link rel="stylesheet" href="https://cdn.example.com/styrene-a.css">
   <link rel="stylesheet" href="https://cdn.example.com/tiempos-text.css">
   ```
2. **Verify font loading** with browser dev tools

### Option 3: Font Service (Adobe Fonts, etc.)
1. **Add service script** to HTML head
2. **Update font names** in CSS if needed
3. **Configure font loading strategy**

## Font Specifications

### Styrene A (Headlines)
- **Type**: Sans-serif
- **Weights**: Regular (400), Medium (500), Semibold (600), Bold (700)
- **Usage**: All headings, navigation, buttons, UI elements
- **Fallback**: Montserrat → Helvetica Neue → Arial

### Tiempos Text (Body Text)
- **Type**: Serif
- **Weights**: Regular (400), Medium (500), Semibold (600), Bold (700)
- **Usage**: Body text, paragraphs, descriptions
- **Fallback**: Source Serif Pro → Georgia → Times New Roman

## Typography Enhancements Applied

### Headlines (Styrene A)
- Letter spacing: -0.02em (tighter spacing)
- Optimized font weights across breakpoints
- Enhanced contrast and hierarchy

### Body Text (Tiempos Text)
- Line height: 1.7 (improved readability)
- Font features: Kerning and ligatures enabled
- Optimized for serif reading experience

### UI Elements
- Navigation: Uses Styrene A for consistency
- Buttons: Styrene A with subtle letter spacing
- Forms: Tiempos Text for readability

## Performance Optimization

### Font Loading Strategy
- `font-display: swap` for all fonts
- WOFF2 format prioritized (better compression)
- Progressive enhancement with fallback fonts

### Loading Optimization
```javascript
// Optional: Font loading detection
if ('fonts' in document) {
  document.fonts.ready.then(() => {
    document.body.classList.add('fonts-loaded');
  });
}
```

## Browser Support
- **Modern browsers**: Full support with premium fonts
- **Legacy browsers**: Graceful fallback to system fonts
- **No JavaScript**: System font fallbacks maintained

## Testing Checklist

### Visual Testing
- [ ] Headlines display with Styrene A
- [ ] Body text displays with Tiempos Text
- [ ] Font weights render correctly
- [ ] Letter spacing and line height look good
- [ ] Mobile responsiveness maintained

### Performance Testing
- [ ] Font files load efficiently
- [ ] No FOUT (Flash of Unstyled Text)
- [ ] Page load time acceptable
- [ ] Fallback fonts work if premium fonts fail

### Cross-Browser Testing
- [ ] Chrome/Chromium
- [ ] Firefox
- [ ] Safari
- [ ] Edge
- [ ] Mobile browsers (iOS Safari, Chrome Mobile)

## Troubleshooting

### Fonts Not Loading
1. Check file paths in @font-face declarations
2. Verify MIME types on server (.woff2 = font/woff2)
3. Check for CORS issues if using CDN
4. Validate font file integrity

### Performance Issues
1. Preload critical font files
2. Use font subsetting if files are large
3. Consider font-display strategies
4. Monitor Core Web Vitals impact

### Fallback Issues
1. Ensure fallback fonts are loaded
2. Test with slow network connections
3. Verify graceful degradation

## File Locations

### Updated Files
- `/index.html` - Font imports updated
- `/css/styles.css` - Typography system updated
- `/css/premium-fonts.css` - Font face declarations (new)

### Font Storage (when implemented)
- `/fonts/` - Premium font files directory

## Next Steps
1. Acquire premium font files (WOFF2/WOFF formats)
2. Choose implementation method (self-hosted recommended)
3. Test thoroughly across devices and browsers
4. Monitor performance impact
5. Consider font licensing compliance

---

**Note**: This implementation maintains excellent fallback typography while preparing for premium font integration. The current system is fully functional with high-quality fallback fonts.