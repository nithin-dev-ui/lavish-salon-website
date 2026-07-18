export const SALON = {
  name: 'Lavish Unisex Salon',
  tagline: 'Luxury Hair, Beauty & Grooming Experience',
  phone: '+91 9611021334',
  phoneRaw: '+919611021334',
  whatsapp: '919611021334',
  instagram: 'https://www.instagram.com/lavish__unisexsalon',
  instagramHandle: '@lavish__unisexsalon',
  address: {
    line1: 'MG Road, Pilappa Complex, First Floor',
    line2: 'Chikkaballapur, Karnataka',
  },
  mapsQuery: 'MG Road, Pilappa Complex, Chikkaballapur, Karnataka',
  mapsEmbedQuery: 'Chikkaballapur+Karnataka+MG+Road+Pilappa+Complex',
};

export function waLink(message: string) {
  return `https://wa.me/${SALON.whatsapp}?text=${encodeURIComponent(message)}`;
}

export function telLink() {
  return `tel:${SALON.phoneRaw}`;
}

export function mapsLink() {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    SALON.mapsQuery
  )}`;
}
