import { useEffect, useState } from 'react';
import { getAnalyticsConsent, setAnalyticsConsent, trackEvent, type ConsentStatus } from '../utils/analytics';

export default function ConsentBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    setVisible(getAnalyticsConsent() === null);
  }, []);

  const handleChoice = (status: ConsentStatus) => {
    setAnalyticsConsent(status);
    if (status === 'granted') {
      trackEvent('consent_granted');
    }
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <aside className="fixed bottom-0 inset-x-0 z-[60] border-t border-gray-200 bg-white/95 backdrop-blur-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col sm:flex-row items-start sm:items-center gap-4">
        <p className="text-sm text-gray-700 flex-1">
          We use cookies and analytics to improve your experience and measure bookings. You can update this later in settings.
        </p>
        <div className="flex gap-2">
          <button
            onClick={() => handleChoice('denied')}
            className="px-4 py-2 rounded-lg border border-gray-300 text-gray-700 text-sm hover:bg-gray-100 transition-colors"
          >
            Decline
          </button>
          <button
            onClick={() => handleChoice('granted')}
            className="px-4 py-2 rounded-lg bg-teal-600 text-white text-sm hover:bg-teal-700 transition-colors"
          >
            Accept
          </button>
        </div>
      </div>
    </aside>
  );
}
