import './globals.css';
import type { Metadata } from 'next';
import { Inter, Playfair_Display } from 'next/font/google';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-playfair',
  display: 'swap',
  weight: ['400', '500', '600', '700', '800'],
});

const SITE_URL = 'https://lavishunisexsalon.in';
const SITE_NAME = 'Lavish Unisex Salon';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: 'Lavish Unisex Salon | Premium Hair, Beauty & Grooming in Chikkaballapur',
    template: '%s | Lavish Unisex Salon',
  },
  description:
    'Lavish Unisex Salon in Chikkaballapur, Karnataka offers premium hair, beauty, bridal makeup and grooming services. Expert care, luxury experience. Book your appointment today.',
  keywords: [
    'unisex salon Chikkaballapur',
    'beauty salon Chikkaballapur',
    'bridal makeup Chikkaballapur',
    'hair salon Chikkaballapur',
    'men grooming Chikkaballapur',
    'facial Chikkaballapur',
    'Lavish Unisex Salon',
    'premium salon Karnataka',
    'engagement makeup Chikkaballapur',
    'waxing threading Chikkaballapur',
  ],
  authors: [{ name: 'Lavish Unisex Salon' }],
  creator: 'Lavish Unisex Salon',
  publisher: 'Lavish Unisex Salon',
  alternates: { canonical: SITE_URL },
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: SITE_URL,
    siteName: SITE_NAME,
    title: 'Lavish Unisex Salon | Premium Hair, Beauty & Grooming',
    description:
      'Premium unisex salon in Chikkaballapur offering luxury hair, beauty, bridal makeup and grooming services. Book your appointment today.',
    images: [
      {
        url: 'https://images.pexels.com/photos/3993449/pexels-photo-3993449.jpeg?auto=compress&cs=tinysrgb&w=1200',
        width: 1200,
        height: 630,
        alt: 'Lavish Unisex Salon - Premium Beauty & Grooming',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Lavish Unisex Salon | Premium Hair, Beauty & Grooming',
    description:
      'Premium unisex salon in Chikkaballapur offering luxury hair, beauty, bridal makeup and grooming services.',
    images: [
      'https://images.pexels.com/photos/3993449/pexels-photo-3993449.jpeg?auto=compress&cs=tinysrgb&w=1200',
    ],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  category: 'Beauty & Personal Care',
};

const structuredData = {
  '@context': 'https://schema.org',
  '@type': 'HairSalon',
  '@id': SITE_URL,
  name: 'Lavish Unisex Salon',
  image:
    'https://images.pexels.com/photos/3993449/pexels-photo-3993449.jpeg?auto=compress&cs=tinysrgb&w=1200',
  description:
    'Premium unisex salon offering luxury hair, beauty, bridal makeup and grooming services in Chikkaballapur, Karnataka.',
  url: SITE_URL,
  telephone: '+919611021334',
  priceRange: '₹₹',
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'MG Road, Pilappa Complex, First Floor',
    addressLocality: 'Chikkaballapur',
    addressRegion: 'Karnataka',
    addressCountry: 'IN',
  },
  geo: {
    '@type': 'GeoCoordinates',
    latitude: 13.4355,
    longitude: 77.7325,
  },
  openingHoursSpecification: [
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
      opens: '09:00',
      closes: '20:00',
    },
  ],
  sameAs: ['https://www.instagram.com/lavish__unisexsalon'],
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: 'Grand Opening Offers',
    itemListElement: [
      { '@type': 'Offer', name: 'Skin Cleanup Package', price: '399', priceCurrency: 'INR' },
      { '@type': 'Offer', name: 'Saffron Glow Facial Package', price: '1499', priceCurrency: 'INR' },
      { '@type': 'Offer', name: 'Premium Beauty Package', price: '1499', priceCurrency: 'INR' },
    ],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
      </head>
      <body className="font-body antialiased">{children}</body>
    </html>
  );
}
