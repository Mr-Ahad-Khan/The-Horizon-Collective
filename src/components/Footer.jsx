import { useState } from 'react';

export default function Footer({ highContrast, setHighContrast, largeText, setLargeText }) {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const subscribe = (e) => {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
      setEmail('');
      setTimeout(() => setSubscribed(false), 4000);
    }
  };

  return (
    <footer className="relative bg-sage-700 text-cream-100 overflow-hidden">
      {/* Decorative organic shape */}
      <div className="absolute -top-20 -right-20 w-80 h-80 bg-sage-600 rounded-blob opacity-40 blur-2xl pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-5 sm:px-8 pt-20 pb-10">
        {/* Newsletter — top band */}
        <div className="grid lg:grid-cols-12 gap-10 pb-14 border-b border-sage-600">
          <div className="lg:col-span-6">
            <h3 className="font-serif text-3xl sm:text-4xl font-semibold text-cream-50 leading-tight">
              Join the Neuro-Inclusive Ledger.
            </h3>
            <p className="mt-4 text-cream-200 text-lg leading-relaxed max-w-md">
              A quarterly letter on progressive special education, research updates, and community events. No marketing, ever.
            </p>
          </div>
          <div className="lg:col-span-6 lg:pl-8 flex items-center">
            <form onSubmit={subscribe} className="w-full">
              <div className="flex flex-col sm:flex-row gap-3">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@family.org"
                  className="flex-1 px-5 py-3.5 rounded-full bg-sage-800 border border-sage-600 text-cream-50 placeholder-cream-200/50 focus:outline-none focus:ring-4 focus:ring-sage-500/40 focus:border-sage-400 transition-all"
                  aria-label="Email address"
                />
                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-2 bg-terracotta-500 text-cream-50 font-semibold px-7 py-3.5 rounded-full hover:bg-terracotta-600 transition-all duration-300 hover:-translate-y-0.5 shadow-lg shadow-terracotta-500/20"
                >
                  {subscribed ? 'Subscribed' : 'Subscribe'}
                  {subscribed ? (
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M20 6L9 17l-5-5" />
                    </svg>
                  ) : (
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M5 12h14M13 5l7 7-7 7" />
                    </svg>
                  )}
                </button>
              </div>
              {subscribed && (
                <p className="mt-3 text-cream-200 text-sm animate-fade-in">
                  Thank you. You’ll receive our next ledger at the start of the season.
                </p>
              )}
            </form>
          </div>
        </div>

        {/* Main footer grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10 py-14">
          {/* Brand + address */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-5">
              <span className="w-10 h-10 rounded-blob bg-terracotta-500 flex items-center justify-center">
                <span className="font-serif text-cream-50 text-lg font-bold leading-none">H</span>
              </span>
              <span className="font-serif text-lg font-semibold text-cream-50">The Horizon Collective</span>
            </div>
            <address className="not-italic text-cream-200 leading-relaxed text-sm">
              100 Whispering Pines Lane<br />
              Therapeutic Campus<br />
              Willowbrook, OR 97140
            </address>
            <div className="mt-5 space-y-1 text-sm text-cream-200">
              <p>
                <a href="tel:+15035550147" className="hover:text-terracotta-200 transition-colors">
                  (503) 555-0147
                </a>
              </p>
              <p>
                <a href="mailto:admissions@horizoncollective.org" className="hover:text-terracotta-200 transition-colors">
                  admissions@horizoncollective.org
                </a>
              </p>
            </div>
          </div>

          {/* Explore */}
          <div>
            <h4 className="font-serif text-base font-semibold text-cream-50 mb-4">Explore</h4>
            <ul className="space-y-3 text-sm text-cream-200">
              {[
                ['Spectrum of Care', '#spectrum'],
                ['Day Planner', '#planner'],
                ['Sensory Suite', '#suite'],
                ['Triumphs', '#triumphs'],
              ].map(([label, href]) => (
                <li key={href}>
                  <a href={href} className="hover:text-terracotta-200 transition-colors">{label}</a>
                </li>
              ))}
            </ul>
          </div>

          {/* Programs */}
          <div>
            <h4 className="font-serif text-base font-semibold text-cream-50 mb-4">Programs</h4>
            <ul className="space-y-3 text-sm text-cream-200">
              <li>Early Intervention (Ages 3–7)</li>
              <li>Core Therapeutic (Ages 8–14)</li>
              <li>Transitions Program (Ages 15–21)</li>
              <li>Family Respite Weekends</li>
            </ul>
          </div>

          {/* Accessibility controls */}
          <div>
            <h4 className="font-serif text-base font-semibold text-cream-50 mb-4">Accessibility</h4>
            <div className="space-y-4">
              <div className="flex items-center justify-between gap-3 p-3 rounded-xl bg-sage-800 border border-sage-600">
                <div>
                  <p className="text-sm font-semibold text-cream-100">High Contrast</p>
                  <p className="text-xs text-cream-200/70">Boost text visibility</p>
                </div>
                <button
                  onClick={() => setHighContrast((v) => !v)}
                  className={`relative w-12 h-7 rounded-full transition-colors duration-300 ${highContrast ? 'bg-terracotta-500' : 'bg-sage-600'}`}
                  aria-pressed={highContrast}
                  aria-label="Toggle high contrast mode"
                >
                  <span className={`absolute top-1 left-1 w-5 h-5 rounded-full bg-cream-50 transition-transform duration-300 ${highContrast ? 'translate-x-5' : ''}`} />
                </button>
              </div>
              <div className="flex items-center justify-between gap-3 p-3 rounded-xl bg-sage-800 border border-sage-600">
                <div>
                  <p className="text-sm font-semibold text-cream-100">Large Text</p>
                  <p className="text-xs text-cream-200/70">Increase body font size</p>
                </div>
                <button
                  onClick={() => setLargeText((v) => !v)}
                  className={`relative w-12 h-7 rounded-full transition-colors duration-300 ${largeText ? 'bg-terracotta-500' : 'bg-sage-600'}`}
                  aria-pressed={largeText}
                  aria-label="Toggle large text mode"
                >
                  <span className={`absolute top-1 left-1 w-5 h-5 rounded-full bg-cream-50 transition-transform duration-300 ${largeText ? 'translate-x-5' : ''}`} />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 border-t border-sage-600 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-cream-200/80">
          <p>© {new Date().getFullYear()} The Horizon Collective. A 501(c)(3) nonprofit organization.</p>
          <div className="flex items-center gap-6">
            <a href="#" className="hover:text-terracotta-200 transition-colors">Privacy</a>
            <a href="#" className="hover:text-terracotta-200 transition-colors">Non-Discrimination Policy</a>
            <a href="#" className="hover:text-terracotta-200 transition-colors">Accessibility Statement</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
