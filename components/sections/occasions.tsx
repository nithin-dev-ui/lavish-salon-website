'use client';

import { Button } from '@/components/ui/button';
import { useBooking } from '@/components/booking-provider';

const OCCASIONS = [
  'Bridal Makeup',
  'Engagement Makeup',
  'Birthday Events',
  'Naming Ceremony',
  'Reception Makeup',
  'Party Makeup',
  'Festival Styling',
];

export function Occasions() {
  const { openBooking } = useBooking();

  return (
    <section id="occasions" className="relative overflow-hidden bg-ink py-24 text-white sm:py-32">
      <div className="absolute inset-0 opacity-10">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="https://images.pexels.com/photos/3997991/pexels-photo-3997991.jpeg?auto=compress&cs=tinysrgb&w=1600"
          alt=""
          className="h-full w-full object-cover"
        />
      </div>
      <div className="absolute inset-0 bg-ink/60" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <div className="reveal max-w-2xl">
          <span className="eyebrow">Celebrate Every Moment</span>
          <h2 className="mt-3 font-display text-4xl font-semibold sm:text-5xl">
            Look Stunning For Every Occasion
          </h2>
          <p className="mt-4 text-base text-white/80">
            Glow with confidence for life&apos;s most memorable moments — our specialists craft looks
            that photograph beautifully and last all day.
          </p>
        </div>

        <div className="reveal mt-12 flex flex-wrap gap-3">
          {OCCASIONS.map((o) => (
            <button
              key={o}
              onClick={() => openBooking(o)}
              className="group inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-5 py-2.5 text-sm font-medium text-white backdrop-blur-sm transition-all hover:border-gold hover:bg-gold hover:text-ink"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-gold transition-transform group-hover:scale-125" />
              {o}
            </button>
          ))}
        </div>

        <div className="reveal mt-12">
          <Button
            onClick={() => openBooking('Special Occasion')}
            className="rounded-full bg-gold px-8 text-ink hover:bg-gold-light"
          >
            Book Your Occasion
          </Button>
        </div>
      </div>
    </section>
  );
}
