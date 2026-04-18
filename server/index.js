import 'dotenv/config';
import cors from 'cors';
import express from 'express';
import bcrypt from 'bcryptjs';
import db from './db.js';
import { requireAuth, signToken } from './auth.js';
import { sendEmail, sendSms } from './notifications.js';
import { initiateStkPush } from './mpesa.js';
import { config } from './config.js';

const app = express();
const port = config.apiPort;

app.use(cors({ origin: config.webOrigin }));
app.use(express.json());

const response = (success, data, message, errors) => ({ success, data, message, errors });

app.get('/api/health', (_req, res) => {
  res.json(response(true, { status: 'ok' }, 'API is healthy'));
});

app.post('/api/auth/login', (req, res) => {
  const { email, password } = req.body;
  if (!email || !password) {
    return res.status(400).json(response(false, null, 'Email and password are required'));
  }
  const user = db.prepare('SELECT * FROM users WHERE email = ?').get(email);
  if (!user || !bcrypt.compareSync(password, user.password_hash)) {
    return res.status(401).json(response(false, null, 'Invalid credentials'));
  }
  const token = signToken(user);
  return res.json(
    response(true, {
      token,
      expiresIn: 86400,
      user: { id: user.id, name: user.name, email: user.email, role: user.role },
    })
  );
});

app.post('/api/appointments', async (req, res) => {
  const { name, email, phone, serviceId, date, time, notes } = req.body;
  if (!name || !email || !phone || !serviceId || !date || !time) {
    return res.status(400).json(response(false, null, 'Missing required fields'));
  }

  const conflict = db
    .prepare('SELECT id FROM appointments WHERE date = ? AND time = ? AND status != ?')
    .get(date, time, 'cancelled');
  if (conflict) {
    return res.status(409).json(response(false, null, 'Selected time slot is not available'));
  }

  const id = `APT-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
  const now = new Date().toISOString();
  db.prepare(
    `INSERT INTO appointments (id, name, email, phone, service, date, time, notes, status, created_at, updated_at)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
  ).run(id, name, email, phone, String(serviceId), date, time, notes ?? '', 'pending', now, now);

  const appointment = {
    id,
    name,
    email,
    phone,
    service: String(serviceId),
    date,
    time,
    notes: notes ?? '',
    status: 'pending',
    createdAt: now,
  };

  await sendEmail(email, 'Appointment Request Received', `Hi ${name}, your booking for ${date} at ${time} is pending confirmation.`);
  await sendSms(phone, `Afya Dental: booking request received for ${date} ${time}. We will confirm shortly.`);

  return res.status(201).json(response(true, appointment, 'Appointment created successfully'));
});

app.get('/api/appointments/available-slots', (req, res) => {
  const { date } = req.query;
  if (!date) return res.status(400).json(response(false, null, 'Date is required'));

  const bookedRows = db
    .prepare('SELECT time FROM appointments WHERE date = ? AND status IN (?, ?, ?)')
    .all(date, 'pending', 'confirmed', 'completed');
  const booked = new Set(bookedRows.map((row) => row.time));
  const slots = ['8:00 AM', '9:00 AM', '10:00 AM', '11:00 AM', '12:00 PM', '2:00 PM', '3:00 PM', '4:00 PM', '5:00 PM', '6:00 PM'].map((time) => ({
    time,
    available: !booked.has(time),
  }));
  return res.json(response(true, { date, slots }));
});

app.post('/api/contact', async (req, res) => {
  const { name, email, phone, subject, message } = req.body;
  if (!name || !email || !message) {
    return res.status(400).json(response(false, null, 'Name, email, and message are required'));
  }
  const id = `MSG-${Date.now()}`;
  const createdAt = new Date().toISOString();
  db.prepare(
    `INSERT INTO contact_messages (id, name, email, phone, subject, message, created_at)
     VALUES (?, ?, ?, ?, ?, ?, ?)`
  ).run(id, name, email, phone ?? '', subject ?? '', message, createdAt);

  await sendEmail(email, 'Message Received', `Hi ${name}, we received your message and will respond within 24 hours.`);
  return res.status(201).json(response(true, { id, createdAt }, 'Message sent successfully'));
});

app.get('/api/appointments', requireAuth, (req, res) => {
  const status = req.query.status;
  const rows = status
    ? db.prepare('SELECT * FROM appointments WHERE status = ? ORDER BY created_at DESC').all(status)
    : db.prepare('SELECT * FROM appointments ORDER BY created_at DESC').all();
  const data = rows.map((row) => ({
    id: row.id,
    name: row.name,
    email: row.email,
    phone: row.phone,
    service: row.service,
    date: row.date,
    time: row.time,
    notes: row.notes,
    status: row.status,
    createdAt: row.created_at,
  }));
  return res.json(response(true, data));
});

