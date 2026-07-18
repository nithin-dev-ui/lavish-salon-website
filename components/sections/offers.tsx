'use client';

import { Button } from '@/components/ui/button';
import { useBooking } from '@/components/booking-provider';
import { Check, Sparkles } from 'lucide-react';

interface Offer {
  id: string;
  name: string;
  price: string;
  popular?: boolean;
  features: { label: string; sub?: string[] }[];
}

const OFFERS: Offer[] = [
  {
    id: 'essential',
    name: 'Essential Glow',
    price: '399',
    features: [
      { label: 'Skin Cleanup' },
      { label: 'Face Detan' },
      { label: 'Aloe Vera Waxing', sub: ['Full Arms', 'Under Arms', 'Half Legs'] },
      { label: 'Threading', sub: ['Eyebrows', 'Upper Lip'] },
    ],
  },
  {
    id: 'saffron',
    name: 'Saffron Radiance',
    price: '1499',
    popular: true,
    features: [
      { label: 'Saffron Glow Facial' },
      { label: 'Face Detan' },
      { label: 'Chocolate Pedicure' },
      { label: 'Manicure' },
    ],
  },
  {
    id: 'premium',
    name: 'Premium Beauty',
    price: '1499',
    features: [
      { label: 'Saffron Glow Facial' },
      { label: 'Threading', sub: ['Eyebrows', 'Upper Lip'] },
      { label: 'Face Detan' },
      { label: 'Aloe Vera Waxing', sub: ['Full Arms', 'Under Arms', 'Half Legs'] },
    ],
  },
];

export function Offers() {
  const { openBooking } = useBooking();

  return (
    <section id="offers" className="bg-white py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="reveal mx-auto max-w-2xl text-center">
          <span className="eyebrow">Limited Time</span>
          <h2 className="mt-3 font-display text-4xl font-semibold text-ink sm:text-5xl">
            Grand Opening Offers
          </h2>
          <p className="mt-4 text-base text-muted-foreground">
            Limited time premium beauty packages crafted to celebrate our launch.
          </p>
          <span className="hairline mx-auto mt-8 block w-24" />
        </div>

        <div className="mt-16 grid gap-6 lg:grid-cols-3">
          {OFFERS.map((offer) => (
            <div
              key={offer.id}
              className={`reveal relative flex flex-col rounded-2xl border bg-white p-8 transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_24px_60px_-30px_rgba(0,0,0,0.25)] ${
                offer.popular
                  ? 'border-gold shadow-[0_24px_60px_-30px_rgba(212,175,55,0.45)]'
                  : 'border-ink/10'
              }`}
            >
              {offer.popular && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-ink px-4 py-1 text-[10px] font-semibold uppercase tracking-wide2 text-gold">
                  Most Popular
                </span>
              )}

              <div className="flex items-center gap-2 text-gold-dark">
                <Sparkles className="h-4 w-4" />
                <span className="text-[11px] font-semibold uppercase tracking-wide2">
                  {offer.name}
                </span>
              </div>

              <div className="mt-5 flex items-end gap-1">
                <span className="font-display text-5xl font-semibold text-ink">₹{offer.price}</span>
                <span className="mb-2 text-xs text-muted-foreground">/ package</span>
              </div>

              <span className="hairline mt-6 block w-full" />

              <ul className="mt-6 flex-1 space-y-4">
                {offer.features.map((f) => (
                  <li key={f.label}>
                    <div className="flex items-start gap-3">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-gold-dark" />
                      <div>
                        <p className="text-sm font-medium text-ink">{f.label}</p>
                        {f.sub && (
                          <ul className="mt-1.5 space-y-1">
                            {f.sub.map((s) => (
                              <li key={s} className="text-xs text-muted-foreground">— {s}</li>
                            ))}
                          </ul>
                        )}
                      </div>
                    </div>
                  </li>
                ))}
              </ul>

              <Button
                onClick={() => openBooking(offer.name)}
                className={`mt-8 w-full rounded-full ${
                  offer.popular
                    ? 'bg-gold text-ink hover:bg-gold-light'
                    : 'bg-ink text-white hover:bg-ink/90'
                }`}
              >
                Book Now
              </Button>
            </div>
          ))}
        </div>

        <p className="reveal mt-10 text-center text-xs text-muted-foreground">
          Offers valid for a limited period during our grand opening. T&amp;C apply.
        </p>
      </div>
    </section>
  );
}
