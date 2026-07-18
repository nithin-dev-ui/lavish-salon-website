'use client';

import { Scissors, Sparkles, Crown, User, ChevronRight } from 'lucide-react';
import { useBooking } from '@/components/booking-provider';

const CATEGORIES = [
  {
    icon: Scissors,
    title: 'Hair Services',
    items: ['Hair Cut', 'Hair Styling', 'Hair Coloring', 'Hair Smoothening', 'Hair Spa'],
    image:
      'https://images.pexels.com/photos/3993455/pexels-photo-3993455.jpeg?auto=compress&cs=tinysrgb&w=900',
  },
  {
    icon: Sparkles,
    title: 'Beauty Services',
    items: ['Facial', 'Cleanup', 'Waxing', 'Threading', 'Skin Care'],
    image:
      'https://images.pexels.com/photos/3997989/pexels-photo-3997989.jpeg?auto=compress&cs=tinysrgb&w=900',
  },
  {
    icon: Crown,
    title: 'Bridal Services',
    items: ['Bridal Makeup', 'Engagement Makeup', 'Reception Makeup', 'Party Makeup'],
    image:
      'https://images.pexels.com/photos/1721934/pexels-photo-1721934.jpeg?auto=compress&cs=tinysrgb&w=900',
  },
  {
    icon: User,
    title: 'Grooming Services',
    items: ["Men's Grooming", 'Beard Styling', 'Hair Treatments'],
    image:
      'https://images.pexels.com/photos/1813272/pexels-photo-1813272.jpeg?auto=compress&cs=tinysrgb&w=900',
  },
];

export function Services() {
  const { openBooking } = useBooking();

  return (
    <section id="services" className="bg-white py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="reveal mx-auto max-w-2xl text-center">
          <span className="eyebrow">Our Craft</span>
          <h2 className="mt-3 font-display text-4xl font-semibold text-ink sm:text-5xl">
            Signature Services
          </h2>
          <p className="mt-4 text-base text-muted-foreground">
            From everyday grooming to bridal transformations — every service is delivered with precision and care.
          </p>
        </div>

        <div className="mt-16 grid gap-6 sm:grid-cols-2">
          {CATEGORIES.map((cat) => (
            <div
              key={cat.title}
              className="reveal group relative overflow-hidden rounded-2xl"
              style={{ backgroundColor: '#0a0a0a' }}
            >
              {/* Background photo — kept very dim so text always pops */}
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={cat.image}
                alt={cat.title}
                className="absolute inset-0 h-full w-full object-cover opacity-20 transition-all duration-700 group-hover:scale-105 group-hover:opacity-30"
              />
              {/* Solid dark gradient from bottom — ensures list text is always readable */}
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/90 to-black/50" />

              <div className="relative p-8 sm:p-10">
                {/* Category header */}
                <div className="flex items-center gap-3">
                  <span className="flex h-11 w-11 items-center justify-center rounded-full border border-gold/60 text-gold">
                    <cat.icon className="h-5 w-5" />
                  </span>
                  <h3 className="font-display text-2xl font-semibold text-white">{cat.title}</h3>
                </div>

                {/* Gold divider */}
                <span className="hairline my-5 block w-full" />

                {/* Service list — solid white for guaranteed readability */}
                <ul className="grid grid-cols-2 gap-x-6 gap-y-3">
                  {cat.items.map((item) => (
                    <li key={item} className="flex items-center gap-2">
                      <ChevronRight className="h-3.5 w-3.5 shrink-0 text-gold" />
                      <span className="text-sm font-medium text-white">{item}</span>
                    </li>
                  ))}
                </ul>

                {/* CTA */}
                <button
                  onClick={() => openBooking(cat.title)}
                  className="mt-7 inline-flex items-center gap-2 rounded-full border border-gold/40 bg-gold/10 px-4 py-2 text-sm font-semibold text-gold transition-all hover:bg-gold hover:text-ink"
                >
                  Book this service
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
