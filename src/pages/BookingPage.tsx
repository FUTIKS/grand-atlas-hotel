import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { Moon, Briefcase, Heart, Users, UsersRound, Minus, Plus, CalendarDays, Info } from 'lucide-react';
import { format, addDays, differenceInDays } from 'date-fns';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { useAppStore, useAuthStore } from '@/lib/store';
import { t, type Lang } from '@/lib/i18n';
import { rooms, formatPrice } from '@/lib/data';
import { Calendar } from '@/components/ui/calendar';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { cn } from '@/lib/utils';
import { useNavigate } from 'react-router-dom';
import { toast } from 'sonner';

const purposes = [
  { key: 'booking.rest', icon: Moon, emoji: '🌙' },
  { key: 'booking.business', icon: Briefcase, emoji: '💼' },
  { key: 'booking.romantic', icon: Heart, emoji: '👫' },
  { key: 'booking.family', icon: Users, emoji: '👨‍👩‍👧' },
  { key: 'booking.group', icon: UsersRound, emoji: '👥' },
];

const getName = (room: typeof rooms[0], lang: Lang) =>
  lang === 'ru' ? room.nameRu : lang === 'en' ? room.nameEn : room.nameUz;

const BookingPage = () => {
  const { lang, currency } = useAppStore();
  const { user, addBooking } = useAuthStore();
  const navigate = useNavigate();

  const [purpose, setPurpose] = useState('');
  const [checkIn, setCheckIn] = useState<Date>();
  const [checkOut, setCheckOut] = useState<Date>();
  const [adults, setAdults] = useState(2);
  const [children, setChildren] = useState(0);
  const [selectedRoom, setSelectedRoom] = useState('');
  const [promoCode, setPromoCode] = useState('');
  const [step, setStep] = useState<'form' | 'payment' | 'success'>('form');
  const [bookingCode, setBookingCode] = useState('');

  const nights = checkIn && checkOut ? differenceInDays(checkOut, checkIn) : 0;
  const room = rooms.find(r => r.id === selectedRoom);

  const total = useMemo(() => {
    if (!room || nights <= 0) return { uzs: 0, usd: 0 };
    return { uzs: room.priceUzs * nights, usd: room.priceUsd * nights };
  }, [room, nights]);

  const handleBook = () => {
    if (!user) {
      toast.error(lang === 'uz' ? 'Avval tizimga kiring' : lang === 'ru' ? 'Сначала войдите' : 'Please login first');
      navigate('/login');
      return;
    }
    if (!checkIn || !checkOut || !selectedRoom) {
      toast.error(lang === 'uz' ? "Barcha maydonlarni to'ldiring" : lang === 'ru' ? 'Заполните все поля' : 'Fill all fields');
      return;
    }
    setStep('payment');
  };

  const handlePay = () => {
    const booking = addBooking({
      userId: user!.id,
      roomType: room!.type,
      checkIn: checkIn!.toISOString(),
      checkOut: checkOut!.toISOString(),
      guests: { adults, children },
      status: 'upcoming',
      depositPaid: true,
      totalUzs: total.uzs,
      totalUsd: total.usd,
    });
    setBookingCode(booking.bookingCode);
    setStep('success');
  };

  if (step === 'success') {
    return (
      <div className="min-h-screen">
        <Navbar />
        <div className="pt-24 pb-20 flex items-center justify-center">
          <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="text-center max-w-md mx-auto px-4">
            <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-green-500/10 flex items-center justify-center">
              <span className="text-4xl">✓</span>
            </div>
            <h2 className="font-serif text-3xl font-bold text-foreground mb-2">
              {lang === 'uz' ? 'Bron tasdiqlandi!' : lang === 'ru' ? 'Бронирование подтверждено!' : 'Booking Confirmed!'}
            </h2>
            <p className="text-muted-foreground mb-4">
              {lang === 'uz' ? 'Bron kodingiz:' : lang === 'ru' ? 'Код бронирования:' : 'Booking code:'}
            </p>
            <p className="font-mono text-2xl font-bold text-accent mb-6">{bookingCode}</p>
            <button onClick={() => navigate('/dashboard')} className="px-6 py-2 bg-gradient-gold text-espresso font-semibold rounded-sm">
              {t('nav.dashboard', lang)}
            </button>
          </motion.div>
        </div>
        <Footer />
      </div>
    );
  }

  if (step === 'payment') {
    return (
      <div className="min-h-screen">
        <Navbar />
        <div className="pt-24 pb-20">
          <div className="container mx-auto px-4 max-w-lg">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
              <h2 className="font-serif text-3xl font-bold text-foreground mb-6 text-center">{t('booking.deposit', lang)}</h2>
              <div className="bg-card border border-border rounded-sm p-6 mb-6">
                <div className="flex items-center gap-2 mb-4 text-sm text-muted-foreground">
                  <Info size={14} /> <span>{t('booking.depositNote', lang)}</span>
                </div>
                <p className="font-serif text-3xl font-bold text-foreground text-center mb-6">
                  {currency === 'uzs' ? "200,000 so'm" : '$16'}
                </p>
                <div className="flex flex-wrap gap-2 justify-center mb-6">
                  {['Uzcard', 'Humo', 'Visa/MC', 'Click', 'Payme'].map(m => (
                    <span key={m} className="px-3 py-1.5 border border-border rounded-sm text-xs text-muted-foreground">{m}</span>
                  ))}
                </div>
                <div className="space-y-3 mb-6">
                  <input placeholder="Card Number" className="w-full px-4 py-2.5 bg-background border border-border rounded-sm text-sm" />
                  <div className="grid grid-cols-2 gap-3">
                    <input placeholder="MM/YY" className="px-4 py-2.5 bg-background border border-border rounded-sm text-sm" />
                    <input placeholder="CVV" className="px-4 py-2.5 bg-background border border-border rounded-sm text-sm" />
                  </div>
                </div>
                <button onClick={handlePay} className="w-full py-3 bg-gradient-gold text-espresso font-semibold rounded-sm hover:opacity-90 transition-opacity">
                  {t('booking.payDeposit', lang)}
                </button>
              </div>
              <button onClick={() => setStep('form')} className="block mx-auto text-sm text-muted-foreground hover:text-foreground">
                ← {lang === 'uz' ? 'Orqaga' : lang === 'ru' ? 'Назад' : 'Back'}
              </button>
            </motion.div>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      <Navbar />
      <div className="pt-24 pb-20">
        <div className="container mx-auto px-4">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-10">
            <h1 className="font-serif text-4xl md:text-5xl font-bold text-foreground mb-3">{t('booking.title', lang)}</h1>
            <div className="w-16 h-px bg-gradient-to-r from-transparent via-accent to-transparent mx-auto" />
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Form */}
            <div className="lg:col-span-2 space-y-8">
              {/* Purpose */}
              <div>
                <h3 className="font-serif text-lg font-semibold text-foreground mb-4">{t('booking.purpose', lang)}</h3>
                <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
                  {purposes.map(p => (
                    <button key={p.key} onClick={() => setPurpose(p.key)}
                      className={`flex flex-col items-center gap-2 p-4 border rounded-sm transition-colors ${
                        purpose === p.key ? 'border-accent bg-accent/5' : 'border-border hover:border-accent/50'
                      }`}>
                      <span className="text-2xl">{p.emoji}</span>
                      <span className="text-xs text-center text-muted-foreground">{t(p.key, lang)}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Dates */}
              <div>
                <h3 className="font-serif text-lg font-semibold text-foreground mb-4">
                  <CalendarDays className="inline mr-2" size={18} />
                  {t('booking.checkin', lang)} — {t('booking.checkout', lang)}
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <Popover>
                    <PopoverTrigger asChild>
                      <button className={cn("w-full px-4 py-3 border border-border rounded-sm text-left text-sm",
                        !checkIn && "text-muted-foreground")}>
                        {checkIn ? format(checkIn, 'dd.MM.yyyy') : t('booking.checkin', lang)}
                      </button>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0" align="start">
                      <Calendar mode="single" selected={checkIn} onSelect={(d) => { setCheckIn(d); if (!checkOut && d) setCheckOut(addDays(d, 1)); }}
                        disabled={(d) => d < new Date()} className="p-3 pointer-events-auto" />
                    </PopoverContent>
                  </Popover>
                  <Popover>
                    <PopoverTrigger asChild>
                      <button className={cn("w-full px-4 py-3 border border-border rounded-sm text-left text-sm",
                        !checkOut && "text-muted-foreground")}>
                        {checkOut ? format(checkOut, 'dd.MM.yyyy') : t('booking.checkout', lang)}
                      </button>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0" align="start">
                      <Calendar mode="single" selected={checkOut} onSelect={setCheckOut}
                        disabled={(d) => d <= (checkIn || new Date())} className="p-3 pointer-events-auto" />
                    </PopoverContent>
                  </Popover>
                </div>
                {nights > 0 && (
                  <p className="text-sm text-accent mt-2 font-medium">{nights} {t('booking.nights', lang)}</p>
                )}
              </div>

              {/* Guests */}
              <div>
                <h3 className="font-serif text-lg font-semibold text-foreground mb-4">{t('booking.adults', lang)} & {t('booking.children', lang)}</h3>
                <div className="flex gap-8">
                  {[{ label: t('booking.adults', lang), value: adults, set: setAdults, min: 1 },
                    { label: t('booking.children', lang), value: children, set: setChildren, min: 0 }].map(g => (
                    <div key={g.label} className="flex items-center gap-3">
                      <span className="text-sm text-muted-foreground">{g.label}</span>
                      <button onClick={() => g.set(Math.max(g.min, g.value - 1))} className="w-8 h-8 border border-border rounded-sm flex items-center justify-center"><Minus size={14} /></button>
                      <span className="font-medium w-6 text-center">{g.value}</span>
                      <button onClick={() => g.set(Math.min(10, g.value + 1))} className="w-8 h-8 border border-border rounded-sm flex items-center justify-center"><Plus size={14} /></button>
                    </div>
                  ))}
                </div>
              </div>

              {/* Room selection */}
              <div>
                <h3 className="font-serif text-lg font-semibold text-foreground mb-4">{t('booking.selectRoom', lang)}</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {rooms.filter(r => r.availability !== 'unavailable').map(r => (
                    <button key={r.id} onClick={() => setSelectedRoom(r.id)}
                      className={`text-left p-4 border rounded-sm transition-colors ${
                        selectedRoom === r.id ? 'border-accent bg-accent/5' : 'border-border hover:border-accent/50'
                      }`}>
                      <p className="font-serif font-semibold text-foreground">{getName(r, lang)}</p>
                      <p className="text-sm text-muted-foreground">{r.size} m² · {r.maxGuests} {t('rooms.guests', lang)}</p>
                      <p className="text-sm font-medium text-accent mt-1">
                        {formatPrice(currency === 'uzs' ? r.priceUzs : r.priceUsd, currency)} / {t('rooms.perNight', lang)}
                      </p>
                    </button>
                  ))}
                </div>
              </div>

              {/* Promo */}
              <div className="flex gap-3">
                <input value={promoCode} onChange={e => setPromoCode(e.target.value)}
                  placeholder={t('booking.promoCode', lang)}
                  className="flex-1 px-4 py-2.5 bg-background border border-border rounded-sm text-sm" />
                <button className="px-4 py-2.5 border border-accent text-accent text-sm rounded-sm hover:bg-accent/5">
                  {t('booking.apply', lang)}
                </button>
              </div>
            </div>

            {/* Summary sidebar */}
            <div className="lg:col-span-1">
              <div className="sticky top-24 bg-card border border-border rounded-sm p-6">
                <h3 className="font-serif text-xl font-bold text-foreground mb-6">{t('booking.summary', lang)}</h3>
                {room ? (
                  <div className="space-y-3 text-sm">
                    <div className="flex justify-between"><span className="text-muted-foreground">{lang === 'uz' ? 'Xona' : lang === 'ru' ? 'Номер' : 'Room'}</span><span className="font-medium">{getName(room, lang)}</span></div>
                    {checkIn && <div className="flex justify-between"><span className="text-muted-foreground">{t('booking.checkin', lang)}</span><span>{format(checkIn, 'dd.MM.yyyy')}</span></div>}
                    {checkOut && <div className="flex justify-between"><span className="text-muted-foreground">{t('booking.checkout', lang)}</span><span>{format(checkOut, 'dd.MM.yyyy')}</span></div>}
                    {nights > 0 && <div className="flex justify-between"><span className="text-muted-foreground">{lang === 'uz' ? 'Kechalar' : lang === 'ru' ? 'Ночей' : 'Nights'}</span><span>{nights}</span></div>}
                    <div className="flex justify-between"><span className="text-muted-foreground">{t('booking.adults', lang)}</span><span>{adults}</span></div>
                    {children > 0 && <div className="flex justify-between"><span className="text-muted-foreground">{t('booking.children', lang)}</span><span>{children}</span></div>}
                    <div className="border-t border-border my-4" />
                    <div className="flex justify-between font-serif text-lg font-bold">
                      <span>{t('booking.total', lang)}</span>
                      <span>{formatPrice(currency === 'uzs' ? total.uzs : total.usd, currency)}</span>
                    </div>
                    <div className="flex items-center gap-1 text-xs text-muted-foreground">
                      <Info size={12} />
                      <span>{t('booking.depositNote', lang)}: {currency === 'uzs' ? "200,000 so'm" : '$16'}</span>
                    </div>
                  </div>
                ) : (
                  <p className="text-sm text-muted-foreground">{t('booking.selectRoom', lang)}</p>
                )}

                <button onClick={handleBook} disabled={!selectedRoom || nights <= 0}
                  className="w-full mt-6 py-3 bg-gradient-gold text-espresso font-semibold rounded-sm hover:opacity-90 transition-opacity disabled:opacity-50 disabled:cursor-not-allowed">
                  {t('booking.payDeposit', lang)}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default BookingPage;
