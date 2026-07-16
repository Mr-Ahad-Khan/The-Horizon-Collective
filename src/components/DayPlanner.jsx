import { useState } from 'react';
import { studentProfiles } from '../data/content';

const tagColors = {
  Regulation: 'bg-sage-100 text-sage-700 border-sage-200',
  Academic: 'bg-terracotta-100 text-terracotta-700 border-terracotta-200',
  'Life Skills': 'bg-cream-200 text-charcoal border-cream-300',
  Social: 'bg-sage-50 text-sage-600 border-sage-200',
};

export default function DayPlanner() {
  const [activeProfile, setActiveProfile] = useState(0);
  const profile = studentProfiles[activeProfile];

  return (
    <section id="planner" className="relative py-24 sm:py-32">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Header */}
        <div className="max-w-3xl mb-14">
          <span className="section-eyebrow">
            <span className="w-8 h-px bg-terracotta-500" />
            Adaptive Day-Planner Visualizer
          </span>
          <h2 className="mt-5 font-serif text-4xl sm:text-5xl font-semibold text-charcoal leading-tight tracking-tight text-balance">
            One schedule, three children, three completely different days.
          </h2>
          <p className="mt-6 text-charcoal-light text-lg leading-relaxed">
            The same four touchpoints — morning transition, literacy, dining, and social lab — are reshaped for each child’s sensory, attentional, and communication profile. Toggle between profiles to see how the structure bends.
          </p>
        </div>

        {/* Profile toggle */}
        <div className="grid sm:grid-cols-3 gap-4 mb-12">
          {studentProfiles.map((p, i) => {
            const isActive = i === activeProfile;
            return (
              <button
                key={p.id}
                onClick={() => setActiveProfile(i)}
                className={`text-left p-6 rounded-2xl border-2 transition-all duration-400 ${
                  isActive
                    ? 'border-terracotta-500 bg-terracotta-50 shadow-lg shadow-terracotta-500/10'
                    : 'border-cream-300 bg-cream-50 hover:border-sage-300'
                }`}
              >
                <div className="flex items-center gap-3 mb-3">
                  <span
                    className={`w-8 h-8 rounded-full flex items-center justify-center font-serif font-bold text-sm transition-colors ${
                      isActive ? 'bg-terracotta-500 text-cream-50' : 'bg-cream-200 text-charcoal-muted'
                    }`}
                  >
                    {i + 1}
                  </span>
                  <span className={`text-xs uppercase tracking-wider font-bold ${isActive ? 'text-terracotta-600' : 'text-charcoal-muted'}`}>
                    Profile {i + 1}
                  </span>
                </div>
                <h3 className={`font-serif text-lg font-semibold leading-tight ${isActive ? 'text-charcoal' : 'text-charcoal-light'}`}>
                  {p.name}
                </h3>
                <p className={`mt-1 text-sm ${isActive ? 'text-terracotta-600 font-semibold' : 'text-charcoal-muted'}`}>
                  {p.focus}
                </p>
              </button>
            );
          })}
        </div>

        {/* Profile description */}
        <div key={profile.id} className="animate-fade-in">
          <div className="bg-sage-50 border border-sage-200 rounded-2xl p-6 mb-10">
            <p className="text-sage-700 leading-relaxed text-lg">{profile.description}</p>
          </div>

          {/* Vertical timeline */}
          <div className="relative pl-8 sm:pl-12">
            {/* Vertical line */}
            <div className="absolute left-3 sm:left-5 top-2 bottom-2 w-0.5 bg-gradient-to-b from-sage-300 via-sage-400 to-terracotta-300" />

            <div className="flex flex-col gap-8">
              {profile.schedule.map((item, idx) => (
                <div
                  key={item.time}
                  className="relative animate-fade-up"
                  style={{ animationDelay: `${idx * 0.1}s`, opacity: 0 }}
                >
                  {/* Node */}
                  <div className="absolute -left-8 sm:-left-12 top-1 flex items-center justify-center">
                    <span className="w-6 h-6 rounded-full bg-cream-50 border-2 border-sage-500 flex items-center justify-center">
                      <span className="w-2.5 h-2.5 rounded-full bg-sage-500" />
                    </span>
                  </div>

                  {/* Card */}
                  <div className="card-organic p-6 sm:p-7 hover:shadow-lg hover:shadow-sage-900/5 transition-shadow duration-400">
                    <div className="flex flex-wrap items-center gap-3 mb-3">
                      <span className="font-serif text-2xl font-semibold text-sage-600">
                        {item.time}
                      </span>
                      <span className={`text-xs uppercase tracking-wider font-bold px-3 py-1 rounded-full border ${tagColors[item.tag] ?? tagColors.Regulation}`}>
                        {item.tag}
                      </span>
                    </div>
                    <h4 className="font-serif text-xl font-semibold text-charcoal leading-tight mb-3">
                      {item.title}
                    </h4>
                    <p className="text-charcoal-light leading-relaxed">
                      {item.detail}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
