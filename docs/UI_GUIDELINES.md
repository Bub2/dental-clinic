# UI Guidelines — DentalCare Pro

## Design Philosophy

**Clean, trustworthy, and modern.** The design conveys professionalism and comfort — the two most important qualities patients look for in a dental clinic. The visual language uses calming teal tones, generous whitespace, and smooth animations to create a reassuring experience.

---

## Color Palette

### Primary — Teal (Trust, Health, Calm)
| Token | Hex | Usage |
|-------|-----|-------|
| `teal-50` | `#f0fdfa` | Section backgrounds, hover states |
| `teal-100` | `#ccfbf1` | Badges, feature icons, subtle backgrounds |
| `teal-200` | `#99f6e4` | Gallery gradients |
| `teal-300` | `#5eead4` | Hero accent text gradient end |
| `teal-400` | `#2dd4bf` | Hero accent text gradient start, contact icons |
| `teal-500` | `#14b8a6` | Primary buttons, CTA backgrounds |
| `teal-600` | `#0d9488` | Primary buttons (gradient end), links, scrollbar |
| `teal-700` | `#0f766e` | Hover states, scrollbar hover |
| `teal-800` | `#115e59` | — |
| `teal-900` | `#134e4a` | Dark sections |
| `teal-950` | `#042f2e` | Hero gradient mid-point |

### Accent — Coral (Urgency, Warmth)
| Token | Hex | Usage |
|-------|-----|-------|
| `coral-400` | `#ff6b6b` | Emergency highlights |
| `coral-500` | `#f87171` | Error states, emergency card |
| `coral-600` | `#ef4444` | Destructive actions |

### Neutrals
| Token | Usage |
|-------|-------|
| `gray-50` | Page backgrounds, card backgrounds |
| `gray-100` | Inactive buttons, dividers |
| `gray-200` | Input borders |
| `gray-400` | Placeholder text, secondary text |
| `gray-500` | Muted text |
| `gray-600` | Body text |
| `gray-700` | Strong text |
| `gray-800` | Dark card backgrounds |
| `gray-900` | Headings, dark sections, footer |

### Semantic
| Color | Usage |
|-------|-------|
| `green-100/600` | Success states (booking confirmed) |
| `yellow-100/400` | Star ratings, pending status |
| `blue-100/700` | Confirmed status |
| `red-50/800` | Error states, cancelled status, emergency |

---

## Typography

### Font Families
- **Sans-serif**: `Inter` — All body text, buttons, labels
- **Serif**: `Playfair Display` — Reserved for decorative headings (currently used via `.font-serif` class)

### Font Scale
| Element | Size | Weight | Class |
|---------|------|--------|-------|
| Hero heading | 6xl (60px) | Bold (700) | `text-6xl font-bold` |
| Section heading | 4xl-5xl | Bold (700) | `text-4xl lg:text-5xl font-bold` |
| Card heading | lg (18px) | Semibold (600) | `text-lg font-semibold` |
| Body text | base-lg | Normal (400) | `text-lg text-gray-600` |
| Small text | sm (14px) | Medium (500) | `text-sm font-medium` |
| Caption | xs (12px) | Normal (400) | `text-xs text-gray-400` |

---

## Spacing System

Tailwind's default spacing scale is used consistently:
- **Section padding**: `py-24` (96px vertical)
- **Container max-width**: `max-w-7xl` (1280px)
- **Container padding**: `px-4 sm:px-6 lg:px-8`
- **Grid gaps**: `gap-4` (cards), `gap-6` (sections), `gap-8` (large), `gap-16` (two-column layouts)
- **Card padding**: `p-6`
- **Button padding**: `px-6 py-3` (standard), `px-8 py-4` (large)

---

## Component Patterns

### Buttons

**Primary CTA** (Gradient, rounded-full):
```html
<button class="bg-gradient-to-r from-teal-500 to-teal-600 text-white px-8 py-4 
  rounded-full text-lg font-semibold shadow-lg shadow-teal-500/30 
  hover:shadow-xl transition-all btn-hover-lift">
  Book Appointment
</button>
```

