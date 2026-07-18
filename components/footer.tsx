'use client';

import Link from 'next/link';
import Image from 'next/image';
import { Instagram, Phone, MapPin } from 'lucide-react';
import { SALON, telLink, mapsLink } from '@/lib/site';

export function Footer() {
  return (
    <footer className="bg-ink text-white">
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8">
        <div className="grid gap-12 md:grid-cols-3">
          <div>
            <Link href="#home" className="flex items-center gap-3">
              <div className="relative flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-full border-2 border-gold/50 bg-white">
                <Image
                  src="/image.png"
                  alt="Lavish Unisex Salon logo"
                  width={48}
                  height={48}
                  className="h-full w-full object-cover"
                />
              </div>
              <span className="flex flex-col leading-none">
                <span className="font-display text-lg font-semibold text-white">Lavish</span>
                <span className="text-[10px] font-medium uppercase tracking-luxe text-gold">Unisex Salon</span>
              </span>
            </Link>
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-white/60">
              Premium hair, beauty, bridal makeup and grooming services in the heart of Chikkaballapur.
            </p>
          </div>

          <div>
            <h4 className="font-display text-sm font-semibold uppercase tracking-wide2 text-gold">Explore</h4>
            <ul className="mt-4 space-y-2.5 text-sm text-white/70">
              <li><a className="hover:text-gold" href="#offers">Grand Opening Offers</a></li>
              <li><a className="hover:text-gold" href="#services">Services</a></li>
              <li><a className="hover:text-gold" href="#occasions">Special Occasions</a></li>
              <li><a className="hover:text-gold" href="#about">About Us</a></li>
              <li><a className="hover:text-gold" href="#testimonials">Reviews</a></li>
              <li><a className="hover:text-gold" href="#contact">Contact</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-display text-sm font-semibold uppercase tracking-wide2 text-gold">Visit Us</h4>
            <ul className="mt-4 space-y-3 text-sm text-white/70">
              <li className="flex gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                <a href={mapsLink()} target="_blank" rel="noopener noreferrer" className="hover:text-gold">
                  {SALON.address.line1}<br />{SALON.address.line2}
                </a>
              </li>
              <li className="flex gap-3">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                <a href={telLink()} className="hover:text-gold">{SALON.phone}</a>
              </li>
              <li className="flex gap-3">
                <Instagram className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                <a href={SALON.instagram} target="_blank" rel="noopener noreferrer" className="hover:text-gold">
                  {SALON.instagramHandle}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 text-xs text-white/50 sm:flex-row">
          <p>© {new Date().getFullYear()} {SALON.name}. All rights reserved.</p>
          <p className="tracking-wide2">CRAFTED WITH CARE • CHIKKABALLAPUR</p>
        </div>
      </div>
    </footer>
  );
}
