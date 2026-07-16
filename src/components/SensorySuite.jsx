import { useMemo, useState } from 'react';
import { learningStyles, sensoryTriggers, calmingTools } from '../data/content';

const steps = [
  { id: 'style', label: 'Learning Style', hint: 'How does your child learn best?' },
  { id: 'triggers', label: 'Sensory Triggers', hint: 'What should we proactively avoid?' },
  { id: 'tools', label: 'Calming Tools', hint: 'What helps your child self-regulate?' },
  { id: 'rider', label: 'Your Rider', hint: 'Review and print your support map.' },
];

function generateIntakeId() {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let id = 'HC-';
  for (let i = 0; i < 4; i++) id += chars[Math.floor(Math.random() * chars.length)];
  id += '-';
  for (let i = 0; i < 4; i++) id += chars[Math.floor(Math.random() * chars.length)];
  return id;
}

export default function SensorySuite() {
  const [step, setStep] = useState(0);
  const [style, setStyle] = useState(null);
  const [triggers, setTriggers] = useState([]);
  const [tools, setTools] = useState([]);
  const [intakeId] = useState(generateIntakeId);
  const [submitted, setSubmitted] = useState(false);

  const canAdvance = useMemo(() => {
    if (step === 0) return style !== null;
    if (step === 1) return triggers.length > 0;
    if (step === 2) return tools.length > 0;
    return true;
  }, [step, style, triggers, tools]);

  const toggle = (list, setList, id) => {
    setList((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  const next = () => setStep((s) => Math.min(s + 1, steps.length - 1));
  const back = () => setStep((s) => Math.max(s - 1, 0));

  const reset = () => {
    setStyle(null);
    setTriggers([]);
    setTools([]);
    setStep(0);
    setSubmitted(false);
  };

  const selectedStyle = learningStyles.find((s) => s.id === style);
  const selectedTriggers = sensoryTriggers.filter((t) => triggers.includes(t.id));
  const selectedTools = calmingTools.filter((t) => tools.includes(t.id));

  return (
    <section id="suite" className="relative py-24 sm:py-32 bg-sage-700 overflow-hidden">
      {/* Decorative blobs */}
      <div className="absolute top-10 right-0 w-96 h-96 bg-sage-600 rounded-blob opacity-40 blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 -left-20 w-80 h-80 bg-terracotta-600 rounded-blob opacity-20 blur-3xl pointer-events-none" />

      <div className="relative max-w-6xl mx-auto px-5 sm:px-8">
        {/* Header */}
        <div className="max-w-3xl mb-12">
          <span className="inline-flex items-center gap-2 text-xs font-sans font-bold uppercase tracking-[0.2em] text-terracotta-200">
            <span className="w-8 h-px bg-terracotta-300" />
            Sensory Suite & Classroom Builder
          </span>
          <h2 className="mt-5 font-serif text-4xl sm:text-5xl font-semibold text-cream-50 leading-tight tracking-tight text-balance">
            Design a Custom Accommodation Map for your child.
          </h2>
          <p className="mt-6 text-cream-200 text-lg leading-relaxed">
            Walk through three guided steps and we’ll generate a print-ready Student Support Rider — a living document our therapists use to prepare the classroom before your child’s first day.
          </p>
        </div>

        {/* Wizard card */}
        <div className="bg-cream-50 rounded-3xl shadow-2xl shadow-sage-900/30 overflow-hidden">
          {/* Stepper */}
          <div className="px-6 sm:px-10 pt-8 pb-6 border-b border-cream-200">
            <div className="flex items-center justify-between gap-2">
              {steps.map((s, i) => {
                const isDone = i < step;
                const isActive = i === step;
                return (
                  <div key={s.id} className="flex items-center flex-1 last:flex-none">
                    <button
                      onClick={() => i < step && setStep(i)}
                      disabled={i > step}
                      className="flex items-center gap-3 group disabled:cursor-not-allowed"
                    >
                      <span
                        className={`w-10 h-10 rounded-full flex items-center justify-center font-serif font-bold text-sm transition-all duration-300 ${
                          isActive
                            ? 'bg-terracotta-500 text-cream-50 scale-110 shadow-lg shadow-terracotta-500/30'
                            : isDone
                            ? 'bg-sage-500 text-cream-50 group-hover:bg-sage-600'
                            : 'bg-cream-200 text-charcoal-muted'
                        }`}
                      >
                        {isDone ? (
                          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M20 6L9 17l-5-5" />
                          </svg>
                        ) : (
                          i + 1
                        )}
                      </span>
                    </button>
                    {i < steps.length - 1 && (
                      <div className={`flex-1 h-0.5 mx-2 sm:mx-3 rounded-full transition-colors duration-500 ${i < step ? 'bg-sage-500' : 'bg-cream-200'}`} />
                    )}
                  </div>
                );
              })}
            </div>
            <div className="flex items-center justify-between gap-2 mt-3">
              {steps.map((s, i) => (
                <span
                  key={s.id}
                  className={`text-xs font-semibold transition-colors duration-300 ${i === step ? 'text-terracotta-500' : i < step ? 'text-sage-600' : 'text-charcoal-muted'} ${i === steps.length - 1 ? '' : 'flex-1'}`}
                >
                  {s.label}
                </span>
              ))}
            </div>
          </div>

          {/* Step content */}
          <div className="p-6 sm:p-10 min-h-[22rem]">
            {/* Step 1: Learning style */}
            {step === 0 && (
              <div className="animate-fade-in">
                <h3 className="font-serif text-2xl font-semibold text-charcoal mb-2">{steps[0].hint}</h3>
                <p className="text-charcoal-muted mb-8">Choose one primary modality. You can refine this later with your child’s therapist.</p>
                <div className="grid sm:grid-cols-3 gap-4">
                  {learningStyles.map((opt) => {
                    const selected = style === opt.id;
                    return (
                      <button
                        key={opt.id}
                        onClick={() => setStyle(opt.id)}
                        className={`text-left p-6 rounded-2xl border-2 transition-all duration-300 ${
                          selected
                            ? 'border-terracotta-500 bg-terracotta-50 shadow-lg shadow-terracotta-500/10'
                            : 'border-cream-300 bg-cream-50 hover:border-sage-300 hover:bg-cream-100'
                        }`}
                      >
                        <div className="flex items-center justify-between mb-3">
                          <span className={`w-10 h-10 rounded-full flex items-center justify-center ${selected ? 'bg-terracotta-500' : 'bg-sage-100'}`}>
                            <span className={`font-serif font-bold ${selected ? 'text-cream-50' : 'text-sage-500'}`}>
                              {opt.label[0]}
                            </span>
                          </span>
                          {selected && (
                            <span className="w-6 h-6 rounded-full bg-terracotta-500 flex items-center justify-center">
                              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#FDFBF7" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                                <path d="M20 6L9 17l-5-5" />
                              </svg>
                            </span>
                          )}
                        </div>
                        <h4 className="font-serif text-lg font-semibold text-charcoal">{opt.label}</h4>
                        <p className="mt-2 text-sm text-charcoal-muted leading-relaxed">{opt.description}</p>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Step 2: Sensory triggers */}
            {step === 1 && (
              <div className="animate-fade-in">
                <h3 className="font-serif text-2xl font-semibold text-charcoal mb-2">{steps[1].hint}</h3>
                <p className="text-charcoal-muted mb-8">Select all that apply. These will be proactively mitigated in the classroom design.</p>
                <div className="grid sm:grid-cols-3 gap-4">
                  {sensoryTriggers.map((opt) => {
                    const selected = triggers.includes(opt.id);
                    return (
                      <button
                        key={opt.id}
                        onClick={() => toggle(triggers, setTriggers, opt.id)}
                        className={`text-left p-6 rounded-2xl border-2 transition-all duration-300 ${
                          selected
                            ? 'border-terracotta-500 bg-terracotta-50 shadow-lg shadow-terracotta-500/10'
                            : 'border-cream-300 bg-cream-50 hover:border-sage-300 hover:bg-cream-100'
                        }`}
                      >
                        <div className="flex items-center justify-between mb-3">
                          <span className="w-10 h-10 rounded-full bg-terracotta-100 flex items-center justify-center">
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#C86B45" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                              <circle cx="12" cy="12" r="10" />
                              <line x1="4.93" y1="4.93" x2="19.07" y2="19.07" />
                            </svg>
                          </span>
                          {selected && (
                            <span className="w-6 h-6 rounded-full bg-terracotta-500 flex items-center justify-center">
                              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#FDFBF7" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                                <path d="M20 6L9 17l-5-5" />
                              </svg>
                            </span>
                          )}
                        </div>
                        <h4 className="font-serif text-lg font-semibold text-charcoal">{opt.label}</h4>
                        <p className="mt-2 text-sm text-charcoal-muted leading-relaxed">{opt.description}</p>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Step 3: Calming tools */}
            {step === 2 && (
              <div className="animate-fade-in">
                <h3 className="font-serif text-2xl font-semibold text-charcoal mb-2">{steps[2].hint}</h3>
                <p className="text-charcoal-muted mb-8">Select all tools your child gravitates toward or has benefited from.</p>
                <div className="grid sm:grid-cols-3 gap-4">
                  {calmingTools.map((opt) => {
                    const selected = tools.includes(opt.id);
                    return (
                      <button
                        key={opt.id}
                        onClick={() => toggle(tools, setTools, opt.id)}
                        className={`text-left p-6 rounded-2xl border-2 transition-all duration-300 ${
                          selected
                            ? 'border-sage-500 bg-sage-50 shadow-lg shadow-sage-500/10'
                            : 'border-cream-300 bg-cream-50 hover:border-sage-300 hover:bg-cream-100'
                        }`}
                      >
                        <div className="flex items-center justify-between mb-3">
                          <span className="w-10 h-10 rounded-full bg-sage-100 flex items-center justify-center">
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#3F5E4D" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                              <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
                            </svg>
                          </span>
                          {selected && (
                            <span className="w-6 h-6 rounded-full bg-sage-500 flex items-center justify-center">
                              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#FDFBF7" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                                <path d="M20 6L9 17l-5-5" />
                              </svg>
                            </span>
                          )}
                        </div>
                        <h4 className="font-serif text-lg font-semibold text-charcoal">{opt.label}</h4>
                        <p className="mt-2 text-sm text-charcoal-muted leading-relaxed">{opt.description}</p>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Step 4: Rider summary */}
            {step === 3 && (
              <div className="animate-fade-in">
                <h3 className="font-serif text-2xl font-semibold text-charcoal mb-2">{steps[3].hint}</h3>
                <p className="text-charcoal-muted mb-6">This document is auto-generated and will be reviewed by your child’s assigned therapeutic team.</p>

                {/* Print-ready rider card */}
                <div className="border-2 border-sage-300 rounded-2xl bg-cream-50 p-8 print:border-charcoal print:shadow-none" id="rider-card">
                  {/* Header */}
                  <div className="flex items-start justify-between gap-4 pb-6 border-b border-cream-300">
                    <div>
                      <p className="text-xs uppercase tracking-[0.2em] text-terracotta-500 font-bold">
                        The Horizon Collective
                      </p>
                      <h4 className="mt-2 font-serif text-2xl font-semibold text-charcoal">
                        Student Support Rider
                      </h4>
                      <p className="mt-1 text-sm text-charcoal-muted">
                        Confidential · Therapeutic Use Only
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="text-xs uppercase tracking-wider text-charcoal-muted font-semibold">Intake ID</p>
                      <p className="font-serif text-lg font-bold text-sage-600 tracking-wider">{intakeId}</p>
                      <p className="mt-2 text-xs text-charcoal-muted">
                        {new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
                      </p>
                    </div>
                  </div>

                  {/* Primary learning style */}
                  <div className="py-5 border-b border-cream-200">
                    <p className="text-xs uppercase tracking-[0.18em] text-charcoal-muted font-bold mb-2">
                      Primary Learning Style
                    </p>
                    {selectedStyle ? (
                      <div className="flex items-center gap-3">
                        <span className="w-8 h-8 rounded-full bg-terracotta-100 flex items-center justify-center font-serif font-bold text-terracotta-600">
                          {selectedStyle.label[0]}
                        </span>
                        <div>
                          <p className="font-serif text-lg font-semibold text-charcoal">{selectedStyle.label}</p>
                          <p className="text-sm text-charcoal-muted">{selectedStyle.description}</p>
                        </div>
                      </div>
                    ) : (
                      <p className="text-charcoal-muted italic">Not specified</p>
                    )}
                  </div>

                  {/* Triggers to avoid */}
                  <div className="py-5 border-b border-cream-200">
                    <p className="text-xs uppercase tracking-[0.18em] text-charcoal-muted font-bold mb-3">
                      Sensory Triggers to Avoid
                    </p>
                    {selectedTriggers.length > 0 ? (
                      <ul className="flex flex-wrap gap-2">
                        {selectedTriggers.map((t) => (
                          <li key={t.id} className="inline-flex items-center gap-2 bg-terracotta-50 border border-terracotta-200 rounded-full px-4 py-2 text-sm font-semibold text-terracotta-700">
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                              <circle cx="12" cy="12" r="10" />
                              <line x1="4.93" y1="4.93" x2="19.07" y2="19.07" />
                            </svg>
                            {t.label}
                          </li>
                        ))}
                      </ul>
                    ) : (
                      <p className="text-charcoal-muted italic">None specified</p>
                    )}
                  </div>

                  {/* Calming tools */}
                  <div className="py-5 border-b border-cream-200">
                    <p className="text-xs uppercase tracking-[0.18em] text-charcoal-muted font-bold mb-3">
                      Recommended Calming Tools
                    </p>
                    {selectedTools.length > 0 ? (
                      <ul className="flex flex-wrap gap-2">
                        {selectedTools.map((t) => (
                          <li key={t.id} className="inline-flex items-center gap-2 bg-sage-50 border border-sage-200 rounded-full px-4 py-2 text-sm font-semibold text-sage-700">
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                              <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
                            </svg>
                            {t.label}
                          </li>
                        ))}
                      </ul>
                    ) : (
                      <p className="text-charcoal-muted italic">None specified</p>
                    )}
                  </div>

                  {/* Therapist checklist */}
                  <div className="py-5">
                    <p className="text-xs uppercase tracking-[0.18em] text-charcoal-muted font-bold mb-4">
                      Therapist Pre-Admission Checklist
                    </p>
                    <ul className="grid sm:grid-cols-2 gap-3">
                      {[
                        'Confirm classroom lighting audit completed',
                        'Procure requested calming tools for desk station',
                        'Schedule AAC device configuration session',
                        'Assign 1:2 educator pairing for first 30 days',
                        'Brief specialist team on trigger mitigation plan',
                        'Prepare sensory-decompression vestibule access',
                      ].map((item) => (
                        <li key={item} className="flex items-start gap-3 text-sm text-charcoal-light">
                          <span className="shrink-0 mt-0.5 w-5 h-5 rounded border-2 border-sage-300 flex items-center justify-center">
                            <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="#3F5E4D" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="opacity-0">
                              <path d="M20 6L9 17l-5-5" />
                            </svg>
                          </span>
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Footer */}
                  <div className="pt-6 border-t border-cream-300 flex items-center justify-between flex-wrap gap-3">
                    <p className="text-xs text-charcoal-muted italic">
                      Generated via the Sensory Suite Builder · Not a medical document
                    </p>
                    <p className="text-xs font-semibold text-sage-600">
                      Reviewed by: ___________________________
                    </p>
                  </div>
                </div>

                {/* Success message */}
                {submitted && (
                  <div className="mt-6 bg-sage-50 border border-sage-200 rounded-2xl p-5 flex items-center gap-4 animate-fade-in">
                    <span className="w-10 h-10 rounded-full bg-sage-500 flex items-center justify-center shrink-0">
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#FDFBF7" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M20 6L9 17l-5-5" />
                      </svg>
                    </span>
                    <div>
                      <p className="font-semibold text-sage-700">Your rider has been generated.</p>
                      <p className="text-sm text-charcoal-light">A copy has been sent to our intake team. You can print this page for your records.</p>
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Navigation */}
          <div className="px-6 sm:px-10 py-6 border-t border-cream-200 flex items-center justify-between gap-4 bg-cream-100/50">
            <button
              onClick={back}
              disabled={step === 0}
              className="inline-flex items-center gap-2 text-sm font-semibold text-charcoal-light hover:text-charcoal disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M19 12H5M12 19l-7-7 7-7" />
              </svg>
              Back
            </button>

            <div className="flex items-center gap-3">
              {step < steps.length - 1 ? (
                <button
                  onClick={next}
                  disabled={!canAdvance}
                  className="btn-primary disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:translate-y-0"
                >
                  Continue
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M5 12h14M13 5l7 7-7 7" />
                  </svg>
                </button>
              ) : (
                <div className="flex items-center gap-3">
                  <button onClick={() => window.print()} className="btn-ghost text-sm !px-5 !py-2.5">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M6 9V2h12v7M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2M6 14h12v8H6z" />
                    </svg>
                    Print Rider
                  </button>
                  <button
                    onClick={() => setSubmitted(true)}
                    className="btn-primary text-sm !px-5 !py-2.5"
                  >
                    Submit to Intake Team
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Reset link */}
        <div className="mt-8 text-center">
          <button onClick={reset} className="text-cream-200 text-sm font-semibold hover:text-terracotta-200 transition-colors underline underline-offset-4">
            Start a new rider
          </button>
        </div>
      </div>
    </section>
  );
}
