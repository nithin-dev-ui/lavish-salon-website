'use client';

import { Award, Sparkle, ShieldCheck, HeartHandshake, Wand2, Smile } from 'lucide-react';

const REASONS = [
  { icon: Award, title: 'Certified Beauty Professionals', desc: 'Trained, experienced stylists and therapists who treat every client with care.' },
  { icon: Sparkle, title: 'Premium Products', desc: 'We use only trusted, high-quality brands for results your skin and hair will love.' },
  { icon: ShieldCheck, title: 'Hygienic Environment', desc: 'Sanitised tools, fresh linens and a spotless space — every single visit.' },
  { icon: HeartHandshake, title: 'Personalized Consultation', desc: 'We listen first, then tailor each service to suit your style and occasion.' },
  { icon: Wand2, title: 'Modern Techniques', desc: 'Contemporary methods and the latest trends blended with timeless craft.' },
  { icon: Smile, title: 'Customer Satisfaction', desc: 'Your confidence when you walk out is the only measure of our success.' },
];

export function WhyChooseUs() {
  return (
    <section className="bg-secondary/50 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="reveal mx-auto max-w-2xl text-center">
          <span className="eyebrow">The Lavish Difference</span>
          <h2 className="mt-3 font-display text-4xl font-semibold text-ink sm:text-5xl">
            Why Choose Us
          </h2>
          <p className="mt-4 text-base text-muted-foreground">
            Six promises that shape every appointment at Lavish Unisex Salon.
          </p>
        </div>

        <div className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {REASONS.map((r) => (
            <div
              key={r.title}
              className="reveal group rounded-2xl border border-ink/10 bg-white p-8 transition-all duration-500 hover:-translate-y-1 hover:border-gold/40 hover:shadow-[0_20px_50px_-30px_rgba(0,0,0,0.3)]"
            >
              <span className="flex h-12 w-12 items-center justify-center rounded-full border border-gold/40 text-gold-dark transition-colors group-hover:bg-gold group-hover:text-white">
                <r.icon className="h-5 w-5" />
              </span>
              <h3 className="mt-5 font-display text-xl font-semibold text-ink">{r.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{r.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
