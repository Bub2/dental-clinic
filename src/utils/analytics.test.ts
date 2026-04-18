import { describe, expect, it, beforeEach } from 'vitest';
import { getAnalyticsConsent, setAnalyticsConsent } from './analytics';

describe('analytics consent', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('stores and retrieves granted consent', () => {
    setAnalyticsConsent('granted');
    expect(getAnalyticsConsent()).toBe('granted');
  });

  it('returns null when consent is unset', () => {
    expect(getAnalyticsConsent()).toBeNull();
  });
});
