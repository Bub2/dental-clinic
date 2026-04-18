import { team } from '../../data/clinicData';
import { useScrollReveal } from '../../hooks/useScrollReveal';

export default function About() {
  const { ref: contentRef, isVisible: contentVisible } = useScrollReveal();
  const { ref: teamHeaderRef, isVisible: teamHeaderVisible } = useScrollReveal();
  const { ref: teamGridRef, isVisible: teamGridVisible } = useScrollReveal(0.05);

  return (
    <section id="about" className="py-24 bg-white" aria-label="About our clinic">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          ref={contentRef}
          className={`grid lg:grid-cols-2 gap-16 items-center reveal ${contentVisible ? 'visible' : ''}`}
        >
          {/* Image Side */}
          <div className="relative">
            <div className="relative z-10">
              {/* SVG illustration instead of external image */}
              <div className="rounded-2xl shadow-2xl w-full bg-gradient-to-br from-teal-100 via-teal-50 to-white p-8 aspect-[4/3] flex items-center justify-center overflow-hidden">
                <svg viewBox="0 0 400 300" className="w-full h-full" fill="none">
                  {/* Room background */}
                  <rect x="20" y="20" width="360" height="260" rx="16" fill="#f0fdfa" stroke="#99f6e4" strokeWidth="2"/>
                  {/* Dental chair */}
                  <path d="M120 220 L160 120 L280 120 L300 180 L280 220 Z" fill="#e0f2fe" stroke="#7dd3fc" strokeWidth="2"/>
                  <ellipse cx="210" cy="105" rx="40" ry="25" fill="#bae6fd" stroke="#7dd3fc" strokeWidth="2"/>
                  {/* Light */}
                  <circle cx="280" cy="60" r="20" fill="#fef9c3" stroke="#fde047" strokeWidth="2"/>
                  <line x1="280" y1="80" x2="280" y2="110" stroke="#d4d4d8" strokeWidth="2"/>
                  {/* Monitor */}
                  <rect x="60" y="80" width="50" height="40" rx="4" fill="#1e293b" stroke="#475569" strokeWidth="2"/>
                  <rect x="65" y="85" width="40" height="25" rx="2" fill="#0d9488"/>
                  <rect x="80" y="120" width="10" height="15" fill="#475569"/>
                  <rect x="70" y="135" width="30" height="4" rx="2" fill="#475569"/>
                  {/* Dentist figure */}
                  <circle cx="330" cy="140" r="18" fill="#fed7aa" stroke="#fb923c" strokeWidth="1.5"/>
                  <rect x="315" y="158" width="30" height="50" rx="8" fill="#0d9488"/>
                  <circle cx="330" cy="140" r="22" fill="none" stroke="#0d9488" strokeWidth="1.5" strokeDasharray="4 4"/>
                  {/* Tooth icon */}
                  <g transform="translate(180, 160)">
                    <path d="M10 0C5 0 0 5 0 12C0 20 5 30 10 35C15 30 20 20 20 12C20 5 15 0 10 0Z" fill="white" stroke="#14b8a6" strokeWidth="2"/>
                    <path d="M7 12 L9 14 L13 10" stroke="#14b8a6" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  </g>
                  {/* Sparkles */}
                  <circle cx="100" cy="50" r="3" fill="#14b8a6" opacity="0.6"/>
                  <circle cx="320" cy="40" r="2" fill="#14b8a6" opacity="0.4"/>
                  <circle cx="160" cy="250" r="2.5" fill="#14b8a6" opacity="0.5"/>
                </svg>
              </div>
              {/* Floating Stats Card */}
              <div className="absolute -bottom-6 -right-6 bg-white rounded-2xl shadow-xl p-6 hidden sm:block">
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 bg-teal-100 rounded-full flex items-center justify-center" aria-hidden="true">
                    <svg className="w-7 h-7 text-teal-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-gray-900">15+</div>
                    <div className="text-gray-500 text-sm">Years Experience</div>
                  </div>
                </div>
              </div>
            </div>
            {/* Background Decoration */}
            <div className="absolute -top-4 -left-4 w-full h-full bg-teal-100 rounded-2xl -z-10"></div>
          </div>

          {/* Content Side */}
          <div>
            <span className="inline-block bg-teal-100 text-teal-700 px-4 py-1 rounded-full text-sm font-medium mb-4">
              About Us
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-6 leading-tight">
              We Care About Your{' '}
              <span className="text-teal-600">Dental Health</span>
            </h2>
            <p className="text-lg text-gray-600 mb-6 leading-relaxed">
              At Afya Dental Care, we believe everyone deserves a healthy, confident smile. Founded by Dr. Amina Hassan in 2010, our clinic has grown into a trusted dental practice serving Nairobi families and professionals.
            </p>
            <p className="text-gray-600 mb-8 leading-relaxed">
              Our team of experienced dentists and specialists use state-of-the-art technology and the latest techniques to provide personalized care tailored to each patient's unique needs.
            </p>

            {/* Features List */}
            <div className="grid sm:grid-cols-2 gap-4 mb-8">
              {[
                'State-of-the-art Equipment',
                'Experienced Specialists',
                'Comfortable Environment',
                'Personalized Treatment Plans',
                'Flexible Payment Options',
                'Emergency Care Available',
              ].map((feature, index) => (
                <div key={index} className="flex items-center gap-3">
                  <div className="w-5 h-5 rounded-full bg-teal-100 flex items-center justify-center flex-shrink-0" aria-hidden="true">
                    <svg className="w-3 h-3 text-teal-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <span className="text-gray-700 text-sm">{feature}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Team Section */}
        <div className="mt-24">
          <div
            ref={teamHeaderRef}
            className={`text-center mb-12 reveal ${teamHeaderVisible ? 'visible' : ''}`}
          >
            <span className="inline-block bg-teal-100 text-teal-700 px-4 py-1 rounded-full text-sm font-medium mb-4">
              Our Team
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900">
              Meet Our Experts
            </h2>
          </div>

          <div
            ref={teamGridRef}
            className={`grid md:grid-cols-3 gap-8 reveal-stagger ${teamGridVisible ? 'visible' : ''}`}
          >
            {team.map((member) => (
              <article
                key={member.id}
                className="bg-gray-50 rounded-2xl p-6 text-center hover:shadow-xl transition-all card-hover"
              >
                {/* Avatar */}
                <div className="w-24 h-24 mx-auto mb-4 rounded-full bg-gradient-to-br from-teal-500 to-teal-600 flex items-center justify-center text-white text-2xl font-bold" aria-hidden="true">
                  {member.name.split(' ').map(n => n[0]).join('')}
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-1">{member.name}</h3>
                <p className="text-teal-600 font-medium text-sm mb-3">{member.role}</p>
                <p className="text-gray-600 text-sm mb-3">{member.bio}</p>
                <p className="text-gray-500 text-xs">{member.education}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
