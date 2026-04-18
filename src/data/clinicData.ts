// ============================================================
// DentalCare Pro - Static Data
// Centralized data store for all clinic information
// ============================================================

import type { ClinicInfo, Service, Testimonial, TeamMember, GalleryImage, FAQ } from '../types';

export const clinicInfo: ClinicInfo = {
  name: "Afya Dental Care",
  tagline: "Healthy Smiles for Nairobi",
  phone: "+254 700 123 456",
  whatsapp: "254700123456",
  email: "info@afyadental.co.ke",
  address: "Mbagathi Way, Nairobi, Kenya",
  workingHours: [
    { day: "Monday - Friday", hours: "8:00 AM - 6:00 PM" },
    { day: "Saturday", hours: "9:00 AM - 3:00 PM" },
    { day: "Sunday", hours: "Closed" },
  ],
  social: {
    facebook: "https://facebook.com/afyadentalke",
    instagram: "https://instagram.com/afyadentalke",
    twitter: "https://x.com/afyadentalke",
  },
};

export const services: Service[] = [
  {
    id: 1,
    title: "General Dentistry",
    description: "Comprehensive dental exams, cleanings, and preventive care to maintain your oral health.",
    icon: "stethoscope",
    price: "From KES 3,500",
    duration: "30-60 min",
  },
  {
    id: 2,
    title: "Cosmetic Dentistry",
    description: "Teeth whitening, veneers, and smile makeovers to enhance your beautiful smile.",
    icon: "sparkles",
    price: "From KES 12,000",
    duration: "60-90 min",
  },
  {
    id: 3,
    title: "Orthodontics",
    description: "Traditional braces and Invisalign treatments for perfectly aligned teeth.",
    icon: "align-center",
    price: "From KES 180,000",
    duration: "12-24 months",
  },
  {
    id: 4,
    title: "Dental Implants",
    description: "Permanent tooth replacement solutions that look and feel natural.",
    icon: "pin",
    price: "From KES 95,000",
    duration: "2-3 sessions",
  },
  {
    id: 5,
    title: "Root Canal Therapy",
    description: "Pain-free root canal treatments to save damaged teeth and relieve discomfort.",
    icon: "heart-pulse",
    price: "From KES 28,000",
    duration: "60-90 min",
  },
  {
    id: 6,
    title: "Pediatric Dentistry",
    description: "Gentle, child-friendly dental care to help kids develop healthy oral habits.",
    icon: "baby",
    price: "From KES 2,500",
    duration: "30-45 min",
  },
  {
    id: 7,
    title: "Emergency Care",
    description: "24/7 emergency dental services for urgent dental problems and pain relief.",
    icon: "alert-circle",
    price: "From KES 5,000",
    duration: "Immediate",
  },
  {
    id: 8,
    title: "Periodontal Treatment",
    description: "Treatment for gum disease and other soft tissue conditions.",
    icon: "shield",
    price: "From KES 8,000",
    duration: "45-60 min",
  },
];

export const testimonials: Testimonial[] = [
  {
    id: 1,
    name: "Wanjiku Njoroge",
    role: "Marketing Manager, Kilimani",
    content: "The team at Afya Dental Care transformed my smile! My aligner treatment was smooth, and I felt supported throughout.",
    rating: 5,
    avatar: "SJ",
  },
  {
    id: 2,
    name: "Brian Otieno",
    role: "Software Engineer, Westlands",
    content: "Best dental experience I have had in Nairobi. The staff is professional, and my implant feels completely natural.",
    rating: 5,
    avatar: "MC",
  },
  {
    id: 3,
    name: "Mercy Achieng",
    role: "Teacher, South B",
    content: "I used to fear dental visits, but Afya Dental changed that. The team is gentle, and my kids now look forward to checkups.",
    rating: 5,
    avatar: "ER",
  },
  {
    id: 4,
    name: "Peter Mwangi",
    role: "Business Owner, Lavington",
    content: "I had a dental emergency on a Saturday and was seen within an hour. Pain relief was immediate and follow-up care was excellent.",
    rating: 5,
    avatar: "DW",
  },
  {
    id: 5,
    name: "Faith Mutheu",
    role: "Nurse, Upper Hill",
    content: "The teeth whitening results exceeded my expectations. Friendly staff, modern equipment, and fair pricing.",
    rating: 5,
    avatar: "JP",
  },
  {
    id: 6,
    name: "Joseph Kiptoo",
    role: "Retired, Karen",
    content: "After years of neglecting my teeth, the doctors created a clear treatment plan that solved my issues. I am smiling confidently again.",
    rating: 5,
    avatar: "RT",
  },
];

export const team: TeamMember[] = [
  {
    id: 1,
    name: "Dr. Amina Hassan",
    role: "Lead Dentist & Founder",
    bio: "With over 15 years of experience, Dr. Amina specializes in cosmetic dentistry and dental implants.",
    education: "BDS, University of Nairobi",
  },
  {
    id: 2,
    name: "Dr. Kevin Oduor",
    role: "Orthodontist",
    bio: "Dr. Kevin is an orthodontics specialist helping patients achieve beautifully aligned smiles.",
    education: "MDS Orthodontics, Moi University",
  },
  {
    id: 3,
    name: "Dr. Naliaka Wekesa",
    role: "Pediatric Dentist",
    bio: "Dr. Naliaka creates a friendly environment for young patients and preventive care.",
    education: "BDS, Kenyatta University",
  },
];

