import { useState } from 'react';
import { pathways } from '../data/content';

export default function SpectrumOfCare() {
  const [active, setActive] = useState(pathways[0].id);
  const current = pathways.find((p) => p.id === active) ?? pathways[0];

  return (
    <section id="spectrum" className="relative py-24 sm:py-32 bg-cream-100/60">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Section header — asymmetrical */}
        <div className="grid lg:grid-cols-12 gap-8 items-end mb-14">
          <div className="lg:col-span-7">
            <span className="section-eyebrow">
              <span className="w-8 h-px bg-terracotta-500" />
              The Spectrum of Care
            </span>
            <h2 className="mt-5 font-serif text-4xl sm:text-5xl font-semibold text-charcoal leading-tight tracking-tight text-balance">
              Four developmental pathways, one child at the center.
            </h2>
          </div>
          <div className="lg:col-span-5 lg:pl-8">
            <p className="text-charcoal-light text-lg leading-relaxed">
              No child fits neatly into a single column. Our pathways interlock and overlap, but each is led by specialists who understand that the method must always bend toward the child — never the other way around.
            </p>
          </div>
        </div>

        {/* Interactive explorer */}
        <div className="grid lg:grid-cols-12 gap-8">
          {/* Tab rail — left */}
          <div className="lg:col-span-4 flex flex-col gap-3">
            {pathways.map((p, i) => {
              const isActive = p.id === active;
              return (
                <button
                  key={p.id}
                  onClick={() => setActive(p.id)}
                  className={`group text-left p-5 rounded-2xl border transition-all duration-400 ${
                    isActive
                      ? 'bg-sage-500 border-sage-500 shadow-xl shadow-sage-500/20'
                      : 'bg-cream-50 border-cream-300 hover:border-sage-300 hover:bg-cream-50'
                  }`}
                >
                  <div className="flex items-start gap-4">
                    <span
                      className={`shrink-0 w-9 h-9 rounded-full flex items-center justify-center font-serif font-bold text-sm transition-colors duration-400 ${
                        isActive ? 'bg-cream-50 text-sage-600' : 'bg-sage-100 text-sage-500'
                      }`}
                    >
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <div>
                      <h3 className={`font-serif text-lg font-semibold leading-tight transition-colors duration-300 ${isActive ? 'text-cream-50' : 'text-charcoal'}`}>
                        {p.title}
                      </h3>
                      <p className={`mt-1 text-xs uppercase tracking-wider font-semibold transition-colors duration-300 ${isActive ? 'text-cream-200' : 'text-charcoal-muted'}`}>
                        {p.subtitle}
                      </p>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Detail card — right, large editorial */}
          <div className="lg:col-span-8">
            <div
              key={current.id}
              className="card-organic p-8 sm:p-10 animate-fade-in min-h-[28rem] flex flex-col"
            >
              <div className="flex items-start justify-between gap-4 flex-wrap">
                <div>
                  <p className="text-xs uppercase tracking-[0.2em] text-terracotta-500 font-bold">
                    {current.subtitle}
                  </p>
                  <h3 className="mt-3 font-serif text-3xl sm:text-4xl font-semibold text-charcoal leading-tight">
                    {current.title}
                  </h3>
                </div>
                <div className="bg-sage-50 border border-sage-200 rounded-full px-4 py-2">
                  <span className="text-xs uppercase tracking-wider text-sage-600 font-bold">Ratio</span>
                  <p className="font-serif text-sage-700 font-semibold text-sm">{current.ratio}</p>
                </div>
              </div>

              <p className="mt-6 text-charcoal-light text-lg leading-relaxed">
                {current.description}
              </p>

              {/* Equipment list */}
              <div className="mt-8">
                <p className="text-xs uppercase tracking-[0.2em] text-charcoal-muted font-bold mb-4">
                  Specialized Equipment
                </p>
                <ul className="grid sm:grid-cols-2 gap-3">
                  {current.equipment.map((item) => (
                    <li key={item} className="flex items-start gap-3 text-sm text-charcoal-light">
                      <span className="shrink-0 mt-1 w-5 h-5 rounded-full bg-terracotta-100 flex items-center justify-center">
                        <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="#C86B45" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M20 6L9 17l-5-5" />
                        </svg>
                      </span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Specialist quote */}
              <div className="mt-auto pt-8">
                <blockquote className="relative bg-sage-50 border-l-4 border-sage-500 rounded-r-2xl p-6">
                  <span className="absolute -top-3 left-4 font-serif text-5xl text-sage-300 leading-none select-none">“</span>
                  <p className="font-serif text-lg italic text-sage-700 leading-relaxed pl-2">
                    {current.quote}
                  </p>
                  <footer className="mt-4 pl-2">
                    <p className="text-sm font-semibold text-charcoal">{current.specialist}</p>
                  </footer>
                </blockquote>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
