'use client';

import { BookingProvider } from '@/components/booking-provider';
import { Navbar } from '@/components/navbar';
import { Footer } from '@/components/footer';
import { FloatingWhatsApp } from '@/components/floating-whatsapp';
import { useScrollReveal } from '@/hooks/use-scroll-reveal';

import { Hero } from '@/components/sections/hero';
import { Offers } from '@/components/sections/offers';
import { WhyChooseUs } from '@/components/sections/why-choose-us';
import { Services } from '@/components/sections/services';
import { Occasions } from '@/components/sections/occasions';
import { About } from '@/components/sections/about';
import { Testimonials } from '@/components/sections/testimonials';
import { InstagramSection } from '@/components/sections/instagram';
import { Contact } from '@/components/sections/contact';
import { FinalCTA } from '@/components/sections/final-cta';

export default function Home() {
  useScrollReveal();

  return (
    <BookingProvider>
      <Navbar />
      <main>
        <Hero />
        <Offers />
        <WhyChooseUs />
        <Services />
        <Occasions />
        <About />
        <Testimonials />
        <InstagramSection />
        <Contact />
        <FinalCTA />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </BookingProvider>
  );
}
