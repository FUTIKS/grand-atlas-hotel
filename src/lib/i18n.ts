export type Lang = 'uz' | 'ru' | 'en';

const translations: Record<string, Record<Lang, string>> = {
  'nav.home': { uz: 'Bosh sahifa', ru: 'Главная', en: 'Home' },
  'nav.rooms': { uz: 'Xonalar', ru: 'Номера', en: 'Rooms' },
  'nav.booking': { uz: 'Bron qilish', ru: 'Бронирование', en: 'Booking' },
  'nav.reviews': { uz: 'Fikrlar', ru: 'Отзывы', en: 'Reviews' },
  'nav.contact': { uz: 'Aloqa', ru: 'Контакты', en: 'Contact' },
  'nav.login': { uz: 'Kirish', ru: 'Войти', en: 'Login' },
  'nav.register': { uz: "Ro'yxatdan o'tish", ru: 'Регистрация', en: 'Register' },
  'nav.dashboard': { uz: 'Shaxsiy kabinet', ru: 'Личный кабинет', en: 'Dashboard' },
  'nav.logout': { uz: 'Chiqish', ru: 'Выйти', en: 'Logout' },

  'hero.tagline': { uz: "Toshkent yuragidagi hashamat", ru: 'Роскошь в сердце Ташкента', en: 'Luxury in the Heart of Tashkent' },
  'hero.subtitle': { uz: "Unutilmas dam olish tajribasini kashf eting", ru: 'Откройте незабываемый отдых', en: 'Discover an unforgettable experience' },
  'hero.book': { uz: 'Bron qilish', ru: 'Забронировать', en: 'Book Now' },
  'hero.explore': { uz: "Xonalarni ko'rish", ru: 'Смотреть номера', en: 'Explore Rooms' },

  'why.title': { uz: 'Nima uchun Grand Atlas?', ru: 'Почему Grand Atlas?', en: 'Why Grand Atlas?' },
  'why.years': { uz: 'Yillik tajriba', ru: 'Лет опыта', en: 'Years of Experience' },
  'why.guests': { uz: "Mamnun mehmonlar", ru: 'Довольных гостей', en: 'Happy Guests' },
  'why.rooms': { uz: "Hashamatli xonalar", ru: 'Роскошных номеров', en: 'Luxury Rooms' },
  'why.rating': { uz: "O'rtacha baho", ru: 'Средний рейтинг', en: 'Average Rating' },

  'rooms.title': { uz: 'Bizning xonalar', ru: 'Наши номера', en: 'Our Rooms' },
  'rooms.perNight': { uz: 'kecha', ru: 'ночь', en: 'night' },
  'rooms.bookNow': { uz: 'Bron qilish', ru: 'Забронировать', en: 'Book Now' },
  'rooms.available': { uz: 'Mavjud', ru: 'Доступно', en: 'Available' },
  'rooms.almostFull': { uz: 'Deyarli band', ru: 'Почти занято', en: 'Almost Full' },
  'rooms.unavailable': { uz: 'Band', ru: 'Занято', en: 'Unavailable' },
  'rooms.guests': { uz: 'mehmon', ru: 'гостей', en: 'guests' },
  'rooms.floor': { uz: 'qavat', ru: 'этаж', en: 'floor' },

  'amenities.title': { uz: 'Qulayliklar', ru: 'Удобства', en: 'Amenities' },
  'amenities.wifi': { uz: 'Bepul Wi-Fi', ru: 'Бесплатный Wi-Fi', en: 'Free Wi-Fi' },
  'amenities.pool': { uz: 'Suzish havzasi', ru: 'Бассейн', en: 'Swimming Pool' },
  'amenities.spa': { uz: 'Spa & Wellness', ru: 'Спа и Велнес', en: 'Spa & Wellness' },
  'amenities.restaurant': { uz: 'Restoran', ru: 'Ресторан', en: 'Restaurant' },
  'amenities.transfer': { uz: 'Aeroport transferi', ru: 'Трансфер из аэропорта', en: 'Airport Transfer' },
  'amenities.parking': { uz: "Avtoturargoh", ru: 'Парковка', en: 'Parking' },
  'amenities.conference': { uz: 'Konferensiya zali', ru: 'Конференц-зал', en: 'Conference Hall' },
  'amenities.roomService': { uz: '24/7 Xona xizmati', ru: 'Обслуживание номеров 24/7', en: '24/7 Room Service' },
  'amenities.gym': { uz: 'Sport zali', ru: 'Тренажерный зал', en: 'Gym' },

  'reviews.title': { uz: 'Mehmonlar fikrlari', ru: 'Отзывы гостей', en: 'Guest Reviews' },
  'reviews.overallRating': { uz: "Umumiy baho", ru: 'Общий рейтинг', en: 'Overall Rating' },

  'gallery.title': { uz: "Fotogalereya", ru: 'Фотогалерея', en: 'Photo Gallery' },

  'footer.address': { uz: "Toshkent sh., Amir Temur ko'chasi 15", ru: 'г. Ташкент, ул. Амира Темура 15', en: '15 Amir Temur Street, Tashkent' },
  'footer.rights': { uz: 'Barcha huquqlar himoyalangan', ru: 'Все права защищены', en: 'All rights reserved' },

  'booking.title': { uz: 'Bron qilish', ru: 'Бронирование', en: 'Book Your Stay' },
  'booking.purpose': { uz: "Safar maqsadi", ru: 'Цель поездки', en: 'Trip Purpose' },
  'booking.rest': { uz: "Dam olish", ru: 'Отдых', en: 'Rest & Relax' },
  'booking.business': { uz: "Biznes safar", ru: 'Бизнес', en: 'Business Trip' },
  'booking.romantic': { uz: "Romantik", ru: 'Романтика', en: 'Romantic Getaway' },
  'booking.family': { uz: "Oilaviy", ru: 'Семейный', en: 'Family Vacation' },
  'booking.group': { uz: "Guruh", ru: 'Групповой', en: 'Group / Corporate' },
  'booking.checkin': { uz: "Kirish sanasi", ru: 'Дата заезда', en: 'Check-in' },
  'booking.checkout': { uz: "Chiqish sanasi", ru: 'Дата выезда', en: 'Check-out' },
  'booking.nights': { uz: 'kecha', ru: 'ночей', en: 'nights' },
  'booking.adults': { uz: 'Kattalar', ru: 'Взрослые', en: 'Adults' },
  'booking.children': { uz: 'Bolalar', ru: 'Дети', en: 'Children' },
  'booking.selectRoom': { uz: 'Xonani tanlang', ru: 'Выберите номер', en: 'Select Room' },
  'booking.summary': { uz: 'Bron xulosasi', ru: 'Итого', en: 'Booking Summary' },
  'booking.deposit': { uz: "Oldindan to'lov", ru: 'Депозит', en: 'Deposit' },
  'booking.depositNote': { uz: "Oldindan to'lov — qaytariladi", ru: 'Предоплата — возвратная', en: 'Advance deposit — refundable' },
  'booking.payDeposit': { uz: "To'lash va tasdiqlash", ru: 'Оплатить и подтвердить', en: 'Pay Deposit & Confirm' },
  'booking.total': { uz: 'Jami', ru: 'Итого', en: 'Total' },
  'booking.promoCode': { uz: 'Promo kod', ru: 'Промо код', en: 'Promo Code' },
  'booking.apply': { uz: "Qo'llash", ru: 'Применить', en: 'Apply' },

  'auth.phone': { uz: 'Telefon raqam', ru: 'Номер телефона', en: 'Phone Number' },
  'auth.pin': { uz: 'PIN kod', ru: 'ПИН код', en: 'PIN Code' },
  'auth.nickname': { uz: 'Foydalanuvchi nomi', ru: 'Имя пользователя', en: 'Username' },
  'auth.displayName': { uz: 'Ism', ru: 'Имя', en: 'Display Name' },
  'auth.createPin': { uz: "PIN kod yarating", ru: 'Создайте ПИН', en: 'Create PIN' },
  'auth.pinHint': { uz: "Maxfiy PIN — eslab qoling!", ru: 'Секретный ПИН — запомните!', en: 'Your secret PIN — remember it!' },
  'auth.forgotPin': { uz: "PIN esdan chiqdimi?", ru: 'Забыли ПИН?', en: 'Forgot PIN?' },
  'auth.register': { uz: "Ro'yxatdan o'tish", ru: 'Регистрация', en: 'Register' },
  'auth.login': { uz: 'Kirish', ru: 'Войти', en: 'Login' },

  'dashboard.title': { uz: 'Shaxsiy kabinet', ru: 'Личный кабинет', en: 'My Account' },
  'dashboard.bookings': { uz: 'Bronlarim', ru: 'Мои бронирования', en: 'My Bookings' },
  'dashboard.upcoming': { uz: 'Kelgusi', ru: 'Предстоящие', en: 'Upcoming' },
  'dashboard.past': { uz: "O'tgan", ru: 'Прошедшие', en: 'Past' },
  'dashboard.cancelled': { uz: 'Bekor qilingan', ru: 'Отменённые', en: 'Cancelled' },
  'dashboard.profile': { uz: 'Profil', ru: 'Профиль', en: 'Profile' },
  'dashboard.changePin': { uz: "PIN o'zgartirish", ru: 'Сменить ПИН', en: 'Change PIN' },

  'currency.uzs': { uz: "so'm", ru: 'сум', en: 'UZS' },
  'currency.usd': { uz: 'USD', ru: 'USD', en: 'USD' },
};

export function t(key: string, lang: Lang): string {
  return translations[key]?.[lang] || key;
}
