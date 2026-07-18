'use client';

import { Button } from '@/components/ui/button';
import { useBooking } from '@/components/booking-provider';
import { telLink } from '@/lib/site';
import { Phone, Star } from 'lucide-react';

export function Hero() {
  const { openBooking } = useBooking();

  return (
    <section id="home" className="relative min-h-[100svh] w-full overflow-hidden bg-ink">
      {/* Background image */}
      <div className="absolute inset-0">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="https://images.pexels.com/photos/3993449/pexels-photo-3993449.jpeg?auto=compress&cs=tinysrgb&w=1920"
          alt="Premium salon interior at Lavish Unisex Salon"
          className="h-full w-full object-cover"
        />
        {/* Dark overlays for guaranteed text contrast */}
        <div className="absolute inset-0 bg-ink/80" />
        <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/70 to-ink/30" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-transparent to-ink/40" />
      </div>

      {/* Content */}
      <div className="relative mx-auto flex min-h-[100svh] max-w-7xl flex-col justify-center px-5 pt-28 pb-20 sm:px-8">
        <div className="max-w-3xl">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-gold/50 bg-ink/40 px-4 py-1.5 backdrop-blur-sm">
            <Star className="h-3.5 w-3.5 fill-gold text-gold" />
            <span className="text-[11px] font-medium uppercase tracking-wide2 text-gold">
              Now Open in Chikkaballapur
            </span>
          </div>

          <h1 className="font-display text-4xl font-semibold leading-[1.1] text-white sm:text-6xl lg:text-7xl">
            Luxury Hair, Beauty
            <br />
            &amp; Grooming
            <span className="gold-text"> Experience</span>
          </h1>

          <p className="mt-6 max-w-xl text-base leading-relaxed text-white/85 sm:text-lg">
            Experience premium salon services designed to help you look and feel your best —
            crafted by expert hands in a serene, luxurious setting.
          </p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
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

          <div className="mt-12 flex items-center gap-3">
            <span className="hairline w-12" />
            <p className="text-[11px] font-medium uppercase tracking-luxe text-white/80">
              Premium Services • Expert Care • Luxury Experience
            </p>
          </div>
        </div>
      </div>

      {/* Bottom fade into next section */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-b from-transparent to-white" />
    </section>
  );
}
