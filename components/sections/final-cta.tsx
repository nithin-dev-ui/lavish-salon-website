'use client';

import { Button } from '@/components/ui/button';
import { useBooking } from '@/components/booking-provider';
import { telLink } from '@/lib/site';
import { Phone } from 'lucide-react';

export function FinalCTA() {
  const { openBooking } = useBooking();

  return (
    <section className="relative overflow-hidden bg-ink py-28 text-white sm:py-36">
      {/* Decorative gold glow */}
      <div className="pointer-events-none absolute -top-24 left-1/2 h-72 w-72 -translate-x-1/2 rounded-full bg-gold/20 blur-[120px]" />
      <div className="pointer-events-none absolute inset-0 opacity-[0.08]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="https://images.pexels.com/photos/3997991/pexels-photo-3997991.jpeg?auto=compress&cs=tinysrgb&w=1600"
          alt=""
          className="h-full w-full object-cover"
        />
      </div>
      <div className="absolute inset-0 bg-ink/70" />

      <div className="reveal relative mx-auto max-w-3xl px-5 text-center sm:px-8">
        <span className="hairline mx-auto block w-16" />
        <h2 className="mt-8 font-display text-4xl font-semibold leading-tight sm:text-6xl">
          Ready For Your <span className="gold-text">Transformation?</span>
        </h2>
        <p className="mx-auto mt-6 max-w-xl text-base text-white/85 sm:text-lg">
          Book your appointment today and experience premium beauty and grooming services at Lavish Unisex Salon.
        </p>

        <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Button
            onClick={() => openBooking()}
            className="h-12 rounded-full bg-gold px-8 text-sm font-semibold text-ink hover:bg-gold-light"
          >
            Book Appointment
          </Button>
          <a
            href={telLink()}
            className="inline-flex h-12 items-center justify-center gap-2 rounded-full border border-white/40 bg-ink/20 px-8 text-sm font-semibold text-white backdrop-blur-sm transition-colors hover:border-gold hover:text-gold"
          >
            <Phone className="h-4 w-4" /> Call Now
          </a>
        </div>
      </div>
    </section>
  );
}