export const galleryImages: GalleryImage[] = [
  {
    id: 1,
    title: "Modern Treatment Room",
    category: "Facility",
    description: "State-of-the-art dental equipment in a comfortable setting",
    alt: "Modern dental treatment room at Afya Dental Care",
    image: {
      small: "https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=640&q=75",
      large: "https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=1280&q=80",
    },
  },
  {
    id: 2,
    title: "Teeth Whitening Results",
    category: "Before & After",
    description: "Amazing transformation with our professional whitening",
    alt: "Before and after result of teeth whitening treatment",
    image: {
      small: "https://images.unsplash.com/photo-1609840114035-3c981b782dfe?auto=format&fit=crop&w=640&q=75",
      large: "https://images.unsplash.com/photo-1609840114035-3c981b782dfe?auto=format&fit=crop&w=1280&q=80",
    },
  },
  {
    id: 3,
    title: "Invisalign Progress",
    category: "Treatment",
    description: "Clear aligner treatment showing excellent progress",
    alt: "Dental aligner treatment in progress",
    image: {
      small: "https://images.unsplash.com/photo-1588776814546-ec7e89f4d26d?auto=format&fit=crop&w=640&q=75",
      large: "https://images.unsplash.com/photo-1588776814546-ec7e89f4d26d?auto=format&fit=crop&w=1280&q=80",
    },
  },
  {
    id: 4,
    title: "Dental Implant Result",
    category: "Before & After",
    description: "Natural-looking implant restoration",
    alt: "Close-up of completed dental implant restoration",
    image: {
      small: "https://images.unsplash.com/photo-1667133295306-e7fbb5c95f8d?auto=format&fit=crop&w=640&q=75",
      large: "https://images.unsplash.com/photo-1667133295306-e7fbb5c95f8d?auto=format&fit=crop&w=1280&q=80",
    },
  },
  {
    id: 5,
    title: "Reception Area",
    category: "Facility",
    description: "Welcoming and comfortable waiting area",
    alt: "Reception area at Afya Dental Care clinic",
    image: {
      small: "https://images.unsplash.com/photo-1631217868264-e5b90bb7e133?auto=format&fit=crop&w=640&q=75",
      large: "https://images.unsplash.com/photo-1631217868264-e5b90bb7e133?auto=format&fit=crop&w=1280&q=80",
    },
  },
  {
    id: 6,
    title: "Smile Makeover",
    category: "Before & After",
    description: "Complete smile transformation with veneers",
    alt: "Patient smile makeover with veneers",
    image: {
      small: "https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&w=640&q=75",
      large: "https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&w=1280&q=80",
    },
  },
];

export const faqs: FAQ[] = [
  {
    id: 1,
    question: "What should I expect during my first visit?",
    answer: "Your first visit includes a comprehensive dental exam, digital X-rays, oral cancer screening, and a thorough cleaning. We'll discuss your dental history, any concerns you have, and create a personalized treatment plan. The appointment typically lasts about 60-90 minutes.",
  },
  {
    id: 2,
    question: "Do you accept dental insurance?",
    answer: "Yes. We support NHIF-approved services where applicable and work with leading private insurers in Kenya. We also offer flexible payment plans for uncovered procedures.",
  },
  {
    id: 3,
    question: "How often should I visit the dentist?",
    answer: "We recommend visiting the dentist every six months for regular checkups and professional cleanings. However, some patients may need more frequent visits depending on their oral health needs. Our team will work with you to determine the optimal schedule.",
  },
  {
    id: 4,
    question: "Is teeth whitening safe?",
    answer: "Professional teeth whitening performed under dental supervision is completely safe and highly effective. We use clinically-proven whitening agents that protect your enamel while delivering dramatic results. Results can last 1-3 years with proper maintenance.",
  },
  {
    id: 5,
    question: "What age should my child first visit the dentist?",
    answer: "The American Academy of Pediatric Dentistry recommends a child's first dental visit by age 1 or within 6 months of the first tooth erupting. Early visits help establish good oral hygiene habits and allow us to monitor development.",
  },
  {
    id: 6,
    question: "Do you offer emergency dental services?",
    answer: "Yes, we provide 24/7 emergency dental care. If you're experiencing severe tooth pain, a knocked-out tooth, a broken jaw, or uncontrolled bleeding, call our emergency hotline immediately. We'll see you as quickly as possible to address your urgent needs.",
  },
];

export const timeSlots = [
  "8:00 AM",
  "9:00 AM",
  "10:00 AM",
  "11:00 AM",
  "12:00 PM",
  "2:00 PM",
  "3:00 PM",
  "4:00 PM",
  "5:00 PM",
  "6:00 PM",
];

export const navLinks = [
  { id: 'home', label: 'Home' },
  { id: 'services', label: 'Services' },
  { id: 'about', label: 'About' },
  { id: 'gallery', label: 'Gallery' },
  { id: 'testimonials', label: 'Testimonials' },
  { id: 'faq', label: 'FAQ' },
  { id: 'contact', label: 'Contact' },
];
