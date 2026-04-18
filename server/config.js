const DEFAULT_WEB_ORIGIN = 'http://localhost:5173';
const DEFAULT_API_PORT = 4000;
const WEAK_SECRETS = new Set(['replace-this-secret', 'ChangeMe123!', 'changeme', 'password']);

function isProduction() {
  return (process.env.NODE_ENV || 'development') === 'production';
}

function requiredInProduction(name, value) {
  if (!isProduction()) return;
  if (!value || !String(value).trim()) {
    throw new Error(`Missing required environment variable in production: ${name}`);
  }
}

function rejectWeakSecret(name, value, minLength = 32) {
  if (!isProduction()) return;
  if (!value || value.length < minLength || WEAK_SECRETS.has(value)) {
    throw new Error(
      `${name} must be set to a strong value in production (min ${minLength} chars, non-default).`
    );
  }
}

const jwtSecret = process.env.JWT_SECRET || 'replace-this-secret';
const adminEmail = process.env.ADMIN_EMAIL || 'admin@afyadental.co.ke';
const adminPassword = process.env.ADMIN_PASSWORD || 'ChangeMe123!';
const webOrigin = process.env.WEB_ORIGIN || DEFAULT_WEB_ORIGIN;
const apiPort = Number(process.env.API_PORT || DEFAULT_API_PORT);

requiredInProduction('JWT_SECRET', process.env.JWT_SECRET);
requiredInProduction('ADMIN_EMAIL', process.env.ADMIN_EMAIL);
requiredInProduction('ADMIN_PASSWORD', process.env.ADMIN_PASSWORD);
rejectWeakSecret('JWT_SECRET', jwtSecret, 32);
rejectWeakSecret('ADMIN_PASSWORD', adminPassword, 12);

if (isProduction() && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(adminEmail)) {
  throw new Error('ADMIN_EMAIL must be a valid email address in production.');
}

if (!Number.isFinite(apiPort) || apiPort <= 0) {
  throw new Error('API_PORT must be a positive number.');
}

export const config = {
  apiPort,
  webOrigin,
  jwtSecret,
  adminEmail,
  adminPassword,
};

