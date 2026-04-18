# Component Documentation — DentalCare Pro

Complete reference for all React components, their props, and usage patterns.

---

## Table of Contents

1. [Layout Components](#1-layout-components)
2. [Section Components](#2-section-components)
3. [Page Components](#3-page-components)
4. [Utility Components](#4-utility-components)
5. [Custom Hooks](#5-custom-hooks)

---

## 1. Layout Components

### `Navbar`

**Path:** `src/components/layout/Navbar.tsx`

Sticky navigation header with transparent-to-solid scroll effect and responsive mobile menu.

| Prop | Type | Required | Description |
|------|------|----------|-------------|
| `currentPage` | `PageId` | ✅ | Active page identifier |
| `setCurrentPage` | `(page: PageId) => void` | ✅ | Page navigation callback |

**Features:**
- Transparent background → white background on scroll (20px threshold)
- Desktop nav links with smooth scroll to sections
- Mobile hamburger menu with slide-in panel
- "Book Appointment" CTA button
- Logo click returns to home
- Escape key closes mobile menu

**Usage:**
```tsx
<Navbar currentPage={currentPage} setCurrentPage={setCurrentPage} />
```

---

### `Footer`

**Path:** `src/components/layout/Footer.tsx`

4-column responsive footer with quick links, services, contact info, and social links.

| Prop | Type | Required | Description |
|------|------|----------|-------------|
| `setCurrentPage` | `(page: PageId) => void` | ✅ | Page navigation callback |

**Features:**
- Logo and clinic description
- Social media links (Facebook, Instagram, Twitter)
- Quick links with smooth scroll navigation
- Service links
- Contact information with icons
- Privacy/Terms links
- Copyright with dynamic year

**Usage:**
```tsx
<Footer setCurrentPage={setCurrentPage} />
```

---

## 2. Section Components

All section components are used in the home page and share the same pattern:
- Wrapped in `<section>` with an `id` attribute for anchor navigation
- Include a standard section header (badge + title + description)
- Use `useScrollReveal()` hook for entrance animations

---

### `Hero`

**Path:** `src/components/sections/Hero.tsx`

Full-screen hero section with gradient background, CTAs, trust badges, and stats.

| Prop | Type | Required | Description |
|------|------|----------|-------------|
| `setCurrentPage` | `(page: PageId) => void` | ✅ | Navigation to booking page |

**Features:**
- CSS gradient background with decorative blur circles
- Trust badge ("Trusted by 10,000+ Happy Patients")
- Gradient text headline
- "Book Appointment" and "Call Now" CTAs
- Trust badges (Licensed, 15+ Years, Expert Team)
- Stats cards grid (desktop only)
- Animated scroll indicator

---

### `Services`

**Path:** `src/components/sections/Services.tsx`

8-service card grid with icons, pricing, and hover effects.

| Prop | Type | Required | Description |
|------|------|----------|-------------|
| `setCurrentPage` | `(page: PageId) => void` | ✅ | Navigation to booking page |

**Features:**
- 4-column responsive grid (4 → 2 → 1)
- Icon color transition on hover (teal outline → white on teal)
- Price and duration in card footer
- "Schedule Your Visit" CTA
- Staggered entrance animations

---

### `About`

**Path:** `src/components/sections/About.tsx`

Two-part section: clinic introduction and team profiles.

| Prop | Type | Required | Description |
|------|------|----------|-------------|

**Features:**
- Custom SVG clinic illustration
- Floating "15+ Years Experience" stats card
- Feature checklist (6 items in 2 columns)
- Team cards with gradient avatar initials
- Scroll reveal on both sections

---

### `Gallery`

**Path:** `src/components/sections/Gallery.tsx`

Filterable image grid with category tabs and hover overlays.

| Prop | Type | Required | Description |
|------|------|----------|-------------|

**Features:**
- Category filter tabs (All, Facility, Before & After, Treatment)
- Gradient placeholder cards with category-appropriate icons
- First card spans 2×2 grid cells (in "All" view)
- Hover overlay with title and description
- Scale animation on hover

**State:**
- `activeCategory: string` — Currently selected filter

---

### `Testimonials`

**Path:** `src/components/sections/Testimonials.tsx`

Patient review cards with star ratings and trust indicators.

| Prop | Type | Required | Description |
|------|------|----------|-------------|

**Features:**
- 3-column responsive grid
- 5-star rating display
- Quotation mark decoration
- Gradient avatar with initials
- Trust indicators bar (4.9 Google rating, 10K+ patients, 15+ years)
- Card hover lift effect

---

### `FAQ`

**Path:** `src/components/sections/FAQ.tsx`

Expandable accordion with common questions.

| Prop | Type | Required | Description |
|------|------|----------|-------------|

**Features:**
- 6 question/answer pairs
- Single-item expansion (clicking one closes the previous)
- Chevron rotation animation
- Smooth max-height transition
- ARIA `expanded` and `controls` attributes
- "Still Have Questions?" CTA card with phone link

**State:**
- `openId: number | null` — Currently expanded FAQ item

---

### `Contact`

**Path:** `src/components/sections/Contact.tsx`

Contact information and validated contact form.

| Prop | Type | Required | Description |
|------|------|----------|-------------|
| `setCurrentPage` | `(page: PageId) => void` | ✅ | Navigation to booking page |

**Features:**
- Contact info cards (address, phone, email, hours)
- Validated contact form (name, email, phone, subject, message)
- Success message with auto-dismiss (5 seconds)
- Subject dropdown with predefined options
- "Ready to Book?" CTA card
- Dark theme (gray-900 background)

**State:**
- `formData: ContactFormData` — Form field values
- `errors: FormErrors` — Validation error messages
- `isSubmitted: boolean` — Success state

**Validation Rules:**
- Name: Required
- Email: Required + valid format
- Message: Required
- Phone: Optional
- Subject: Optional

---

## 3. Page Components

### `BookingPage`

**Path:** `src/components/pages/BookingPage.tsx`

Full appointment booking form with validation and confirmation.

| Prop | Type | Required | Description |
|------|------|----------|-------------|
| `setCurrentPage` | `(page: PageId) => void` | ✅ | Navigation callback |

**Features:**
- "Back to Home" link
- 2-column layout (form + sidebar)
- Personal info fields (name, email, phone)
- Service dropdown (populated from data)
- Date picker (min: today)
- Time slot dropdown (10 slots)
- Additional notes textarea
- Full form validation
- Confirmation screen with appointment summary
- Sidebar: help card, working hours, emergency card
- Data persisted via `appointmentService.createAppointment()`

**State:**
- `formData: BookingFormData` — All form fields
- `errors: FormErrors` — Field-level validation errors
- `isSubmitted: boolean` — Shows confirmation view

**Validation Rules:**
- Name: Required
- Email: Required + valid format
- Phone: Required
- Service: Required
- Date: Required
- Time: Required
- Notes: Optional

---

### `AdminPage`

**Path:** `src/components/pages/AdminPage.tsx`

Password-protected admin dashboard for managing appointments.

| Prop | Type | Required | Description |
|------|------|----------|-------------|
| `setCurrentPage` | `(page: PageId) => void` | ✅ | Navigation callback |

**Features:**
- Login screen with password input (demo: `admin123`)
- Statistics cards (Total, Pending, Confirmed, Completed, Cancelled)
- Filter tabs by appointment status
- Appointment list with:
  - Patient info (name, email, phone)
  - Service name lookup
  - Date and time
  - Status badge (color-coded)
  - Action buttons (Confirm, Complete, Cancel, Delete)
- Empty state for no results
- Logout button
- Uses `appointmentService` for all data operations

**State:**
- `appointments: Appointment[]` — All loaded appointments
- `filter: AdminFilter` — Active status filter
- `isAuthenticated: boolean` — Login state
- `password: string` — Login input
- `error: string` — Login error message

---

## 4. Utility Components

### `WhatsAppButton`

**Path:** `src/components/WhatsAppButton.tsx`

Floating action button linked to WhatsApp.

| Prop | Type | Required | Description |
|------|------|----------|-------------|

**Features:**
- Fixed position: bottom-right corner
- Green circular button with WhatsApp icon
- Pre-filled message on click
- Float animation (up/down)
- Scale-up on hover

---

## 5. Custom Hooks

### `useScrollReveal`

**Path:** `src/hooks/useScrollReveal.ts`

IntersectionObserver-based scroll reveal animation hook.

**Parameters:**
| Param | Type | Default | Description |
|-------|------|---------|-------------|
| `threshold` | `number` | `0.15` | Visibility threshold (0-1) |

**Returns:**
| Property | Type | Description |
|----------|------|-------------|
| `ref` | `RefObject<HTMLDivElement>` | Attach to the target element |
| `isVisible` | `boolean` | True once element enters viewport |

**Usage:**
```tsx
const { ref, isVisible } = useScrollReveal(0.1);

return (
  <div ref={ref} className={`reveal ${isVisible ? 'visible' : ''}`}>
    Content fades in on scroll
  </div>
);
```

**CSS classes used with this hook:**
- `.reveal` / `.reveal.visible` — Fade up
- `.reveal-left` / `.reveal-left.visible` — Slide from left
- `.reveal-right` / `.reveal-right.visible` — Slide from right
- `.reveal-stagger` / `.reveal-stagger.visible` — Staggered children

**Note:** The observer disconnects after first intersection (animates only once).

---

## Utility Functions

### `cn()` — Class Name Merger

**Path:** `src/utils/cn.ts`

Combines `clsx` and `tailwind-merge` for safe conditional class composition.

```tsx
import { cn } from '@/utils/cn';

cn('px-4 py-2', isActive && 'bg-teal-600 text-white', className);
// Handles conflicts: cn('px-4 px-8') → 'px-8'
```

---

## Service Layer

### `appointmentService`

**Path:** `src/services/appointmentService.ts`

Data access layer for appointments. Currently uses localStorage; annotated for API migration.

| Function | Returns | API Equivalent |
|----------|---------|----------------|
| `getAppointments()` | `Appointment[]` | `GET /api/appointments` |
| `createAppointment(data)` | `Appointment` | `POST /api/appointments` |
| `updateAppointmentStatus(id, status)` | `Appointment \| null` | `PATCH /api/appointments/:id/status` |
| `deleteAppointment(id)` | `boolean` | `DELETE /api/appointments/:id` |
| `getAppointmentsByStatus(status)` | `Appointment[]` | `GET /api/appointments?status=x` |
| `getAppointmentStats()` | `AdminStats` | `GET /api/appointments/stats` |
