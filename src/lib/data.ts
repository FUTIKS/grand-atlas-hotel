export interface Room {
  id: string;
  type: string;
  nameUz: string;
  nameRu: string;
  nameEn: string;
  descUz: string;
  descRu: string;
  descEn: string;
  priceUzs: number;
  priceUsd: number;
  size: number;
  floor: string;
  maxGuests: number;
  amenities: string[];
  images: string[];
  availability: 'available' | 'almost_full' | 'unavailable';
}

export const rooms: Room[] = [
  {
    id: 'standard',
    type: 'STANDARD',
    nameUz: 'Standart Xona', nameRu: 'Стандартный номер', nameEn: 'Standard Room',
    descUz: "Qulay va zamonaviy jihozlangan xona, barcha asosiy qulayliklar bilan.", 
    descRu: 'Комфортный и современно оборудованный номер со всеми основными удобствами.',
    descEn: 'Comfortable and modern room with all essential amenities.',
    priceUzs: 800000, priceUsd: 65, size: 25, floor: '2-5', maxGuests: 2,
    amenities: ['ac', 'tv', 'wifi', 'safe', 'minibar'],
    images: ['/placeholder.svg', '/placeholder.svg', '/placeholder.svg', '/placeholder.svg'],
    availability: 'available',
  },
  {
    id: 'classic',
    type: 'CLASSIC',
    nameUz: 'Klassik Xona', nameRu: 'Классический номер', nameEn: 'Classic Room',
    descUz: "Keng va nafis xona, shahar manzarasi bilan.",
    descRu: 'Просторный и элегантный номер с видом на город.',
    descEn: 'Spacious and elegant room with city views.',
    priceUzs: 1200000, priceUsd: 95, size: 35, floor: '3-7', maxGuests: 2,
    amenities: ['ac', 'tv', 'wifi', 'safe', 'minibar', 'bathtub'],
    images: ['/placeholder.svg', '/placeholder.svg', '/placeholder.svg', '/placeholder.svg'],
    availability: 'available',
  },
  {
    id: 'premium',
    type: 'PREMIUM',
    nameUz: 'Premium Xona', nameRu: 'Премиум номер', nameEn: 'Premium Room',
    descUz: "Yuqori darajadagi qulaylik va xizmat.",
    descRu: 'Высший уровень комфорта и обслуживания.',
    descEn: 'Premium comfort and top-tier service.',
    priceUzs: 1800000, priceUsd: 145, size: 45, floor: '5-9', maxGuests: 3,
    amenities: ['ac', 'tv', 'wifi', 'safe', 'minibar', 'bathtub', 'balcony'],
    images: ['/placeholder.svg', '/placeholder.svg', '/placeholder.svg', '/placeholder.svg'],
    availability: 'almost_full',
  },
  {
    id: 'suite',
    type: 'SUITE',
    nameUz: 'Lyuks Xona', nameRu: 'Люкс', nameEn: 'Suite',
    descUz: "Alohida yashash va uxlash xonalari, premium xizmat.",
    descRu: 'Отдельная гостиная и спальня, премиум обслуживание.',
    descEn: 'Separate living and sleeping areas, premium service.',
    priceUzs: 3500000, priceUsd: 280, size: 65, floor: '8-12', maxGuests: 4,
    amenities: ['ac', 'tv', 'wifi', 'safe', 'minibar', 'bathtub', 'balcony', 'jacuzzi'],
    images: ['/placeholder.svg', '/placeholder.svg', '/placeholder.svg', '/placeholder.svg'],
    availability: 'available',
  },
  {
    id: 'presidential',
    type: 'PRESIDENTIAL',
    nameUz: 'Prezident Lyuks', nameRu: 'Президентский люкс', nameEn: 'Presidential Suite',
    descUz: "Eng yuqori darajadagi hashamat va shaxsiy xizmat.",
    descRu: 'Высший уровень роскоши и персонального обслуживания.',
    descEn: 'Ultimate luxury with personalized service.',
    priceUzs: 7000000, priceUsd: 560, size: 120, floor: '14-15', maxGuests: 6,
    amenities: ['ac', 'tv', 'wifi', 'safe', 'minibar', 'bathtub', 'balcony', 'jacuzzi', 'kitchen', 'piano'],
    images: ['/placeholder.svg', '/placeholder.svg', '/placeholder.svg', '/placeholder.svg'],
    availability: 'almost_full',
  },
];

export interface Review {
  id: string;
  name: string;
  date: string;
  rating: number;
  text: string;
  roomType: string;
  verified: boolean;
  avatar?: string;
}

export const reviews: Review[] = [
  { id: '1', name: 'Aziz Karimov', date: '2025-12-15', rating: 5, text: "Ajoyib mehmonxona! Xizmat darajasi juda yuqori, xona toza va qulay edi. Albatta yana qaytaman.", roomType: 'SUITE', verified: true },
  { id: '2', name: 'Мария Петрова', date: '2025-11-20', rating: 4, text: 'Отличный отель в центре Ташкента. Персонал очень вежливый и отзывчивый. Рекомендую!', roomType: 'PREMIUM', verified: true },
  { id: '3', name: 'John Smith', date: '2025-10-05', rating: 5, text: 'Outstanding hotel! The Presidential Suite was beyond expectations. World-class service.', roomType: 'PRESIDENTIAL', verified: true },
  { id: '4', name: 'Nodira Rahimova', date: '2025-09-18', rating: 4, text: "Spa xizmati juda yoqdi. Oilamiz bilan dam oldik, bolalar uchun ham qulayliklar bor edi.", roomType: 'CLASSIC', verified: true },
  { id: '5', name: 'Дмитрий Ким', date: '2025-08-22', rating: 5, text: 'Бизнес-конференция прошла на высшем уровне. Техническое оснащение и обслуживание безупречны.', roomType: 'STANDARD', verified: true },
];

export const amenityIcons: Record<string, string> = {
  ac: '❄️', tv: '📺', wifi: '📶', safe: '🔒', minibar: '🍷',
  bathtub: '🛁', balcony: '🌇', jacuzzi: '🌊', kitchen: '🍳', piano: '🎹',
};

export function formatPrice(amount: number, currency: 'uzs' | 'usd'): string {
  if (currency === 'usd') return `$${amount.toLocaleString()}`;
  return `${amount.toLocaleString()} so'm`;
}
