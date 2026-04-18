import Database from 'better-sqlite3';
import bcrypt from 'bcryptjs';
import { config } from './config.js';

const db = new Database('clinic.db');

db.exec(`
CREATE TABLE IF NOT EXISTS users (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  email TEXT UNIQUE NOT NULL,
  password_hash TEXT NOT NULL,
  role TEXT NOT NULL,
  created_at TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS appointments (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT NOT NULL,
  service TEXT NOT NULL,
  date TEXT NOT NULL,
  time TEXT NOT NULL,
  notes TEXT,
  status TEXT NOT NULL,
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS contact_messages (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT,
  subject TEXT,
  message TEXT NOT NULL,
  created_at TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS payments (
  id TEXT PRIMARY KEY,
  appointment_id TEXT,
  phone TEXT NOT NULL,
  amount INTEGER NOT NULL,
  reference TEXT,
  provider TEXT NOT NULL,
  status TEXT NOT NULL,
  checkout_request_id TEXT,
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL
);
`);

function seedAdmin() {
  const existing = db.prepare('SELECT id FROM users WHERE email = ?').get(config.adminEmail);
  if (existing) return;
  const now = new Date().toISOString();
  db.prepare(
    'INSERT INTO users (id, name, email, password_hash, role, created_at) VALUES (?, ?, ?, ?, ?, ?)'
  ).run(
    `USR-${Date.now()}`,
    'Clinic Admin',
    config.adminEmail,
    bcrypt.hashSync(config.adminPassword, 10),
    'admin',
    now
  );
}

seedAdmin();

export default db;
