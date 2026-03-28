# Maventhoria Frontend Project Guidelines

## Project Overview

**Maventhoria** is a premium, literary-focused React website built with Vite, Framer Motion, and lucide-react. This is a **frontend-only experience** with no backend, database, or API integration.

- **Purpose**: Marketing website for a full-service editorial and publishing partner
- **Brand**: Where Every Story Finds Its Home
- **Visual Tone**: Warm, elegant, bookish, premium editorial feel

## Architecture

### Component Structure

Each component has its own `.jsx` file and corresponding `.css` file:

```
src/components/
├── Navbar.jsx / Navbar.css
├── Hero.jsx / Hero.css
├── About.jsx / About.css
├── ServicesBento.jsx / ServicesBento.css
├── Process.jsx / Process.css
├── FeaturedExperience.jsx / FeaturedExperience.css
├── Testimonials.jsx / Testimonials.css
├── Contact.jsx / Contact.css
└── Footer.jsx / Footer.css
```

### Styling System

- **Global styles**: `src/index.css` (CSS variables, typography, animations, utility classes)
- **Component styles**: Each component has a dedicated `.css` file
- **Design tokens**: All colors, spacing, typography, shadows defined as CSS variables
- **No CSS-in-JS**: Pure vanilla CSS for performance

## Design Language

### Color Palette

All colors defined as CSS variables in `index.css`:
- `--color-parchment` (main bg, #faf7f2)
- `--color-cream` (cards, #f5ede3)
- `--color-sepia` (accents, #d4a574)
- `--color-ink` (text, #1a1410)
- `--color-espresso` (hover, #2d1f14)
- `--color-muted-gold` (accent, #8b6914)

### Typography

- **Headings**: Playfair Display (serif), 600-700 weight
- **Body**: Lora (serif), 400 weight
- **Font sizing**: Uses `clamp()` for fluid responsive typography
- **Line height**: 1.2 (headings), 1.6 (body), 1.8 (relaxed)

### Spacing Scale

CSS variable scale from `--space-xs` (0.5rem) to `--space-4xl` (8rem).

### Shadows & Effects

Three-tier shadow system: `--shadow-sm`, `--shadow-md`, `--shadow-lg`.

## Animation Guidelines

### Framer Motion Patterns

1. **Entrance animations**: Use `initial="hidden"` + `whileInView="visible"` for scroll reveals
2. **Stagger animations**: Use `variants` with `staggerChildren: 0.1` for sequential effects
3. **Hover states**: Use `whileHover` for interactive feedback
4. **Transitions**: Standard duration is `300ms` with `ease-in-out` easing

### Animation Philosophy

- Smooth and refined (no jarring transitions)
- Performance-conscious (GPU-accelerated)
- Purposeful (enhance UX, not distract)
- Book-inspired (page turns, unfolding panels)

## Component Responsibilities

### Navbar
- Sticky positioning with scroll-based transparency changes
- Mobile hamburger menu with animations
- Smooth link scrolling

### Hero
- Cinematic entrance with 3D book-opening effect
- Animated background layers
- Strong visual hierarchy

### About
- Author's note tone with statistics
- Highlight cards with hover effects

### ServicesBento
- 9-service grid with responsive layout
- Hover reveals "Learn more" links
- Gradient overlays with paper texture

### Process
- Vertical timeline with Roman numerals
- Connect line animation between phases
- Chapter-based visual narrative

### FeaturedExperience
- Literary bookshelf concept
- Featured "book" cards with excerpt excerpts
- CTA section

### Testimonials
- Pull quotes with left-border accent
- Highlighted testimonials variant
- Author attribution

### Contact
- Beautiful form with floating labels
- Focus state underline animations
- UI-only success state (frontend only, no backend)

### Footer
- Brand positioning
- Quick links and social media
- Closing literary quote

## Development Workflow

### Adding Styles

1. Define new colors/spacing as CSS variables in `index.css`
2. Create component-specific `.css` files
3. Use class names matching component hierarchy
4. Leverage existing utility classes (`.btn`, `.card`, `.section`, etc.)

### Adding Animations

1. Import `{ motion }` from 'framer-motion'
2. Define `variants` object with `hidden` and `visible` states
3. Use `whileInView` for scroll-triggered animations
4. Set `viewport={{ once: true, amount: 0.1 }}` for performance

### Adding Components

1. Create `.jsx` and corresponding `.css` file
2. Import in `App.jsx`
3. Follow existing structure (containerVariants, itemVariants)
4. Use Framer Motion for all interactive animations

## Responsive Design

### Breakpoints

- **Desktop**: Default (full multi-column)
- **Tablet**: `@media (max-width: 1024px)` — reduced columns, smaller gaps
- **Mobile**: `@media (max-width: 768px)` — single column, optimized touch
- **Small Mobile**: `@media (max-width: 480px)` — minimal spacing, full-width buttons

### Mobile Considerations

- Hide elements with `display: none` on small screens
- Stack flex/grid layouts vertically
- Increase button/form sizes for touch
- Reduce padding/margins proportionally
- Adjust font sizes with `clamp()` for fluidity

## Contact Form (Frontend-Only)

The contact form is **not connected to any backend**:
- Form validation is basic (required field checks)
- On submit, shows animated success state with user name/email
- Auto-resets after 3 seconds
- Uses React state management only

## Performance Notes

- All animations use GPU-accelerated properties (transform, opacity)
- CSS variables for single-source theming (no style recalculation)
- Lazy loading images (when added)
- Optimized Framer Motion viewport detection

## SEO & Accessibility

- Semantic HTML structure
- Color contrast meets WCAG standards
- Readable font sizes and line heights
- Hero scroll indicator for UX clarity
- Alt text on icons via lucide-react

## Future Enhancements

Possible additions without breaking frontend-only constraint:
- Parallax effects on scroll
- More detailed service hover states
- Author portfolio gallery section
- Testimonial carousel
- Blog/resource section
- PDF download capability

---

**Last Updated**: March 2024
**Status**: Production-ready
**Browser Support**: Modern browsers (Chrome, Firefox, Safari, Edge)
