'use client';

import { Instagram, ArrowUpRight } from 'lucide-react';
import { SALON } from '@/lib/site';

const POSTS = [
  'https://images.pexels.com/photos/3993452/pexels-photo-3993452.jpeg?auto=compress&cs=tinysrgb&w=600',
  'https://images.pexels.com/photos/3997989/pexels-photo-3997989.jpeg?auto=compress&cs=tinysrgb&w=600',
  'https://images.pexels.com/photos/3993449/pexels-photo-3993449.jpeg?auto=compress&cs=tinysrgb&w=600',
  'https://images.pexels.com/photos/1721934/pexels-photo-1721934.jpeg?auto=compress&cs=tinysrgb&w=600',
  'https://images.pexels.com/photos/1813272/pexels-photo-1813272.jpeg?auto=compress&cs=tinysrgb&w=600',
  'https://images.pexels.com/photos/3997991/pexels-photo-3997991.jpeg?auto=compress&cs=tinysrgb&w=600',
];

export function InstagramSection() {
  return (
    <section className="bg-white py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="reveal mx-auto max-w-2xl text-center">
          <span className="eyebrow inline-flex items-center gap-2">
            <Instagram className="h-4 w-4" /> {SALON.instagramHandle}
          </span>
          <h2 className="mt-3 font-display text-4xl font-semibold text-ink sm:text-5xl">
            Follow Our Journey
          </h2>
          <p className="mt-4 text-base text-muted-foreground">
            Follow our Instagram page and receive additional promotional discounts on your next visit.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-6">
          {POSTS.map((src, i) => (
            <a
              key={i}
              href={SALON.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="reveal group relative aspect-square overflow-hidden rounded-xl bg-ink"
              aria-label="View on Instagram"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={src}
                alt="Instagram preview"
                className="h-full w-full object-cover opacity-80 transition-all duration-500 group-hover:scale-110 group-hover:opacity-100"
              />
              <div className="absolute inset-0 flex items-center justify-center bg-ink/50 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                <Instagram className="h-6 w-6 text-white" />
              </div>
            </a>
          ))}
        </div>

        <div className="reveal mt-12 text-center">
          <a
            href={SALON.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-gold/40 px-7 py-3 text-sm font-semibold text-ink transition-colors hover:bg-gold hover:text-white"
          >
            <Instagram className="h-4 w-4" /> Follow on Instagram
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>
      </div>
    </section>
  );
}
