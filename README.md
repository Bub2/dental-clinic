# 🦷 DentalCare Pro — Professional Dental Clinic Website

A full-stack dental clinic website built with **React 19**, **Vite 7**, **Express**, and **SQLite**. It includes a public-facing site, booking and contact flows, and a private admin dashboard at `/admin`.

---

## ✨ Features

### Public-Facing
- **Hero Section** — Full-screen gradient hero with trust badges, statistics, and dual CTAs
- **Services** — 8 dental services with icons, pricing, and duration
- **About** — Clinic story, feature highlights, and team member profiles
- **Gallery** — Filterable image gallery by category (Facility / Before & After / Treatment)
- **Testimonials** — 6 patient reviews with star ratings and trust indicators
- **FAQ** — Expandable accordion with 6 common questions
- **Contact** — Full contact info, working hours, and a validated contact form
- **WhatsApp Button** — Floating chat button linking to WhatsApp

### Booking System
- Multi-field appointment form with full validation
- Service selection, date picker, and time slot picker
- Confirmation screen with appointment summary
- Data persisted through API to SQLite (`clinic.db`)

### Admin Dashboard
- Auth-protected via backend JWT (`POST /api/auth/login`)
- Appointment statistics cards
- Filter by status (Pending / Confirmed / Completed / Cancelled)
- Status update and delete operations
- Responsive data table layout

### UX & Accessibility
- Scroll-triggered reveal animations (IntersectionObserver)
- Staggered card entrance animations
- Skip-to-content navigation link
- ARIA labels on all interactive elements
- Focus-visible outline styling
- Mobile-first responsive design
- Custom scrollbar styling
- Smooth scroll between sections

---

## 🛠 Tech Stack

| Category       | Technology                         |
| -------------- | ---------------------------------- |
| Framework      | React 19.2                         |
| Build Tool     | Vite 7.2                           |
| Styling        | Tailwind CSS 4.1 (with `@theme`)   |
| Language       | TypeScript 5.9                     |
| Utilities      | clsx + tailwind-merge              |
| Icons          | Inline SVG (zero dependencies)     |
| Backend API    | Express 5 + better-sqlite3         |
| Database       | SQLite (`clinic.db`)               |
| Output         | Single HTML file (vite-plugin-singlefile) |

---

## 📁 Project Structure

```
dentalcare-pro/
├── index.html                          # Entry HTML with SEO meta tags
├── vite.config.ts                      # Vite + Tailwind + SingleFile config
├── package.json
│
├── src/
│   ├── main.tsx                        # React DOM entry point
│   ├── App.tsx                         # Root component & page router
│   ├── index.css                       # Design system (theme, animations)
│   │
│   ├── types/
│   │   └── index.ts                    # All TypeScript interfaces/types
│   │
│   ├── data/
│   │   └── clinicData.ts               # Static data (services, team, FAQs, etc.)
│   │
│   ├── hooks/
│   │   └── useScrollReveal.ts          # IntersectionObserver scroll animation hook
│   │
│   ├── services/
│   │   └── appointmentService.ts       # Data layer (localStorage → future API)
│   │
│   ├── utils/
│   │   └── cn.ts                       # Tailwind class merge utility
│   │
│   └── components/
│       ├── WhatsAppButton.tsx           # Floating WhatsApp CTA
│       │
│       ├── layout/
│       │   ├── Navbar.tsx              # Sticky header with mobile menu
│       │   └── Footer.tsx              # 4-column footer with social links
│       │
│       ├── sections/                   # Homepage sections
│       │   ├── Hero.tsx
│       │   ├── Services.tsx
│       │   ├── About.tsx
│       │   ├── Gallery.tsx
│       │   ├── Testimonials.tsx
│       │   ├── FAQ.tsx
│       │   └── Contact.tsx
│       │
│       └── pages/                      # Full-page routes
│           ├── BookingPage.tsx
│           └── AdminPage.tsx
│
├── docs/                               # Documentation
│   ├── FRONTEND_ARCHITECTURE.md
│   ├── UI_GUIDELINES.md
│   ├── API_CONTRACT.md
│   └── COMPONENT_DOCUMENTATION.md
│
└── dist/                               # Build output
    └── index.html                      # Single-file production build
```

---

## 🚀 Getting Started

### Prerequisites
- Node.js 18+
- npm 9+

### Installation
```bash
npm install
```

This also installs the Playwright Chromium browser used by E2E tests.

### Development
```bash
npm run dev        # Start dev server at http://localhost:5173
```

### Production Build
```bash
npm run build      # Outputs dist/index.html (single file)
npm run preview    # Preview the production build
```

---

## 🔐 Admin Access

- Admin URL: `/admin` (not linked publicly in the UI)
- Login endpoint: `POST /api/auth/login`
- Credentials are environment-driven:
  - `ADMIN_EMAIL`
  - `ADMIN_PASSWORD`

### Current default credentials (if env values are not overridden)

- Email: `admin@afyadental.co.ke`
- Password: `ChangeMe123!`

For safety, set `ADMIN_EMAIL` and `ADMIN_PASSWORD` in your `.env` and avoid using defaults.

## 🔌 Current Backend Status

Backend is already implemented and live in this project:

1. **API server** — `server/index.js` (Express)
2. **Database** — `server/db.js` using SQLite (`clinic.db`)
3. **Auth** — JWT login (`server/auth.js`)
4. **Data layer** — frontend consumes API via `src/services/appointmentService.ts`
5. **Config validation** — `server/config.js` enforces stronger production env rules

See `docs/API_CONTRACT.md` for current endpoints and payloads.

---

## 📄 Documentation

| Document | Description |
| -------- | ----------- |
| [FRONTEND_ARCHITECTURE.md](docs/FRONTEND_ARCHITECTURE.md) | Component hierarchy, state management, data flow |
| [UI_GUIDELINES.md](docs/UI_GUIDELINES.md) | Design system: colors, typography, spacing, components |
| [API_CONTRACT.md](docs/API_CONTRACT.md) | Expected API endpoints, request/response formats |
| [COMPONENT_DOCUMENTATION.md](docs/COMPONENT_DOCUMENTATION.md) | All components with props, usage examples |

---

## 📜 License

This project is provided as-is for educational and portfolio purposes.
