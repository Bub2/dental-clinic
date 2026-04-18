import { clinicInfo } from '../../data/clinicData';
import type { PageId } from '../../types';

interface LegalPageProps {
  type: 'privacy' | 'terms';
  setCurrentPage: (page: PageId) => void;
}

const legalContent = {
  privacy: {
    title: 'Privacy Policy',
    updated: 'Last updated: April 2026',
    intro:
      'This policy explains how we collect and use your personal information when you book services or contact our clinic.',
    sections: [
      {
        title: 'Data We Collect',
        body: 'We collect name, email, phone number, appointment details, and messages you submit through our website forms.',
      },
      {
        title: 'How We Use Your Data',
        body: 'We use your data to confirm appointments, respond to inquiries, improve our services, and send appointment reminders.',
      },
      {
        title: 'Data Sharing',
        body: 'We do not sell personal data. Data may be shared with approved service providers for scheduling, messaging, and analytics.',
      },
      {
        title: 'Retention and Security',
        body: 'We keep records only as long as necessary for care and business operations and apply reasonable safeguards to protect your information.',
      },
      {
        title: 'Your Rights',
        body: 'You can request access, correction, or deletion of your data by contacting us through the details below.',
      },
    ],
  },
  terms: {
    title: 'Terms of Service',
    updated: 'Last updated: April 2026',
    intro: 'These terms govern your use of our website and appointment booking services.',
    sections: [
      {
        title: 'Appointments',
        body: 'Bookings are subject to confirmation by our clinic. Please provide accurate information to avoid cancellation or delays.',
      },
      {
        title: 'Cancellations and No-Shows',
        body: 'Please notify us as early as possible if you need to reschedule. Repeated no-shows may require prepayment for future bookings.',
      },
      {
        title: 'Medical Disclaimer',
        body: 'Website content is informational and does not replace professional diagnosis or treatment by a qualified dentist.',
      },
      {
        title: 'Website Use',
        body: 'You agree not to misuse forms, attempt unauthorized access, or interfere with normal website operations.',
      },
      {
        title: 'Changes to Terms',
        body: 'We may update these terms periodically. Continued use of the site indicates acceptance of the latest version.',
      },
    ],
  },
};

export default function LegalPage({ type, setCurrentPage }: LegalPageProps) {
  const content = legalContent[type];

  return (
    <section className="min-h-screen bg-gray-50 pt-24 pb-16" aria-label={content.title}>
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <button
          onClick={() => setCurrentPage('home')}
          className="inline-flex items-center gap-1 text-teal-600 hover:text-teal-700 text-sm font-medium mb-4 transition-colors"
        >
          Back to Home
        </button>
        <div className="bg-white rounded-2xl shadow-sm p-8 sm:p-10">
          <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-2">{content.title}</h1>
          <p className="text-sm text-gray-500 mb-6">{content.updated}</p>
          <p className="text-gray-700 mb-8">{content.intro}</p>

          <div className="space-y-6">
            {content.sections.map((section) => (
              <article key={section.title}>
                <h2 className="text-xl font-semibold text-gray-900 mb-2">{section.title}</h2>
                <p className="text-gray-700 leading-relaxed">{section.body}</p>
              </article>
            ))}
          </div>

          <div className="mt-10 border-t pt-6">
            <h3 className="font-semibold text-gray-900 mb-2">Contact</h3>
            <p className="text-gray-700">{clinicInfo.name}</p>
            <p className="text-gray-700">{clinicInfo.address}</p>
            <p className="text-gray-700">{clinicInfo.email}</p>
            <p className="text-gray-700">{clinicInfo.phone}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
