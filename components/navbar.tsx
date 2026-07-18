'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Menu, X, Phone } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useBooking } from '@/components/booking-provider';
import { SALON, telLink } from '@/lib/site';

const NAV_LINKS = [
  { label: 'Offers', href: '#offers' },
  { label: 'Services', href: '#services' },
  { label: 'Occasions', href: '#occasions' },
  { label: 'About', href: '#about' },
  { label: 'Reviews', href: '#testimonials' },
  { label: 'Contact', href: '#contact' },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { openBooking } = useBooking();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const dark = scrolled;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        dark
          ? 'bg-white/95 backdrop-blur-md shadow-[0_1px_0_0_rgba(212,175,55,0.3)]'
          : 'bg-ink/30 backdrop-blur-sm'
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-3 sm:px-8">
        <Link href="#home" className="flex items-center gap-3" aria-label={SALON.name}>
          {/* Logo image — white bg circle so it's clean on both dark & light header */}
          <div
            className={`relative flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-full border-2 transition-colors ${
              dark ? 'border-gold/50 bg-white' : 'border-gold/60 bg-white'
            }`}
          >
            <Image
              src="/image.png"
              alt="Lavish Unisex Salon logo"
              width={44}
              height={44}
              className="h-full w-full object-cover"
              priority
            />
          </div>
          <span className="flex flex-col leading-none">
            <span
              className={`font-display text-base font-semibold tracking-wide transition-colors ${
                dark ? 'text-ink' : 'text-white'
              }`}
            >
              Lavish
            </span>
            <span className="text-[10px] font-medium uppercase tracking-luxe text-gold">
              Unisex Salon
            </span>
          </span>
        </Link>

        <nav className="hidden items-center gap-8 lg:flex">
          {NAV_LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className={`group relative text-sm font-medium transition-colors ${
                dark ? 'text-ink/75 hover:text-ink' : 'text-white/85 hover:text-white'
              }`}
            >
              {l.label}
              <span className="absolute -bottom-1 left-0 h-px w-0 bg-gold transition-all duration-300 group-hover:w-full" />
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <a
            href={telLink()}
            className={`inline-flex h-10 w-10 items-center justify-center rounded-full border transition-colors ${
              dark
                ? 'border-gold/40 text-ink hover:bg-gold hover:text-white'
                : 'border-white/40 text-white hover:bg-white hover:text-ink'
            }`}
            aria-label="Call now"
          >
            <Phone className="h-4 w-4" />
          </a>
          <Button
            onClick={() => openBooking()}
            className="h-10 rounded-full bg-gold px-6 text-sm font-semibold text-ink hover:bg-gold-light"
          >
            Book Appointment
          </Button>
        </div>

        <button
          className={`inline-flex h-10 w-10 items-center justify-center rounded-full border lg:hidden ${
            dark ? 'border-ink/15 text-ink' : 'border-white/40 text-white'
          }`}
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle menu"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile drawer */}
      <div
        className={`overflow-hidden border-t border-gold/15 bg-white transition-[max-height,opacity] duration-500 lg:hidden ${
          open ? 'max-h-[460px] opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <div className="flex flex-col gap-1 px-5 py-4">
          {NAV_LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="rounded-lg px-3 py-3 text-sm font-medium text-ink/80 hover:bg-secondary hover:text-ink"
            >
              {l.label}
            </a>
          ))}
          <div className="mt-2 flex gap-3 px-1">
            <Button
              onClick={() => {
                setOpen(false);
                openBooking();
              }}
              className="flex-1 rounded-full bg-gold text-ink hover:bg-gold-light"
            >
              Book Appointment
            </Button>
            <a
              href={telLink()}
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-gold/40 text-ink"
            >
              <Phone className="h-4 w-4" />
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}
