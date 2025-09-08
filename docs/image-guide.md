# Image Usage Guide - Przedszkole Strumyk Website

## Required Images and Specifications

### Logo and Branding
**File**: `images/logo-strumyk.png`
- **Size**: 300x120px (2.5:1 ratio)
- **Format**: PNG with transparency
- **Usage**: Navigation, footer
- **Alt text**: "Przedszkole Strumyk Logo"

### Hero Section
**File**: `images/hero-children.jpg`
- **Desktop**: 1400x800px (16:9 ratio)
- **Mobile**: 800x800px (1:1 ratio, cropped version)
- **Format**: WebP with JPEG fallback
- **Content**: Children playing with educational toys in bright, clean environment
- **Alt text**: "Dzieci bawiące się w przedszkolu Strumyk"

### About Section
**File**: `images/about-teachers.jpg`
- **Size**: 600x400px (3:2 ratio)
- **Format**: WebP with JPEG fallback
- **Content**: Professional teachers interacting with children
- **Alt text**: "Zespół nauczycieli Przedszkola Strumyk"

### Testimonials
**Files**: `images/parent-1.jpg`, `images/parent-2.jpg`, `images/parent-3.jpg`
- **Size**: 150x150px (1:1 ratio, circular crop)
- **Format**: WebP with JPEG fallback
- **Content**: Professional headshots of parents (stock photos)
- **Alt text**: "Anna Kowalska", "Marek Nowak", "Katarzyna Wiśniewska"

## Image Optimization Guidelines

### Technical Requirements
- **Primary Format**: WebP for modern browsers
- **Fallback Format**: JPEG (85% quality)
- **Compression**: Balanced quality/size ratio
- **Loading**: Lazy loading for below-fold images
- **Responsive**: Multiple sizes for different viewports

### Content Guidelines

#### Photography Style
- **Lighting**: Natural, bright lighting
- **Composition**: Clean, uncluttered backgrounds
- **Colors**: Warm, inviting tones that complement brand palette
- **Subjects**: Authentic moments, genuine expressions
- **Environment**: Clean, organized, modern spaces

#### Children Photography
- **Activities**: Playing, learning, creating, interacting
- **Settings**: Classroom, playground, activity areas
- **Emotions**: Joy, curiosity, engagement, comfort
- **Diversity**: Inclusive representation of children

#### Staff Photography
- **Poses**: Professional yet approachable
- **Attire**: Clean, professional childcare appropriate
- **Expressions**: Warm, caring, professional
- **Settings**: Natural school environment

### Placeholder Image Sources
Use these resources for high-quality placeholder images:

#### Stock Photo Resources
1. **Unsplash.com**
   - Search terms: "children playing", "preschool", "education"
   - Free high-resolution images
   - Commercial use allowed

2. **Pexels.com**
   - Search terms: "kindergarten", "kids learning", "teachers"
   - Free stock photos
   - Good selection of education-related images

3. **Pixabay.com**
   - Search terms: "children education", "preschool activities"
   - Free images with commercial license

#### Recommended Search Terms
- "children playing educational toys"
- "preschool classroom activities"
- "teachers with children"
- "kids learning together"
- "colorful classroom environment"
- "children arts and crafts"
- "playground activities"

### Image Implementation

#### HTML Implementation
```html
<!-- Responsive image with WebP support -->
<picture>
  <source srcset="images/hero-children.webp" type="image/webp">
  <img src="images/hero-children.jpg" alt="Dzieci bawiące się w przedszkolu Strumyk" loading="lazy">
</picture>
```

#### CSS Background Images
```css
.hero-background {
  background-image: url('images/hero-children.webp');
  background-size: cover;
  background-position: center;
}

/* Fallback for browsers without WebP support */
.no-webp .hero-background {
  background-image: url('images/hero-children.jpg');
}
```

### Accessibility Requirements

#### Alt Text Guidelines
- **Descriptive**: Describe what's happening in the image
- **Context**: Relate to the surrounding content
- **Concise**: Keep under 125 characters
- **Language**: Use Polish language for Polish content

#### Examples
- ✅ Good: "Dzieci w wieku 4-5 lat uczące się angielskiego z nauczycielką"
- ❌ Poor: "Zdjęcie dzieci"
- ✅ Good: "Kolorowa sala zabaw z edukacyjnymi zabawkami"
- ❌ Poor: "Wnętrze"

### Performance Optimization

#### Image Compression
- **JPEG**: 80-85% quality for photos
- **PNG**: Use for logos and graphics with transparency
- **WebP**: 75-80% quality, 25-35% smaller than JPEG

#### Responsive Images
```html
<img src="images/hero-mobile.jpg"
     srcset="images/hero-mobile.jpg 400w,
             images/hero-tablet.jpg 800w,
             images/hero-desktop.jpg 1400w"
     sizes="(max-width: 768px) 100vw,
            (max-width: 1024px) 800px,
            1400px"
     alt="Children playing at Przedszkole Strumyk">
```

### Brand Consistency

#### Color Treatment
- Maintain consistency with brand color palette
- Avoid images that clash with #F0EEE6 background
- Prefer warm, natural tones

#### Mood and Tone
- Professional yet warm
- Clean and organized
- Joyful and engaging
- Trust-inspiring

### File Organization
```
images/
├── logos/
│   ├── logo-strumyk.png
│   └── logo-strumyk-white.png
├── hero/
│   ├── hero-children.webp
│   ├── hero-children.jpg
│   └── hero-children-mobile.jpg
├── about/
│   ├── about-teachers.webp
│   └── about-teachers.jpg
├── testimonials/
│   ├── parent-1.webp
│   ├── parent-1.jpg
│   ├── parent-2.webp
│   ├── parent-2.jpg
│   ├── parent-3.webp
│   └── parent-3.jpg
└── icons/
    └── favicon.ico
```

## Implementation Checklist

- [ ] Source high-quality images matching brand aesthetic
- [ ] Optimize all images for web (compress, resize)
- [ ] Create WebP versions for modern browsers
- [ ] Generate responsive image variants
- [ ] Add proper alt text for all images
- [ ] Implement lazy loading for below-fold images
- [ ] Test images across all device sizes
- [ ] Validate accessibility with screen readers
- [ ] Compress images without quality loss
- [ ] Add proper image attribution if using stock photos