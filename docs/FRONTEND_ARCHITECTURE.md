# Frontend Architecture

## Overview

DentalCare Pro follows a **component-driven architecture** with clear separation of concerns. The application is a single-page application (SPA) using React with client-side page management (no router library required for the current scope).

---

## Component Hierarchy

```
App
├── Navbar                    [Layout — sticky header]
├── <Page Content>
│   ├── HomePage (default)
│   │   ├── Hero              [Section — full-screen landing]
│   │   ├── Services          [Section — service cards grid]
│   │   ├── About             [Section — clinic info + team]
│   │   ├── Gallery           [Section — filterable image grid]
│   │   ├── Testimonials      [Section — review cards]
│   │   ├── FAQ               [Section — accordion]
│   │   └── Contact           [Section — info + contact form]
│   │
│   ├── BookingPage           [Page — appointment booking form]
│   └── AdminPage             [Page — dashboard + appointment list]
│
├── Footer                    [Layout — 4-column footer]
└── WhatsAppButton            [Floating CTA]
```

---

## State Management

### Approach: **React `useState` + Props**

The application's state complexity does not warrant Redux or Context API. State is managed at two levels:

#### 1. Application-Level State (App.tsx)
```
currentPage: PageId  →  Controls which page is rendered ('home' | 'booking' | 'admin')
```
Passed down via `setCurrentPage` prop to all components that need navigation.

#### 2. Component-Level State
Each component manages its own local state:
- **Navbar** → `isScrolled`, `isMobileMenuOpen`
- **Gallery** → `activeCategory`
- **FAQ** → `openId` (currently open accordion item)
- **Contact** → `formData`, `errors`, `isSubmitted`
- **BookingPage** → `formData`, `errors`, `isSubmitted`
- **AdminPage** → `appointments`, `filter`, `isAuthenticated`, `password`

### When to Upgrade
If the app grows to include:
- User authentication state
- Shopping cart / treatment plans
- Multi-step wizards with shared state
- Real-time notifications

Then introduce **React Context** for auth/user state and **Zustand** or **TanStack Query** for server state.

---

## Data Flow

```
                    ┌──────────────┐
                    │  clinicData  │  ← Static data (services, team, FAQs)
                    └──────┬───────┘
                           │ import
                           ▼
┌─────────┐    props    ┌──────┐    props    ┌────────────┐
│  Navbar  │ ◄───────── │  App │ ──────────► │  Sections  │
└─────────┘             └──┬───┘             └────────────┘
                           │ props
                           ▼
                    ┌──────────────┐
                    │ BookingPage  │
                    │  AdminPage   │
                    └──────┬───────┘
                           │ read/write
                           ▼
                    ┌──────────────────────┐
                    │ appointmentService   │  ← Data layer
                    │  (localStorage now,  │
                    │   API in future)     │
                    └──────────────────────┘
```

### Data Sources
| Source | Type | Used By |
|--------|------|---------|
| `clinicData.ts` | Static import | All sections, booking form |
| `appointmentService.ts` | Runtime (localStorage) | BookingPage, AdminPage |
| `useScrollReveal` hook | Runtime (IntersectionObserver) | Section components |

---

## Routing Strategy

### Current: State-based Navigation
```tsx
const [currentPage, setCurrentPage] = useState<PageId>('home');
// Renders different content based on currentPage value
```

### Future: React Router
When the application needs:
- URL-based navigation (deep linking)
- Browser back/forward support
- SEO-friendly routes

Upgrade path:
```
/           → HomePage
/booking    → BookingPage
/admin      → AdminPage
/services   → ServicesPage (potential future page)
```

---

## File Organization Principles

1. **Types** → `src/types/index.ts` — Single source of truth for all interfaces
2. **Data** → `src/data/` — Static mock data, easy to swap with API calls
3. **Services** → `src/services/` — Data access layer with clear API annotations
4. **Hooks** → `src/hooks/` — Reusable stateful logic
5. **Components** → Organized by purpose:
   - `layout/` — Structural components (Navbar, Footer)
   - `sections/` — Homepage content sections
   - `pages/` — Full-page views
6. **Utils** → `src/utils/` — Pure utility functions

---

## Performance Considerations

- **Single-file build** — `vite-plugin-singlefile` inlines all assets for zero HTTP requests
- **Scroll animations** — IntersectionObserver-based (no scroll event listeners)
- **SVG icons** — Inline SVG (no icon library overhead)
- **CSS** — Tailwind CSS with tree-shaking (only used classes in output)
- **No external images** — CSS gradients and inline SVGs for all visuals
- **Lazy loading** — Not needed currently (single-page with all sections), but can be added with `React.lazy()` for pages if code-splitting is needed