**Secondary** (Glass/outline):
```html
<button class="bg-white/10 backdrop-blur-sm text-white px-8 py-4 
  rounded-full text-lg font-semibold border border-white/20 
  hover:bg-white/20 transition-all">
  Call Now
</button>
```

**Tertiary** (Text-only):
```html
<button class="text-gray-500 hover:text-gray-700 text-sm transition-colors">
  Back to Home
</button>
```

### Cards

**Standard card** (white bg, rounded corners, hover lift):
```html
<div class="bg-white rounded-2xl p-6 shadow-sm hover:shadow-xl 
  transition-all duration-300 card-hover group">
  ...
</div>
```

### Section Headers

**Consistent pattern for every section:**
```html
<span class="inline-block bg-teal-100 text-teal-700 px-4 py-1 
  rounded-full text-sm font-medium mb-4">
  Section Label
</span>
<h2 class="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
  Section Title
</h2>
<p class="text-lg text-gray-600 max-w-2xl mx-auto">
  Section description text.
</p>
```

### Form Inputs
```html
<label class="block text-sm font-medium text-gray-700 mb-2">Label *</label>
<input class="w-full px-4 py-3 rounded-xl border border-gray-200 
  focus:ring-2 focus:ring-teal-500 focus:border-transparent transition-all" />
<p class="text-red-500 text-xs mt-1">Error message</p>
```

---

## Animations

### Entrance Animations
| Class | Effect | Duration |
|-------|--------|----------|
| `.animate-fade-in` | Fade up from 20px | 0.6s |
| `.animate-fade-in-left` | Fade in from left 30px | 0.6s |
| `.animate-fade-in-right` | Fade in from right 30px | 0.6s |
| `.animate-slide-in` | Slide in from left 20px | 0.6s |

### Scroll Reveal
| Class | Effect |
|-------|--------|
| `.reveal` | Fade up on scroll (via IntersectionObserver) |
| `.reveal-left` | Slide in from left on scroll |
| `.reveal-right` | Slide in from right on scroll |
| `.reveal-stagger` | Children animate in sequence with staggered delays |

### Continuous Animations
| Class | Effect |
|-------|--------|
| `.animate-bounce` | Tailwind bounce (scroll indicator) |
| `.animate-float` | Gentle up/down float (WhatsApp button) |
| `.animate-pulse-gentle` | Subtle scale pulse |

### Interactive Effects
| Class | Effect |
|-------|--------|
| `.btn-hover-lift` | Translate up 2px + shadow on hover |
| `.card-hover` | Translate up 5px + enhanced shadow on hover |
| `.glass` | Glassmorphism (blur + transparency + border) |

---

## Responsive Breakpoints

Follows Tailwind's default breakpoints with mobile-first approach:
| Breakpoint | Min Width | Key Changes |
|------------|-----------|-------------|
| Default | 0px | Single column, stacked layout |
| `sm` | 640px | 2-column grids, side-by-side form fields |
| `md` | 768px | 2-3 column grids, desktop nav hidden |
| `lg` | 1024px | Full desktop layout, desktop nav visible, hero stats |
| `xl` | 1280px | Max container width reached |

---

## Accessibility Requirements

1. **Focus states** — All interactive elements have `:focus-visible` outline (teal-500)
2. **Skip navigation** — "Skip to main content" link at top of page
3. **ARIA labels** — On navigation, buttons, and decorative elements
4. **Semantic HTML** — `<main>`, `<nav>`, `<section>`, `<article>`, `<footer>`
5. **Color contrast** — All text passes WCAG AA contrast ratios
6. **Keyboard navigation** — All functionality accessible via keyboard
7. **Screen reader** — Decorative elements marked `aria-hidden="true"`
8. **Form labels** — All inputs have associated `<label>` elements with `htmlFor`
9. **Error messages** — Form errors use `role="alert"`

---

## Icon System

All icons are **inline SVGs** with consistent sizing:
- Navigation/action icons: `w-5 h-5` or `w-6 h-6`
- Feature/service icons: `w-7 h-7`
- Decorative/large icons: `w-8 h-8` to `w-16 h-16`
- Stroke width: `strokeWidth={2}` (standard), `strokeWidth={1.5}` (large)
