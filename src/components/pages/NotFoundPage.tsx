import type { PageId } from '../../types';

interface NotFoundPageProps {
  setCurrentPage: (page: PageId) => void;
}

export default function NotFoundPage({ setCurrentPage }: NotFoundPageProps) {
  return (
    <section className="min-h-screen bg-gray-50 pt-24 pb-16" aria-label="Page not found">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-2xl shadow-sm p-10 text-center">
          <p className="text-teal-600 font-semibold mb-2">404</p>
          <h1 className="text-3xl font-bold text-gray-900 mb-4">Page not found</h1>
          <p className="text-gray-600 mb-8">
            The page you are looking for does not exist or has been moved.
          </p>
          <button
            onClick={() => setCurrentPage('home')}
            className="bg-teal-600 text-white px-6 py-3 rounded-full font-semibold hover:bg-teal-700 transition-colors"
          >
            Go to Homepage
          </button>
        </div>
      </div>
    </section>
  );
}
