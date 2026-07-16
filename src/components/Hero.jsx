export default function Hero() {
  return (
    <section id="top" className="relative pt-32 pb-20 sm:pt-40 sm:pb-28 overflow-hidden">
      {/* Soft organic background blobs */}
      <div className="absolute top-24 -left-32 w-96 h-96 bg-sage-100 rounded-blob opacity-50 blur-3xl animate-float-slow pointer-events-none" />
      <div className="absolute bottom-10 -right-24 w-80 h-80 bg-terracotta-100 rounded-blob opacity-40 blur-3xl animate-float-slow pointer-events-none" style={{ animationDelay: '3s' }} />

      <div className="relative max-w-7xl mx-auto px-5 sm:px-8 grid lg:grid-cols-12 gap-10 lg:gap-8 items-center">
        {/* Text column — 7/12 on desktop */}
        <div className="lg:col-span-7 animate-fade-up">
          <span className="section-eyebrow">
            <span className="w-8 h-px bg-terracotta-500" />
            Therapeutic Campus · Est. 2009
          </span>

          <h1 className="mt-6 font-serif font-semibold text-charcoal text-[2.5rem] sm:text-6xl lg:text-[4.25rem] leading-[1.05] tracking-tight text-balance">
            Nurturing the Unique Architecture of Every Mind.
          </h1>

          <p className="mt-7 text-lg sm:text-xl text-charcoal-light max-w-xl leading-relaxed">
            An inclusive sanctuary where neurodivergent and uniquely-abled children convert specialized support into profound independence.
          </p>

          <div className="mt-10 flex flex-col sm:flex-row gap-4">
            <a href="#suite" className="btn-primary">
              Schedule a Diagnostic Discovery Call
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 12h14M13 5l7 7-7 7" />
              </svg>
            </a>
            <a href="#spectrum" className="btn-ghost">
              Explore Our Pathways
            </a>
          </div>

          {/* Trust strip */}
          <div className="mt-14 flex flex-wrap items-center gap-x-10 gap-y-4">
            {[
              ['1:2', 'Student-to-Educator Ratio'],
              ['14', 'Therapeutic Disciplines'],
              ['100%', 'AAC-First Communication'],
            ].map(([num, label]) => (
              <div key={label} className="flex items-center gap-3">
                <span className="font-serif text-3xl font-semibold text-sage-500">{num}</span>
                <span className="text-sm text-charcoal-muted max-w-[8rem] leading-tight">{label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Image column — 5/12, asymmetrical organic frame */}
        <div className="lg:col-span-5 relative animate-fade-in" style={{ animationDelay: '0.3s' }}>
          <div className="relative">
            {/* Main organic image container */}
            <div className="relative aspect-[4/5] overflow-hidden rounded-organic-lg shadow-2xl shadow-sage-900/15 animate-morph">
              <img
                src="https://images.pexels.com/photos/8617715/pexels-photo-8617715.jpeg?auto=compress&cs=tinysrgb&w=900"
                alt="A serene sensory-friendly learning garden with soft natural light, greenery, and child-height wooden benches"
                className="w-full h-full object-cover"
                loading="eager"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-sage-900/30 via-transparent to-transparent" />
            </div>

            {/* Floating accent card */}
            <div className="absolute -bottom-6 -left-6 sm:-left-10 bg-cream-50 rounded-2xl shadow-xl shadow-sage-900/10 p-5 max-w-[15rem] border border-cream-300">
              <div className="flex items-center gap-3">
                <span className="w-10 h-10 rounded-full bg-terracotta-100 flex items-center justify-center">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#C86B45" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M12 2a10 10 0 1 0 10 10" />
                    <path d="M12 6v6l4 2" />
                  </svg>
                </span>
                <div>
                  <p className="text-xs uppercase tracking-wider text-charcoal-muted font-semibold">Next Tour</p>
                  <p className="text-sm font-semibold text-charcoal">Sat · 10:00 AM</p>
                </div>
              </div>
              <p className="mt-3 text-xs text-charcoal-muted leading-relaxed">
                Sensory-adapted campus walk-through with low-arousal pacing.
              </p>
            </div>

            {/* Floating top-right badge */}
            <div className="absolute -top-4 -right-2 sm:-right-6 bg-sage-500 text-cream-50 rounded-full w-24 h-24 flex flex-col items-center justify-center text-center shadow-lg shadow-sage-500/30 animate-float-slow">
              <span className="font-serif text-2xl font-bold leading-none">15</span>
              <span className="text-[9px] uppercase tracking-widest mt-1 px-2 leading-tight">Years of Care</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
