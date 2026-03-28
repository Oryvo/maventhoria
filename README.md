# Maventhoria — Where Every Story Finds Its Home

A premium, literary-focused React website for Maventhoria, a full-service editorial and publishing partner for authors. Built with **Vite + React**, **Framer Motion**, and **lucide-react**, featuring immersive scroll-based animations and a beautiful bookish visual design.

## 🎨 Design Philosophy

The site is crafted as an immersive, editorial experience:
- **Warm, elegant color palette**: Parchment, cream, sepia, espresso brown, ink, and muted gold
- **Literary typography**: Playfair Display for headings, Lora for body text
- **Cinematic motion**: Book-opening effects, fade-up reveals, scroll-driven transitions
- **Premium tactile feel**: No generic templates, handcrafted components inspired by fine books

## 🚀 Tech Stack

- **Vite** — Lightning-fast build tool and dev server
- **React 18** — Component-based UI architecture
- **Framer Motion** — Cinematic animations and scroll effects
- **lucide-react** — Refined iconography
- **CSS Variables** — Theme system for colors, spacing, typography, shadows
- **Vanilla CSS** — No CSS-in-JS, pure performance

## 📁 Project Structure

```
src/
├── components/
│   ├── Navbar.jsx & Navbar.css          # Sticky navigation with scroll behavior
│   ├── Hero.jsx & Hero.css              # Cinematic hero with book-opening effect
│   ├── About.jsx & About.css            # Author's note / dedication page
│   ├── ServicesBento.jsx & ServicesBento.css # 9-service bento grid
│   ├── Process.jsx & Process.css        # Six-chapter timeline journey
│   ├── FeaturedExperience.jsx & FeaturedExperience.css # Literary spotlight section
│   ├── Testimonials.jsx & Testimonials.css # Pull quotes from published authors
│   ├── Contact.jsx & Contact.css        # Beautiful UI-only inquiry form
│   └── Footer.jsx & Footer.css          # Final page / closing section
├── App.jsx                              # Main app component
├── index.css                            # Global styles & design tokens
└── main.jsx                             # Entry point
```

## 🎯 Key Features

### 1. Navbar
- Elegant sticky navigation with translucent parchment overlay
- Smooth scroll-based transitions
- Mobile hamburger menu with animations
- Logo and tagged CTA

### 2. Hero Section
- Cinematic opening inspired by book pages unfolding
- Layered 3D book visual effects
- Animated scroll indicator
- Strong typography hierarchy

### 3. About
- Author's note tone with editorial spacing
- Key statistics cards with hover effects
- Dedicated closing with border accent

### 4. Services Bento Grid
- 9 service cards in responsive bento layout
- Hover animations with icon scaling
- "Learn more" link reveals on hover
- Rich gradient overlays with paper-like texture

### 5. Process Timeline
- Six-chapter vertical narrative
- Roman numeral styling for each phase
- Animated chapter connectors
- Hover effects on cards and icons

### 6. Featured Experience
- Literary bookshelf-inspired section
- Three featured "book" excerpts as cards
- Gradient backgrounds with spine and bookmark effects
- CTA to join the author family

### 7. Testimonials
- Pull quotes styled as marginal notes
- Highlighted testimonials with special styling
- Left-border accent for visual hierarchy
- Author attribution with titles

### 8. Contact Form
- Beautiful, modern form with floating labels
- Underline animations on focus
- Service selection dropdown
- UI-only with animated success state
- Shows author name and email in confirmation

### 9. Footer
- Brand positioning and tagline
- Quick navigation links
- Service shortcuts
- Social media links with hover animations
- Copyright and legal links
- Closing literary quotation

## 🎬 Animation Highlights

- **Fade-up reveals** on scroll (whileInView from Framer Motion)
- **Staggered animations** for grid items and lists
- **Scale and transform effects** on hover
- **Book-cover opening effect** in Hero
- **Page-turning inspiration** throughout (sidebars, panels, connectors)
- **Smooth parallax** on background elements
- **Pulse animations** on success state icon

## 🎨 Color System

Defined as CSS variables in `index.css`:
- `--color-parchment: #faf7f2` (main background)
- `--color-cream: #f5ede3` (card backgrounds)
- `--color-sepia: #d4a574` (primary accent)
- `--color-ink: #1a1410` (text/darkest)
- `--color-espresso: #2d1f14`
- `--color-muted-gold: #8b6914` (hover accent)

## 📱 Responsive Design

Fully responsive breakpoints:
- **Desktop**: Full multi-column layouts
- **Tablet (1024px)**: Adjusted grid columns
- **Mobile (768px)**: Single column, optimized spacing
- **Small mobile (480px)**: Compressed typography, touch-friendly buttons

## 🚀 Getting Started

### Installation

```bash
npm install
```

### Development Server

```bash
npm run dev
```

Visit `http://localhost:5173/` to view the site.

### Build for Production

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

## 🔧 Customization

### Colors
Edit CSS variables in `src/index.css` under `:root`.

### Typography
Update font imports and font-family variables:
- `--font-serif` — Playfair Display (headings)
- `--font-body` — Lora (body text)

### Animations
Framer Motion variants are defined in each component. Adjust:
- `duration` - animation length in seconds
- `delay` - stagger timing
- `ease` - easing function

### Spacing & Sizing
Modify `--space-*` and `--font-size-*` variables in `index.css`.

## 📦 Dependencies

- `react` — UI framework
- `framer-motion` — Animations and interactions
- `lucide-react` — Icon library
- `vite` — Build tool

## 🎬 Motion Philosophy

All animations are:
- ✨ **Smooth & refined** — No jarring jumps
- 🎯 **Purposeful** — Enhance UX, not distract
- ⚡ **Performance-conscious** — GPU-accelerated transforms
- 🎭 **Cinematic** — Inspired by film principles, not tech demos

## 📖 Typography

- **Headings**: Playfair Display 600/700 weight
- **Body**: Lora 400 weight, 1.6 line-height
- **Small**: 0.95rem for metadata, tags
- **Scale**: Canvas-aware with `clamp()` for fluid sizing

## 🎯 UX Priorities

1. **Excellent readability** — Generous line-height and contrast
2. **Immersive scrolling** — Reveal animations keep engagement high
3. **Clear hierarchy** — Typography and spacing tell the story
4. **Premium feel** — Details matter (shadows, borders, gradients)
5. **Accessibility** — Semantic HTML, color contrast, readable fonts

## 🔗 Contact Form

The contact form is **frontend-only**:
- No backend integration
- Form submission shows an animated success state
- Displays user's name and email in confirmation
- Auto-resets after 3 seconds

## 📄 License

Frontend-only experience for Maventhoria. All design and code © 2024.

---

**Where Every Story Finds Its Home** 📖✨
