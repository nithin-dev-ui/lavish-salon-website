'use client';

import { Phone, MessageCircle, MapPin, Instagram, Clock, Navigation, ExternalLink } from 'lucide-react';
import { SALON, telLink, waLink, mapsLink } from '@/lib/site';

export function Contact() {
  return (
    <section id="contact" className="bg-secondary/50 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="reveal mx-auto max-w-2xl text-center">
          <span className="eyebrow">Visit Us</span>
          <h2 className="mt-3 font-display text-4xl font-semibold text-ink sm:text-5xl">
            Find Us in Chikkaballapur
          </h2>
          <p className="mt-4 text-base text-muted-foreground">
            Walk in or book ahead — we&apos;re open seven days a week.
          </p>
        </div>

        <div className="mt-16 grid gap-6 lg:grid-cols-2">
          {/* Info card */}
          <div className="reveal flex flex-col justify-between rounded-2xl border border-ink/10 bg-white p-8 sm:p-10">
            <div>
              <h3 className="font-display text-2xl font-semibold text-ink">{SALON.name}</h3>
              <span className="hairline mt-4 block w-16" />

              <ul className="mt-6 space-y-5 text-sm">
                <li className="flex gap-4">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gold/10 text-gold-dark">
                    <MapPin className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="font-medium text-ink">Address</p>
                    <p className="mt-0.5 text-muted-foreground">
                      {SALON.address.line1}<br />{SALON.address.line2}
                    </p>
                    <a
                      href={mapsLink()}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-1 inline-flex items-center gap-1 text-xs font-semibold text-gold-dark hover:underline"
                    >
                      <Navigation className="h-3 w-3" /> Get directions
                    </a>
                  </div>
                </li>

                <li className="flex gap-4">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gold/10 text-gold-dark">
                    <Phone className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="font-medium text-ink">Phone</p>
                    <a href={telLink()} className="mt-0.5 block text-muted-foreground hover:text-gold-dark">
                      {SALON.phone}
                    </a>
                  </div>
                </li>

                <li className="flex gap-4">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gold/10 text-gold-dark">
                    <Instagram className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="font-medium text-ink">Instagram</p>
                    <a
                      href={SALON.instagram}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-0.5 block text-muted-foreground hover:text-gold-dark"
                    >
                      {SALON.instagramHandle}
                    </a>
                  </div>
                </li>

                <li className="flex gap-4">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gold/10 text-gold-dark">
                    <Clock className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="font-medium text-ink">Hours</p>
                    <p className="mt-0.5 text-muted-foreground">Open 7 days · 9:00 AM – 8:00 PM</p>
                  </div>
                </li>
              </ul>
            </div>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a
                href={telLink()}
                className="inline-flex h-12 flex-1 items-center justify-center gap-2 rounded-full bg-ink text-sm font-semibold text-white transition-colors hover:bg-ink/90"
              >
                <Phone className="h-4 w-4" /> Call Now
              </a>
              <a
                href={waLink('Hi Lavish Unisex Salon, I would like to book an appointment.')}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-12 flex-1 items-center justify-center gap-2 rounded-full bg-[#25D366] text-sm font-semibold text-white transition-opacity hover:opacity-90"
              >
                <MessageCircle className="h-4 w-4" /> WhatsApp
              </a>
            </div>
          </div>

          {/* Map — uses Google Maps static link as a fallback-proof embed */}
          <div className="reveal flex flex-col overflow-hidden rounded-2xl border border-ink/10 bg-white">
            <iframe
              title="Lavish Unisex Salon on Google Maps"
              width="100%"
              height="100%"
              className="min-h-[320px] flex-1"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              src="https://maps.google.com/maps?q=MG+Road+Chikkaballapur+Karnataka&t=m&z=15&ie=UTF8&iwloc=&output=embed"
            />
            <a
              href={mapsLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 border-t border-ink/10 py-3 text-xs font-semibold text-gold-dark transition-colors hover:bg-secondary"
            >
              <ExternalLink className="h-3.5 w-3.5" /> Open in Google Maps
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
