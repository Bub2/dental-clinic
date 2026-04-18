# API Contract — DentalCare Pro

> **Status**: Implemented in-project (Express + SQLite)  
> **Base URL (local dev)**: `http://localhost:4000/api`  
> **Auth**: JWT Bearer token for admin endpoints

This document describes the API currently used by the frontend in `src/services/appointmentService.ts`.

---

## Standard Response Wrapper

All API responses follow this structure:

```json
{
  "success": true,
  "data": { ... },
  "message": "Operation completed successfully"
}
```

Error response:
```json
{
  "success": false,
  "data": null,
  "message": "Validation failed",
  "errors": {
    "email": ["Email is required", "Must be a valid email address"],
    "date": ["Date must be in the future"]
  }
}
```

---

## 1. Appointments

### 1.1 Create Appointment

```
POST /api/appointments
```

**Request Body:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "phone": "+1 (555) 123-4567",
  "serviceId": 2,
  "date": "2026-02-15",
  "time": "10:00 AM",
  "notes": "First visit, slight tooth sensitivity"
}
```

**Response (201 Created):**
```json
{
  "success": true,
  "data": {
    "id": "APT-1737820800000-abc12",
    "name": "John Doe",
    "email": "john@example.com",
    "phone": "+1 (555) 123-4567",
    "service": "2",
    "date": "2026-02-15",
    "time": "10:00 AM",
    "notes": "First visit, slight tooth sensitivity",
    "status": "pending",
    "createdAt": "2026-01-25T14:00:00.000Z"
  },
  "message": "Appointment created successfully"
}
```

**Frontend integration point:**
```typescript
// src/services/appointmentService.ts → createAppointment()
```

---

### 1.2 Get All Appointments (Admin)

```
GET /api/appointments
```

**Query Parameters:**
| Param | Type | Description |
|-------|------|-------------|
| `status` | string | Filter by status: `pending`, `confirmed`, `completed`, `cancelled` |
| `page` | number | Page number (default: 1) |
| `limit` | number | Items per page (default: 20) |
| `sort` | string | Sort field (default: `-createdAt`) |

**Response (200 OK):**
```json
{
  "success": true,
  "data": [
    {
      "id": "APT-1737820800000-abc12",
      "name": "John Doe",
      "email": "john@example.com",
      "phone": "+1 (555) 123-4567",
      "service": "2",
      "date": "2026-02-15",
      "time": "10:00 AM",
      "notes": "First visit",
      "status": "pending",
      "createdAt": "2026-01-25T14:00:00.000Z"
    }
  ],
  "pagination": {
    "page": 1,
    "limit": 20,
    "total": 45,
    "totalPages": 3
  }
}
```

**Auth Required:** Yes (Admin JWT)

**Frontend integration point:**
```typescript
// src/services/appointmentService.ts → getAppointments()
```

---

### 1.3 Update Appointment Status (Admin)

```
PATCH /api/appointments/:id/status
```

**Request Body:**
```json
{
  "status": "confirmed"
}
```

**Response (200 OK):**
```json
{
  "success": true,
  "data": {
    "id": "APT-1737820800000-abc12",
    "status": "confirmed",
    "updatedAt": "2026-01-26T10:00:00.000Z"
  },
  "message": "Appointment status updated"
}
```

**Auth Required:** Yes (Admin JWT)

**Frontend integration point:**
```typescript
// src/services/appointmentService.ts → updateAppointmentStatus()
```

---

### 1.4 Delete Appointment (Admin)

```
DELETE /api/appointments/:id
```

**Response (200 OK):**
```json
{
  "success": true,
  "data": null,
  "message": "Appointment deleted successfully"
}
```

**Auth Required:** Yes (Admin JWT)

**Frontend integration point:**
```typescript
// src/services/appointmentService.ts → deleteAppointment()
```

---

### 1.5 Get Appointment Statistics (Admin)

```
GET /api/appointments/stats
```

**Response (200 OK):**
```json
{
  "success": true,
  "data": {
    "total": 152,
    "pending": 12,
    "confirmed": 8,
    "completed": 125,
    "cancelled": 7
  }
}
```

**Auth Required:** Yes (Admin JWT)

**Frontend integration point:**
```typescript
// src/services/appointmentService.ts → getAppointmentStats()
```

---

## 2. Contact Messages

### 2.1 Submit Contact Form

```
POST /api/contact
```

**Request Body:**
```json
{
  "name": "Jane Smith",
  "email": "jane@example.com",
  "phone": "+1 (555) 987-6543",
  "subject": "insurance",
  "message": "Do you accept Blue Cross Blue Shield insurance?"
}
```

**Response (201 Created):**
```json
{
  "success": true,
  "data": {
    "id": "MSG-1737820800000",
    "createdAt": "2026-01-25T14:00:00.000Z"
  },
  "message": "Message sent successfully. We'll respond within 24 hours."
}
```

**Frontend integration point:**
```typescript
// src/components/sections/Contact.tsx → handleSubmit()
```

---

## 3. Authentication

### 3.1 Admin Login

```
POST /api/auth/login
```

**Request Body:**
```json
{
  "email": "admin@afyadental.co.ke",
  "password": "ChangeMe123!"
}
```

> Credentials are controlled by environment variables (`ADMIN_EMAIL`, `ADMIN_PASSWORD`).
> The values above are development defaults when env values are not provided.

**Response (200 OK):**
```json
{
  "success": true,
  "data": {
    "token": "eyJhbGciOiJIUzI1NiIs...",
    "expiresIn": 86400,
    "user": {
      "id": "USR-001",
      "name": "Admin",
      "role": "admin"
    }
  }
}
```

**Frontend integration point:**
```typescript
// src/components/pages/AdminPage.tsx → handleLogin()
```

---

## 4. Services (Optional — currently static)

### 4.1 Get All Services

```
GET /api/services
```

**Response (200 OK):**
```json
{
  "success": true,
  "data": [
    {
      "id": 1,
      "title": "General Dentistry",
      "description": "Comprehensive dental exams...",
      "icon": "stethoscope",
      "price": "From $99",
      "duration": "30-60 min",
      "isActive": true
    }
  ]
}
```

**Frontend integration point:**
```typescript
// src/data/clinicData.ts → services array
```

---

## 5. Available Time Slots (Optional)

### 5.1 Get Available Slots for a Date

```
GET /api/appointments/available-slots?date=2026-02-15&serviceId=2
```

**Response (200 OK):**
```json
{
  "success": true,
  "data": {
    "date": "2026-02-15",
    "slots": [
      { "time": "8:00 AM", "available": true },
      { "time": "9:00 AM", "available": false },
      { "time": "10:00 AM", "available": true },
      { "time": "11:00 AM", "available": true },
      { "time": "2:00 PM", "available": true },
      { "time": "3:00 PM", "available": false }
    ]
  }
}
```

---

## Data Models (Conceptual)

### Appointment
| Field | Type | Required | Description |
|-------|------|----------|-------------|
| id | string (UUID) | auto | Unique identifier |
| name | string | yes | Patient full name |
| email | string (email) | yes | Patient email |
| phone | string | yes | Patient phone |
| serviceId | number (FK) | yes | References Service.id |
| date | date (ISO) | yes | Appointment date |
| time | string | yes | Time slot (e.g., "10:00 AM") |
| notes | text | no | Additional notes |
| status | enum | auto | pending → confirmed → completed / cancelled |
| createdAt | datetime | auto | Record creation timestamp |
| updatedAt | datetime | auto | Last update timestamp |

### Service
| Field | Type | Required | Description |
|-------|------|----------|-------------|
| id | number | auto | Unique identifier |
| title | string | yes | Service name |
| description | text | yes | Service description |
| icon | string | yes | Icon identifier |
| price | string | yes | Display price (e.g., "From $99") |
| duration | string | yes | Duration estimate |
| isActive | boolean | auto | Soft delete / visibility toggle |

### ContactMessage
| Field | Type | Required | Description |
|-------|------|----------|-------------|
| id | string (UUID) | auto | Unique identifier |
| name | string | yes | Sender name |
| email | string (email) | yes | Sender email |
| phone | string | no | Sender phone |
| subject | string | no | Message category |
| message | text | yes | Message body |
| isRead | boolean | auto | Admin read status |
| createdAt | datetime | auto | Submission timestamp |

### User (Admin)
| Field | Type | Required | Description |
|-------|------|----------|-------------|
| id | string (UUID) | auto | Unique identifier |
| name | string | yes | Display name |
| email | string (email) | yes | Login email |
| passwordHash | string | yes | Bcrypt hash |
| role | enum | yes | admin / staff |
| createdAt | datetime | auto | Account creation |

---

## Error Codes

| HTTP Status | Meaning |
|-------------|---------|
| 200 | Success |
| 201 | Created |
| 400 | Validation error |
| 401 | Unauthorized (missing/invalid token) |
| 403 | Forbidden (insufficient permissions) |
| 404 | Resource not found |
| 409 | Conflict (e.g., time slot already booked) |
| 500 | Server error |