app.patch('/api/appointments/:id/status', requireAuth, async (req, res) => {
  const { status } = req.body;
  const { id } = req.params;
  const allowed = ['pending', 'confirmed', 'completed', 'cancelled'];
  if (!allowed.includes(status)) {
    return res.status(400).json(response(false, null, 'Invalid status'));
  }

  const current = db.prepare('SELECT * FROM appointments WHERE id = ?').get(id);
  if (!current) return res.status(404).json(response(false, null, 'Appointment not found'));

  db.prepare('UPDATE appointments SET status = ?, updated_at = ? WHERE id = ?').run(
    status,
    new Date().toISOString(),
    id
  );
  await sendSms(current.phone, `Afya Dental: your appointment status is now ${status}.`);
  return res.json(response(true, { id, status }, 'Appointment status updated'));
});

app.delete('/api/appointments/:id', requireAuth, (req, res) => {
  const result = db.prepare('DELETE FROM appointments WHERE id = ?').run(req.params.id);
  if (result.changes === 0) {
    return res.status(404).json(response(false, null, 'Appointment not found'));
  }
  return res.json(response(true, null, 'Appointment deleted successfully'));
});

app.get('/api/appointments/stats', requireAuth, (_req, res) => {
  const total = db.prepare('SELECT COUNT(*) as count FROM appointments').get().count;
  const pending = db.prepare('SELECT COUNT(*) as count FROM appointments WHERE status = ?').get('pending').count;
  const confirmed = db.prepare('SELECT COUNT(*) as count FROM appointments WHERE status = ?').get('confirmed').count;
  const completed = db.prepare('SELECT COUNT(*) as count FROM appointments WHERE status = ?').get('completed').count;
  const cancelled = db.prepare('SELECT COUNT(*) as count FROM appointments WHERE status = ?').get('cancelled').count;
  return res.json(response(true, { total, pending, confirmed, completed, cancelled }));
});

app.post('/api/payments/mpesa/stk-push', async (req, res) => {
  const { appointmentId, phone, amount } = req.body;
  if (!phone || !amount) {
    return res.status(400).json(response(false, null, 'Phone and amount are required'));
  }
  const reference = appointmentId || `APTREF-${Date.now()}`;
  const mpesaResponse = await initiateStkPush({ phone, amount, reference });
  const now = new Date().toISOString();
  const id = `PAY-${Date.now()}`;
  db.prepare(
    `INSERT INTO payments (id, appointment_id, phone, amount, reference, provider, status, checkout_request_id, created_at, updated_at)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
  ).run(
    id,
    appointmentId || null,
    phone,
    Number(amount),
    reference,
    'mpesa',
    'pending',
    mpesaResponse.CheckoutRequestID || mpesaResponse.checkoutRequestId || null,
    now,
    now
  );
  return res.status(201).json(response(true, { paymentId: id, mpesa: mpesaResponse }, 'M-Pesa STK push initiated'));
});

app.post('/api/payments/mpesa/callback', (req, res) => {
  const body = req.body?.Body?.stkCallback;
  const checkoutId = body?.CheckoutRequestID;
  const status = body?.ResultCode === 0 ? 'completed' : 'failed';
  if (checkoutId) {
    db.prepare('UPDATE payments SET status = ?, updated_at = ? WHERE checkout_request_id = ?').run(
      status,
      new Date().toISOString(),
      checkoutId
    );
  }
  return res.json({ ResultCode: 0, ResultDesc: 'Accepted' });
});

app.post('/api/integrations/crm/leads', requireAuth, async (req, res) => {
  const crmWebhook = process.env.CRM_WEBHOOK_URL;
  const payload = req.body;
  if (!crmWebhook) {
    console.log('[crm:fallback]', payload);
    return res.status(202).json(response(true, { queued: true }, 'CRM webhook not configured; payload logged'));
  }
  await fetch(crmWebhook, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  return res.json(response(true, { sent: true }, 'Lead synced to CRM'));
});

app.post('/api/integrations/calendar/events', requireAuth, async (req, res) => {
  const calendarWebhook = process.env.CALENDAR_WEBHOOK_URL;
  const payload = req.body;
  if (!calendarWebhook) {
    console.log('[calendar:fallback]', payload);
    return res.status(202).json(response(true, { queued: true }, 'Calendar webhook not configured; payload logged'));
  }
  await fetch(calendarWebhook, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  return res.json(response(true, { sent: true }, 'Calendar event synced'));
});

app.listen(port, () => {
  console.log(`API listening on http://localhost:${port}`);
});
