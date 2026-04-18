import { useState, useEffect, useCallback } from 'react';
import { services } from '../../data/clinicData';
import {
  getAppointments,
  updateAppointmentStatus,
  deleteAppointment as deleteApt,
  getAppointmentStats,
  loginAdmin,
  logoutAdmin,
  isAuthenticated as hasAuthToken,
} from '../../services/appointmentService';
import type { PageId, Appointment, AdminFilter } from '../../types';

interface AdminPageProps {
  setCurrentPage: (page: PageId) => void;
}

export default function AdminPage({ setCurrentPage }: AdminPageProps) {
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [stats, setStats] = useState({ total: 0, pending: 0, confirmed: 0, completed: 0, cancelled: 0 });
  const [filter, setFilter] = useState<AdminFilter>('all');
  const [isAuthenticated, setIsAuthenticated] = useState(hasAuthToken());
  const [email, setEmail] = useState('admin@afyadental.co.ke');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const loadAppointments = useCallback(async () => {
    setIsLoading(true);
    try {
      const [items, dashboard] = await Promise.all([
        getAppointments(),
        getAppointmentStats(),
      ]);
      setAppointments(items);
      setStats(dashboard);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load appointments');
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    if (isAuthenticated) loadAppointments();
  }, [isAuthenticated, loadAppointments]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await loginAdmin(email, password);
      setIsAuthenticated(true);
      setError('');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Invalid credentials');
    }
  };

  const handleUpdateStatus = async (id: string, status: Appointment['status']) => {
    await updateAppointmentStatus(id, status);
    await loadAppointments();
  };

  const handleDelete = async (id: string) => {
    if (confirm('Are you sure you want to delete this appointment?')) {
      await deleteApt(id);
      await loadAppointments();
    }
  };

  const filteredAppointments = filter === 'all'
    ? appointments
    : appointments.filter(apt => apt.status === filter);

  const getServiceName = (serviceId: string) => {
    return services.find(s => s.id.toString() === serviceId)?.title || 'Unknown Service';
  };

  const getStatusColor = (status: Appointment['status']) => ({
    pending: 'bg-yellow-100 text-yellow-800',
    confirmed: 'bg-blue-100 text-blue-800',
    completed: 'bg-green-100 text-green-800',
    cancelled: 'bg-red-100 text-red-800',
  }[status]);

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-gray-50 pt-24 pb-16 flex items-center justify-center">
        <div className="bg-white rounded-2xl shadow-xl p-8 max-w-md w-full mx-4">
          <div className="text-center mb-6">
            <div className="w-16 h-16 mx-auto mb-4 bg-teal-100 rounded-full flex items-center justify-center" aria-hidden="true">
              <svg className="w-8 h-8 text-teal-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
              </svg>
            </div>
            <h2 className="text-2xl font-bold text-gray-900">Admin Login</h2>
            <p className="text-gray-500 mt-2">Enter your password to access the admin panel</p>
          </div>
          
          <form onSubmit={handleLogin}>
            <label htmlFor="admin-email" className="sr-only">Email</label>
            <input
              id="admin-email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-teal-500 focus:border-transparent transition-all mb-3"
              placeholder="admin@afyadental.co.ke"
            />
            <label htmlFor="admin-password" className="sr-only">Password</label>
            <input
              id="admin-password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-teal-500 focus:border-transparent transition-all mb-4"
              placeholder="Enter admin password"
            />
            {error && <p className="text-red-500 text-sm mb-4" role="alert">{error}</p>}
            <button
              type="submit"
              className="w-full bg-teal-600 text-white py-3 rounded-xl font-semibold hover:bg-teal-700 transition-colors"
            >
              Login
            </button>
          </form>
          
          <button
            onClick={() => setCurrentPage('home')}
            className="w-full mt-4 text-gray-500 hover:text-gray-700 text-sm"
          >
            ← Back to Home
          </button>
          
          <p className="text-center text-gray-400 text-xs mt-4">Use your configured admin credentials.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 pt-24 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Admin Dashboard</h1>
            <p className="text-gray-500">Manage appointments and patient bookings</p>
          </div>
          <div className="flex gap-3">
            <button
              onClick={() => {
                logoutAdmin();
                setIsAuthenticated(false);
              }}
              className="px-4 py-2 text-gray-600 hover:text-gray-800 transition-colors"
            >
              Logout
            </button>
            <button
              onClick={() => setCurrentPage('home')}
              className="bg-gray-100 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-200 transition-colors"
            >
              Back to Home
            </button>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-5 gap-4 mb-8">
          {[
            { label: 'Total', value: stats.total, bg: 'bg-white', text: 'text-gray-900', sub: 'text-gray-500' },
            { label: 'Pending', value: stats.pending, bg: 'bg-yellow-50 border border-yellow-100', text: 'text-yellow-700', sub: 'text-yellow-600' },
            { label: 'Confirmed', value: stats.confirmed, bg: 'bg-blue-50 border border-blue-100', text: 'text-blue-700', sub: 'text-blue-600' },
            { label: 'Completed', value: stats.completed, bg: 'bg-green-50 border border-green-100', text: 'text-green-700', sub: 'text-green-600' },
            { label: 'Cancelled', value: stats.cancelled, bg: 'bg-red-50 border border-red-100', text: 'text-red-700', sub: 'text-red-600' },
          ].map(stat => (
            <div key={stat.label} className={`${stat.bg} rounded-xl p-6 shadow-sm`}>
              <div className={`text-3xl font-bold ${stat.text}`}>{stat.value}</div>
              <div className={`${stat.sub} text-sm`}>{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Filters */}
        <div className="bg-white rounded-xl shadow-sm p-4 mb-6">
          <div className="flex flex-wrap gap-2">
            {(['all', 'pending', 'confirmed', 'completed', 'cancelled'] as const).map((status) => (
              <button
                key={status}
                onClick={() => setFilter(status)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                  filter === status
                    ? 'bg-teal-600 text-white'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                {status.charAt(0).toUpperCase() + status.slice(1)}
              </button>
            ))}
          </div>
        </div>

        {isLoading && (
          <div className="bg-blue-50 border border-blue-200 text-blue-700 rounded-lg p-3 mb-4">
            Loading latest appointment data...
          </div>
        )}

        {/* Appointments List */}
        {filteredAppointments.length === 0 ? (
          <div className="bg-white rounded-xl shadow-sm p-12 text-center">
            <svg className="w-16 h-16 mx-auto mb-4 text-gray-300" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5} aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">No Appointments</h3>
            <p className="text-gray-500">No appointments found for the selected filter.</p>
          </div>
        ) : (
          <div className="space-y-4">
            {filteredAppointments.map((appointment) => (
              <div key={appointment.id} className="bg-white rounded-xl shadow-sm p-6">
                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <h3 className="font-semibold text-gray-900">{appointment.name}</h3>
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(appointment.status)}`}>
                        {appointment.status}
                      </span>
                    </div>
                    <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-2 text-sm text-gray-500">
                      <p>📧 {appointment.email}</p>
                      <p>📞 {appointment.phone}</p>
                      <p>🦷 {getServiceName(appointment.service)}</p>
                      <p>📅 {new Date(appointment.date).toLocaleDateString()} at {appointment.time}</p>
                    </div>
                    {appointment.notes && (
                      <p className="text-sm text-gray-500 mt-2 italic">"{appointment.notes}"</p>
                    )}
                  </div>
                  
                  <div className="flex flex-wrap gap-2">
                    {appointment.status === 'pending' && (
                      <button
                        onClick={() => handleUpdateStatus(appointment.id, 'confirmed')}
                        className="px-3 py-1.5 bg-blue-100 text-blue-700 rounded-lg text-sm font-medium hover:bg-blue-200 transition-colors"
                      >
                        Confirm
                      </button>
                    )}
                    {(appointment.status === 'pending' || appointment.status === 'confirmed') && (
                      <button
                        onClick={() => handleUpdateStatus(appointment.id, 'completed')}
                        className="px-3 py-1.5 bg-green-100 text-green-700 rounded-lg text-sm font-medium hover:bg-green-200 transition-colors"
                      >
                        Complete
                      </button>
                    )}
                    {appointment.status !== 'cancelled' && (
                      <button
                        onClick={() => handleUpdateStatus(appointment.id, 'cancelled')}
                        className="px-3 py-1.5 bg-red-100 text-red-700 rounded-lg text-sm font-medium hover:bg-red-200 transition-colors"
                      >
                        Cancel
                      </button>
                    )}
                    <button
                      onClick={() => handleDelete(appointment.id)}
                      className="px-3 py-1.5 bg-gray-100 text-gray-700 rounded-lg text-sm font-medium hover:bg-gray-200 transition-colors"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
