'use client';

import { Check } from 'lucide-react';

const PILLARS = [
  'Professional service',
  'Customer satisfaction',
  'Hygiene',
  'Premium experience',
  'Skilled beauty experts',
];

export function About() {
  return (
    <section id="about" className="bg-white py-24 sm:py-32">
      <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-2 lg:gap-20">
        <div className="reveal relative">
          <div className="relative overflow-hidden rounded-2xl">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="https://images.pexels.com/photos/3997990/pexels-photo-3997990.jpeg?auto=compress&cs=tinysrgb&w=1100"
              alt="Stylist at work at Lavish Unisex Salon"
              className="aspect-[4/5] w-full object-cover"
            />
          </div>
          <div className="absolute -bottom-6 -right-2 hidden rounded-2xl border border-gold/30 bg-white px-6 py-5 shadow-xl sm:block">
            <p className="font-display text-3xl font-semibold text-ink">100%</p>
            <p className="text-xs uppercase tracking-wide2 text-muted-foreground">Satisfaction focus</p>
          </div>
        </div>

        <div className="reveal">
          <span className="eyebrow">Our Story</span>
          <h2 className="mt-3 font-display text-4xl font-semibold text-ink sm:text-5xl">
            A Salon Built On Trust &amp; Elegance
          </h2>
          <p className="mt-6 text-base leading-relaxed text-muted-foreground">
            Lavish Unisex Salon is dedicated to providing high-quality beauty, grooming and wellness
            services in a luxurious and welcoming environment. From the moment you step in, our team
            of skilled beauty experts ensures you feel cared for, relaxed and completely at ease.
          </p>
          <p className="mt-4 text-base leading-relaxed text-muted-foreground">
            Every detail — from our premium products and modern techniques to our spotless, serene
            space — is designed around one belief: you deserve an experience as remarkable as the
            results.
          </p>

          <ul className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2">
            {PILLARS.map((p) => (
              <li key={p} className="flex items-center gap-3 text-sm font-medium text-ink">
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-gold/15 text-gold-dark">
                  <Check className="h-3.5 w-3.5" />
                </span>
                {p}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
