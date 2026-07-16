import { useEffect, useState, useCallback } from 'react';
import { testimonials } from '../data/content';

export default function Triumphs() {
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [paused, setPaused] = useState(false);

  const go = useCallback((dir) => {
    setDirection(dir);
    setIndex((prev) => (prev + dir + testimonials.length) % testimonials.length);
  }, []);

  useEffect(() => {
    if (paused) return;
    const t = setInterval(() => go(1), 7000);
    return () => clearInterval(t);
  }, [paused, go]);

  const current = testimonials[index];

  return (
    <section id="triumphs" className="relative py-24 sm:py-32 bg-cream-100/60">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Header */}
        <div className="grid lg:grid-cols-12 gap-8 items-end mb-14">
          <div className="lg:col-span-7">
            <span className="section-eyebrow">
              <span className="w-8 h-px bg-terracotta-500" />
              The Horizon Triumphs
            </span>
            <h2 className="mt-5 font-serif text-4xl sm:text-5xl font-semibold text-charcoal leading-tight tracking-tight text-balance">
              Stories told in their own words, at their own pace.
            </h2>
          </div>
          <div className="lg:col-span-5 lg:pl-8">
            <p className="text-charcoal-light text-lg leading-relaxed">
              We measure success not in milestones reached, but in confidence gained. These are the voices of families and alumni who found a place where being different was never the same as being less.
            </p>
          </div>
        </div>

        {/* Carousel — asymmetrical */}
        <div
          className="relative grid lg:grid-cols-12 gap-8 items-center"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          {/* Large quote mark visual */}
          <div className="lg:col-span-4 relative hidden lg:block">
            <div className="aspect-square rounded-blob bg-gradient-to-br from-sage-200 to-sage-400 flex items-center justify-center shadow-xl shadow-sage-500/20 animate-morph">
              <span className="font-serif text-[12rem] text-sage-600 leading-none select-none">“</span>
            </div>
          </div>

          {/* Testimonial card */}
          <div className="lg:col-span-8 relative overflow-hidden">
            <div
              key={current.id}
              className="animate-fade-in"
            >
              <blockquote className="relative">
                <span className="lg:hidden font-serif text-6xl text-terracotta-200 leading-none block mb-2">“</span>
                <p className="font-serif text-2xl sm:text-3xl text-charcoal leading-relaxed font-medium italic">
                  {current.quote}
                </p>
              </blockquote>

              <div className="mt-8 flex items-center gap-4">
                <div className={`w-14 h-14 rounded-full flex items-center justify-center font-serif text-xl font-bold ${current.accent === 'sage' ? 'bg-sage-500 text-cream-50' : 'bg-terracotta-500 text-cream-50'}`}>
                  {current.name.split(' ').map((n) => n[0]).slice(0, 2).join('')}
                </div>
                <div>
                  <p className="font-serif text-lg font-semibold text-charcoal">{current.name}</p>
                  <p className="text-sm text-charcoal-muted">{current.role}</p>
                </div>
              </div>
            </div>

            {/* Controls */}
            <div className="mt-10 flex items-center gap-4">
              <button
                onClick={() => go(-1)}
                className="w-11 h-11 rounded-full border-2 border-sage-300 flex items-center justify-center text-sage-600 hover:bg-sage-500 hover:text-cream-50 hover:border-sage-500 transition-all duration-300"
                aria-label="Previous testimonial"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M19 12H5M12 19l-7-7 7-7" />
                </svg>
              </button>
              <button
                onClick={() => go(1)}
                className="w-11 h-11 rounded-full border-2 border-sage-300 flex items-center justify-center text-sage-600 hover:bg-sage-500 hover:text-cream-50 hover:border-sage-500 transition-all duration-300"
                aria-label="Next testimonial"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M5 12h14M13 5l7 7-7 7" />
                </svg>
              </button>

              {/* Dots */}
              <div className="flex items-center gap-2 ml-4">
                {testimonials.map((t, i) => (
                  <button
                    key={t.id}
                    onClick={() => { setDirection(i > index ? 1 : -1); setIndex(i); }}
                    className={`h-2 rounded-full transition-all duration-400 ${i === index ? 'w-8 bg-terracotta-500' : 'w-2 bg-cream-300 hover:bg-cream-400'}`}
                    aria-label={`Go to testimonial ${i + 1}`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
