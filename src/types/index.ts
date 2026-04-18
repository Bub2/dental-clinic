// ============================================================
// DentalCare Pro - Type Definitions
// All shared TypeScript interfaces and types
// ============================================================

/** Application page identifiers for client-side routing */
export type PageId = 'home' | 'booking' | 'admin' | 'privacy' | 'terms' | 'not-found';

/** Navigation link used in Navbar and Footer */
export interface NavLink {
  id: string;
  label: string;
  href?: string;
}

/** A dental service offered by the clinic */
export interface Service {
  id: number;
  title: string;
  description: string;
  icon: string;
  price: string;
  duration: string;
}

/** Patient testimonial / review */
export interface Testimonial {
  id: number;
  name: string;
  role: string;
  content: string;
  rating: number;
  avatar: string;
}

/** Team member (dentist / specialist) */
export interface TeamMember {
  id: number;
  name: string;
  role: string;
  bio: string;
  education: string;
}

/** Gallery image for the clinic showcase */
export interface GalleryImage {
  id: number;
  title: string;
  category: 'Facility' | 'Before & After' | 'Treatment';
  description: string;
  alt: string;
  image: {
    small: string;
    large: string;
  };
}

/** Frequently asked question */
export interface FAQ {
  id: number;
  question: string;
  answer: string;
}

/** Working hours for a day or day range */
export interface WorkingHours {
  day: string;
  hours: string;
}

/** Social media links */
export interface SocialLinks {
  facebook: string;
  instagram: string;
  twitter: string;
}

/** Clinic information configuration */
export interface ClinicInfo {
  name: string;
  tagline: string;
  phone: string;
  whatsapp: string;
  email: string;
  address: string;
  workingHours: WorkingHours[];
  social: SocialLinks;
}

/** Appointment status lifecycle */
export type AppointmentStatus = 'pending' | 'confirmed' | 'completed' | 'cancelled';

/** Patient appointment record */
export interface Appointment {
  id: string;
  name: string;
  email: string;
  phone: string;
  service: string;
  date: string;
  time: string;
  notes: string;
  status: AppointmentStatus;
  createdAt: string;
}

/** Booking form data (before submission) */
export interface BookingFormData {
  name: string;
  email: string;
  phone: string;
  service: string;
  date: string;
  time: string;
  notes: string;
}

/** Contact form data */
export interface ContactFormData {
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
}

/** Form validation errors map */
export type FormErrors = Record<string, string>;

/** Admin dashboard filter options */
export type AdminFilter = 'all' | AppointmentStatus;

/** Admin dashboard statistics */
export interface AdminStats {
  total: number;
  pending: number;
  confirmed: number;
  completed: number;
  cancelled: number;
}

// ============================================================
// API Contract Types (for future backend integration)
// ============================================================

/** Standard API response wrapper */
export interface ApiResponse<T> {
  success: boolean;
  data: T;
  message?: string;
  errors?: Record<string, string[]>;
}

/** Paginated API response */
export interface PaginatedResponse<T> extends ApiResponse<T[]> {
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

/** API request for creating an appointment */
export interface CreateAppointmentRequest {
  name: string;
  email: string;
  phone: string;
  serviceId: number;
  date: string;
  time: string;
  notes?: string;
}

/** API request for updating appointment status */
export interface UpdateAppointmentStatusRequest {
  status: AppointmentStatus;
}
