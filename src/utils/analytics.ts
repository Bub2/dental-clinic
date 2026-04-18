const CONSENT_KEY = 'dentalcare_analytics_consent';

export type ConsentStatus = 'granted' | 'denied';

export function getAnalyticsConsent(): ConsentStatus | null {
  const value = localStorage.getItem(CONSENT_KEY);
  if (value === 'granted' || value === 'denied') return value;
  return null;
}

export function setAnalyticsConsent(status: ConsentStatus): void {
  localStorage.setItem(CONSENT_KEY, status);
}

export function trackEvent(event: string, params: Record<string, unknown> = {}): void {
  if (getAnalyticsConsent() !== 'granted') return;
  const payload = { event, ...params, timestamp: new Date().toISOString() };
  const dataLayer = (window as Window & { dataLayer?: unknown[] }).dataLayer ?? [];
  dataLayer.push(payload);
  (window as Window & { dataLayer?: unknown[] }).dataLayer = dataLayer;
}
