import { useState } from 'react';
import { services, timeSlots, clinicInfo } from '../../data/clinicData';
import { createAppointment, initiateMpesaPayment } from '../../services/appointmentService';
import type { PageId, BookingFormData, FormErrors } from '../../types';
import { trackEvent } from '../../utils/analytics';

interface BookingPageProps {
  setCurrentPage: (page: PageId) => void;
}

export default function BookingPage({ setCurrentPage }: BookingPageProps) {
  const [formData, setFormData] = useState<BookingFormData>({
    name: '',
    email: '',
    phone: '',
    service: '',
    date: '',
    time: '',
    notes: '',
  });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isPaying, setIsPaying] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [paymentMessage, setPaymentMessage] = useState('');
  const [appointmentId, setAppointmentId] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {};
    if (!formData.name.trim()) newErrors.name = 'Name is required';
    if (!formData.email.trim()) newErrors.email = 'Email is required';
    else if (!/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = 'Invalid email format';
    if (!formData.phone.trim()) newErrors.phone = 'Phone is required';
    if (!formData.service) newErrors.service = 'Please select a service';
    if (!formData.date) newErrors.date = 'Please select a date';
    if (!formData.time) newErrors.time = 'Please select a time';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (validateForm()) {
      setSubmitError('');
      setIsSubmitting(true);
      try {
        trackEvent('booking_submit', {
          serviceId: formData.service,
          date: formData.date,
          time: formData.time,
        });
        const appointment = await createAppointment(formData);
        setAppointmentId(appointment.id);
        setIsSubmitted(true);
      } catch (error) {
        setSubmitError(error instanceof Error ? error.message : 'Failed to submit booking');
      } finally {
        setIsSubmitting(false);
      }
    }
  };

  const handleMpesaPayment = async () => {
    if (!appointmentId) return;
    setIsPaying(true);
    setPaymentMessage('');
    try {
      await initiateMpesaPayment(appointmentId, formData.phone, 1000);
      setPaymentMessage('M-Pesa prompt sent. Please complete payment on your phone.');
    } catch (error) {
      setPaymentMessage(error instanceof Error ? error.message : 'Could not initiate M-Pesa payment.');
    } finally {
      setIsPaying(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors(prev => ({ ...prev, [name]: '' }));
  };

  const getMinDate = () => new Date().toISOString().split('T')[0];

  if (isSubmitted) {
    return (
      <div className="min-h-screen bg-gray-50 pt-24 pb-16">
        <div className="max-w-2xl mx-auto px-4">
          <div className="bg-white rounded-2xl shadow-xl p-8 text-center animate-fade-in">
            <div className="w-20 h-20 mx-auto mb-6 bg-green-100 rounded-full flex items-center justify-center" aria-hidden="true">
              <svg className="w-10 h-10 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Booking Confirmed!</h2>
            <p className="text-gray-600 mb-6">
              Thank you for booking with Afya Dental Care. We've sent a confirmation email to <strong>{formData.email}</strong>. Our team will contact you shortly.
            </p>
            <div className="bg-gray-50 rounded-xl p-6 mb-6 text-left">
              <h3 className="font-semibold text-gray-900 mb-4">Appointment Details</h3>
              <dl className="space-y-2 text-sm">
                <div className="flex"><dt className="text-gray-500 w-20">Name:</dt><dd>{formData.name}</dd></div>
                <div className="flex"><dt className="text-gray-500 w-20">Service:</dt><dd>{services.find(s => s.id.toString() === formData.service)?.title}</dd></div>
                <div className="flex"><dt className="text-gray-500 w-20">Date:</dt><dd>{new Date(formData.date).toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</dd></div>
                <div className="flex"><dt className="text-gray-500 w-20">Time:</dt><dd>{formData.time}</dd></div>
              </dl>
            </div>
            <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-4 mb-6 text-left">
              <h3 className="font-semibold text-emerald-900 mb-2">Optional Deposit (M-Pesa)</h3>
              <p className="text-sm text-emerald-800 mb-3">
                Secure your slot by paying a booking deposit of KES 1,000 via M-Pesa STK push.
              </p>
              <button
                onClick={handleMpesaPayment}
                disabled={isPaying}
                className="bg-emerald-600 text-white px-5 py-2.5 rounded-full text-sm font-semibold hover:bg-emerald-700 disabled:opacity-70 transition-colors"
              >
                {isPaying ? 'Sending STK Push...' : 'Pay with M-Pesa'}
              </button>
              {paymentMessage && <p className="text-sm text-emerald-900 mt-2">{paymentMessage}</p>}
            </div>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button
                onClick={() => {
                  setIsSubmitted(false);
                  setFormData({ name: '', email: '', phone: '', service: '', date: '', time: '', notes: '' });
                }}
                className="bg-teal-600 text-white px-6 py-3 rounded-full font-semibold hover:bg-teal-700 transition-colors"
              >
                Book Another
              </button>
              <button
                onClick={() => setCurrentPage('home')}
                className="bg-gray-100 text-gray-700 px-6 py-3 rounded-full font-semibold hover:bg-gray-200 transition-colors"
              >
                Back to Home
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 pt-24 pb-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <button
            onClick={() => setCurrentPage('home')}
            className="inline-flex items-center gap-1 text-teal-600 hover:text-teal-700 text-sm font-medium mb-4 transition-colors"
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
            </svg>
            Back to Home
          </button>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            Book Your Appointment
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Schedule your visit in just a few clicks. Choose your preferred service, date, and time.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Booking Form */}
          <div className="lg:col-span-2">
            <form onSubmit={handleSubmit} className="bg-white rounded-2xl shadow-xl p-6 sm:p-8" noValidate>
              <h2 className="text-xl font-semibold text-gray-900 mb-6">Personal Information</h2>
              
              <div className="grid sm:grid-cols-2 gap-4 mb-6">
                <div>
                  <label htmlFor="booking-name" className="block text-sm font-medium text-gray-700 mb-2">Full Name *</label>
                  <input
                    id="booking-name"
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    className={`w-full px-4 py-3 rounded-xl border ${errors.name ? 'border-red-500' : 'border-gray-200'} focus:ring-2 focus:ring-teal-500 focus:border-transparent transition-all`}
                    placeholder="John Doe"
                  />
                  {errors.name && <p className="text-red-500 text-xs mt-1" role="alert">{errors.name}</p>}
                </div>
                <div>
                  <label htmlFor="booking-email" className="block text-sm font-medium text-gray-700 mb-2">Email *</label>
                  <input
                    id="booking-email"
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className={`w-full px-4 py-3 rounded-xl border ${errors.email ? 'border-red-500' : 'border-gray-200'} focus:ring-2 focus:ring-teal-500 focus:border-transparent transition-all`}
                    placeholder="john@example.com"
                  />
                  {errors.email && <p className="text-red-500 text-xs mt-1" role="alert">{errors.email}</p>}
                </div>
              </div>

              <div className="mb-6">
                <label htmlFor="booking-phone" className="block text-sm font-medium text-gray-700 mb-2">Phone Number *</label>
                <input
                  id="booking-phone"
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  className={`w-full px-4 py-3 rounded-xl border ${errors.phone ? 'border-red-500' : 'border-gray-200'} focus:ring-2 focus:ring-teal-500 focus:border-transparent transition-all`}
                  placeholder="+1 (555) 123-4567"
                />
                {errors.phone && <p className="text-red-500 text-xs mt-1" role="alert">{errors.phone}</p>}
              </div>

              <h2 className="text-xl font-semibold text-gray-900 mb-6 pt-4 border-t">Appointment Details</h2>

              <div className="mb-6">
                <label htmlFor="booking-service" className="block text-sm font-medium text-gray-700 mb-2">Select Service *</label>
                <select
                  id="booking-service"
                  name="service"
                  value={formData.service}
                  onChange={handleChange}
                  className={`w-full px-4 py-3 rounded-xl border ${errors.service ? 'border-red-500' : 'border-gray-200'} focus:ring-2 focus:ring-teal-500 focus:border-transparent transition-all bg-white`}
                >
                  <option value="">Choose a service</option>
                  {services.map(service => (
                    <option key={service.id} value={service.id}>
                      {service.title} - {service.price}
                    </option>
                  ))}
                </select>
                {errors.service && <p className="text-red-500 text-xs mt-1" role="alert">{errors.service}</p>}
              </div>

              <div className="grid sm:grid-cols-2 gap-4 mb-6">
                <div>
                  <label htmlFor="booking-date" className="block text-sm font-medium text-gray-700 mb-2">Preferred Date *</label>
                  <input
                    id="booking-date"
                    type="date"
                    name="date"
                    value={formData.date}
                    onChange={handleChange}
                    min={getMinDate()}
                    className={`w-full px-4 py-3 rounded-xl border ${errors.date ? 'border-red-500' : 'border-gray-200'} focus:ring-2 focus:ring-teal-500 focus:border-transparent transition-all`}
                  />
                  {errors.date && <p className="text-red-500 text-xs mt-1" role="alert">{errors.date}</p>}
                </div>
                <div>
                  <label htmlFor="booking-time" className="block text-sm font-medium text-gray-700 mb-2">Preferred Time *</label>
                  <select
                    id="booking-time"
                    name="time"
                    value={formData.time}
                    onChange={handleChange}
                    className={`w-full px-4 py-3 rounded-xl border ${errors.time ? 'border-red-500' : 'border-gray-200'} focus:ring-2 focus:ring-teal-500 focus:border-transparent transition-all bg-white`}
                  >
                    <option value="">Select time slot</option>
                    {timeSlots.map(slot => (
                      <option key={slot} value={slot}>{slot}</option>
                    ))}
                  </select>
                  {errors.time && <p className="text-red-500 text-xs mt-1" role="alert">{errors.time}</p>}
                </div>
              </div>

              <div className="mb-8">
                <label htmlFor="booking-notes" className="block text-sm font-medium text-gray-700 mb-2">Additional Notes</label>
                <textarea
                  id="booking-notes"
                  name="notes"
                  value={formData.notes}
                  onChange={handleChange}
                  rows={4}
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-teal-500 focus:border-transparent transition-all resize-none"
                  placeholder="Any special requirements or concerns..."
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-gradient-to-r from-teal-500 to-teal-600 text-white py-4 rounded-xl font-semibold text-lg shadow-lg shadow-teal-500/30 hover:shadow-xl hover:shadow-teal-500/40 transition-all btn-hover-lift"
              >
                {isSubmitting ? 'Submitting...' : 'Confirm Booking'}
              </button>
              {submitError && <p className="text-red-600 text-sm mt-3">{submitError}</p>}
            </form>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Contact Info Card */}
            <div className="bg-white rounded-2xl shadow-xl p-6">
              <h3 className="font-semibold text-gray-900 mb-4">Need Help?</h3>
              <p className="text-gray-600 text-sm mb-4">
                If you have any questions or need assistance with your booking, feel free to contact us.
              </p>
              <div className="space-y-3">
                <a href={`tel:${clinicInfo.phone}`} className="flex items-center gap-3 text-gray-700 hover:text-teal-600 transition-colors">
                  <svg className="w-5 h-5 text-teal-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                  <span className="text-sm">{clinicInfo.phone}</span>
                </a>
                <a href={`mailto:${clinicInfo.email}`} className="flex items-center gap-3 text-gray-700 hover:text-teal-600 transition-colors">
                  <svg className="w-5 h-5 text-teal-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                  <span className="text-sm">{clinicInfo.email}</span>
                </a>
              </div>
            </div>

            {/* Working Hours Card */}
            <div className="bg-gradient-to-br from-teal-500 to-teal-600 rounded-2xl shadow-xl p-6 text-white">
              <h3 className="font-semibold mb-4">Working Hours</h3>
              <div className="space-y-2 text-sm">
                {clinicInfo.workingHours.map((item, index) => (
                  <div key={index} className="flex justify-between">
                    <span className="text-teal-100">{item.day}</span>
                    <span className="font-medium">{item.hours}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Emergency Card */}
            <div className="bg-red-50 border border-red-200 rounded-2xl p-6">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-10 h-10 bg-red-100 rounded-full flex items-center justify-center" aria-hidden="true">
                  <svg className="w-5 h-5 text-red-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <h3 className="font-semibold text-red-800">Emergency?</h3>
              </div>
              <p className="text-red-700 text-sm mb-3">
                For dental emergencies, call our 24/7 hotline immediately.
              </p>
              <a href={`tel:${clinicInfo.phone}`} className="text-red-600 font-semibold text-sm hover:underline">
                Call Now →
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
