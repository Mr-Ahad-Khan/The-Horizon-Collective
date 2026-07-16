import { useEffect, useState } from 'react';

const links = [
  { label: 'Spectrum of Care', href: '#spectrum' },
  { label: 'Day Planner', href: '#planner' },
  { label: 'Sensory Suite', href: '#suite' },
  { label: 'Triumphs', href: '#triumphs' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-cream-50/85 backdrop-blur-md shadow-sm shadow-sage-900/5 border-b border-cream-300/60'
          : 'bg-transparent'
      }`}
    >
      <nav className="max-w-7xl mx-auto px-5 sm:px-8 flex items-center justify-between h-18 py-4">
        <a href="#top" className="flex items-center gap-3 group">
          <span className="w-10 h-10 rounded-blob bg-sage-500 flex items-center justify-center shadow-md shadow-sage-500/20 group-hover:rotate-6 transition-transform duration-500">
            <span className="font-serif text-cream-50 text-lg font-bold leading-none">H</span>
          </span>
          <span className="flex flex-col leading-tight">
            <span className="font-serif text-charcoal text-lg font-semibold tracking-tight">
              The Horizon Collective
            </span>
            <span className="text-[10px] uppercase tracking-[0.22em] text-sage-500 font-sans font-semibold">
              Progressive School for Special Children
            </span>
          </span>
        </a>

        <div className="hidden md:flex items-center gap-8">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-sm font-semibold text-charcoal-light hover:text-terracotta-500 transition-colors duration-300 relative after:absolute after:bottom-[-6px] after:left-0 after:w-0 after:h-0.5 after:bg-terracotta-500 after:transition-all after:duration-300 hover:after:w-full"
            >
              {l.label}
            </a>
          ))}
          <a href="#suite" className="btn-primary text-sm !px-5 !py-2.5">
            Build a Support Rider
          </a>
        </div>

        <button
          onClick={() => setOpen((v) => !v)}
          className="md:hidden w-10 h-10 flex flex-col items-center justify-center gap-1.5 rounded-full hover:bg-cream-200 transition-colors"
          aria-label="Toggle menu"
        >
          <span className={`w-5 h-0.5 bg-charcoal transition-all duration-300 ${open ? 'rotate-45 translate-y-2' : ''}`} />
          <span className={`w-5 h-0.5 bg-charcoal transition-all duration-300 ${open ? 'opacity-0' : ''}`} />
          <span className={`w-5 h-0.5 bg-charcoal transition-all duration-300 ${open ? '-rotate-45 -translate-y-2' : ''}`} />
        </button>
      </nav>

      <div
        className={`md:hidden overflow-hidden transition-all duration-500 bg-cream-50/95 backdrop-blur-md ${
          open ? 'max-h-96 border-b border-cream-300' : 'max-h-0'
        }`}
      >
        <div className="px-6 py-5 flex flex-col gap-3">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="text-charcoal font-semibold py-2 border-b border-cream-200 last:border-0"
            >
              {l.label}
            </a>
          ))}
          <a href="#suite" onClick={() => setOpen(false)} className="btn-primary mt-2 justify-center">
            Build a Support Rider
          </a>
        </div>
      </div>
    </header>
  );
}
