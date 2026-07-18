'use client';

import { Star, Quote } from 'lucide-react';

const TESTIMONIALS = [
  {
    name: 'Priya Sharma',
    role: 'Bridal Client',
    text: 'My bridal makeup was absolutely flawless and lasted the entire day. The team made me feel so relaxed on my big day. Truly a premium experience.',
    rating: 5,
  },
  {
    name: 'Ananya Reddy',
    role: 'Regular Client',
    text: 'The Saffron Glow Facial left my skin radiant for days. The salon is spotless, the staff is professional and the results speak for themselves.',
    rating: 5,
  },
  {
    name: 'Rahul Verma',
    role: 'Grooming Client',
    text: 'Finally a place in Chikkaballapur that takes men\'s grooming seriously. The beard styling and haircut were on point. Highly recommend.',
    rating: 5,
  },
  {
    name: 'Meera Iyer',
    role: 'Engagement Makeup',
    text: 'Elegant, natural and exactly what I wanted for my engagement. The consultation beforehand made all the difference. Thank you Lavish!',
    rating: 5,
  },
  {
    name: 'Sneha Gowda',
    role: 'Party Makeup',
    text: 'Felt like a celebrity. The makeup photographed beautifully and stayed perfect through the whole event. Booking again for sure.',
    rating: 5,
  },
  {
    name: 'Karthik Nair',
    role: 'Hair Spa Client',
    text: 'The hair spa completely transformed my dry, frizzy hair. Relaxing atmosphere, expert hands and genuine advice. Worth every rupee.',
    rating: 5,
  },
];

export function Testimonials() {
  return (
    <section id="testimonials" className="bg-secondary/50 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="reveal mx-auto max-w-2xl text-center">
          <span className="eyebrow">Kind Words</span>
          <h2 className="mt-3 font-display text-4xl font-semibold text-ink sm:text-5xl">
            Loved By Our Clients
          </h2>
          <p className="mt-4 text-base text-muted-foreground">
            Real experiences from the Lavish family.
          </p>
        </div>

        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {TESTIMONIALS.map((t) => (
            <div
              key={t.name}
              className="reveal relative flex flex-col rounded-2xl border border-ink/10 bg-white p-8 transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_20px_50px_-30px_rgba(0,0,0,0.25)]"
            >
              <Quote className="h-8 w-8 text-gold/40" />
              <p className="mt-4 flex-1 text-sm leading-relaxed text-ink/80">“{t.text}”</p>
              <div className="mt-6 flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-full bg-ink font-display text-base font-semibold text-gold">
                  {t.name.charAt(0)}
                </div>
                <div>
                  <p className="text-sm font-semibold text-ink">{t.name}</p>
                  <p className="text-xs text-muted-foreground">{t.role}</p>
                </div>
                <div className="ml-auto flex gap-0.5">
                  {Array.from({ length: t.rating }).map((_, i) => (
                    <Star key={i} className="h-3.5 w-3.5 fill-gold text-gold" />
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
