import type { Appointment, AppointmentStatus, BookingFormData, AdminStats, ContactFormData } from '../types';
import api from './apiClient';

export async function createAppointment(formData: BookingFormData): Promise<Appointment> {
  const payload = {
    name: formData.name,
    email: formData.email,
    phone: formData.phone,
    serviceId: Number(formData.service),
    date: formData.date,
    time: formData.time,
    notes: formData.notes,
  };
  const res = await api.post('/appointments', payload);
  return res.data.data as Appointment;
}

export async function submitContactMessage(formData: ContactFormData): Promise<{ id: string; createdAt: string }> {
  const res = await api.post('/contact', formData);
  return res.data.data;
}

export async function getAppointments(status?: AppointmentStatus): Promise<Appointment[]> {
  const res = await api.get('/appointments', { params: status ? { status } : {} });
  return res.data.data as Appointment[];
}

export async function updateAppointmentStatus(id: string, status: AppointmentStatus): Promise<void> {
  await api.patch(`/appointments/${id}/status`, { status });
}

export async function deleteAppointment(id: string): Promise<void> {
  await api.delete(`/appointments/${id}`);
}

export async function getAppointmentStats(): Promise<AdminStats> {
  const res = await api.get('/appointments/stats');
  return res.data.data as AdminStats;
}

export async function getAvailableSlots(date: string) {
  const res = await api.get('/appointments/available-slots', { params: { date } });
  return res.data.data as { date: string; slots: Array<{ time: string; available: boolean }> };
}

export async function loginAdmin(email: string, password: string): Promise<void> {
  const res = await api.post('/auth/login', { email, password });
  const token = res.data.data.token;
  localStorage.setItem('auth_token', token);
}

export function logoutAdmin(): void {
  localStorage.removeItem('auth_token');
}

export function isAuthenticated(): boolean {
  return Boolean(localStorage.getItem('auth_token'));
}

export async function initiateMpesaPayment(appointmentId: string, phone: string, amount: number): Promise<void> {
  await api.post('/payments/mpesa/stk-push', { appointmentId, phone, amount });
}
