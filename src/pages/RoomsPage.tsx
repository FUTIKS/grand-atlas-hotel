import { useState } from 'react';
import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Users, Layers, Maximize } from 'lucide-react';
import { Link } from 'react-router-dom';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { useAppStore } from '@/lib/store';
import { t, type Lang } from '@/lib/i18n';
import { rooms, formatPrice, amenityIcons } from '@/lib/data';
import roomStandard from '@/assets/room-standard.jpg';
import roomPremium from '@/assets/room-premium.jpg';
import roomSuite from '@/assets/room-suite.jpg';
import roomPresidential from '@/assets/room-presidential.jpg';

const roomImages: Record<string, string[]> = {
  standard: [roomStandard, roomPremium, roomSuite, roomStandard],
  classic: [roomPremium, roomStandard, roomSuite, roomPremium],
  premium: [roomPremium, roomSuite, roomPresidential, roomPremium],
  suite: [roomSuite, roomPresidential, roomPremium, roomSuite],
  presidential: [roomPresidential, roomSuite, roomPremium, roomPresidential],
};

const getName = (room: typeof rooms[0], lang: Lang) =>
  lang === 'ru' ? room.nameRu : lang === 'en' ? room.nameEn : room.nameUz;
const getDesc = (room: typeof rooms[0], lang: Lang) =>
  lang === 'ru' ? room.descRu : lang === 'en' ? room.descEn : room.descUz;

const RoomCard = ({ room }: { room: typeof rooms[0] }) => {
  const [imgIdx, setImgIdx] = useState(0);
  const { lang, currency } = useAppStore();
  const imgs = roomImages[room.id] || [roomStandard];

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="bg-card border border-border rounded-sm overflow-hidden"
    >
      <div className="relative h-64 md:h-80 overflow-hidden group">
        <img src={imgs[imgIdx]} alt={getName(room, lang)} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" loading="lazy" />
        <div className={`absolute top-4 right-4 px-3 py-1 text-xs rounded-sm font-medium ${
          room.availability === 'available' ? 'bg-green-500/90 text-primary-foreground' :
          room.availability === 'almost_full' ? 'bg-accent/90 text-accent-foreground' :
          'bg-destructive/90 text-destructive-foreground'
        }`}>
          {t(`rooms.${room.availability === 'almost_full' ? 'almostFull' : room.availability}`, lang)}
        </div>
        {imgs.length > 1 && (
          <>
            <button onClick={() => setImgIdx(i => (i - 1 + imgs.length) % imgs.length)}
              className="absolute left-3 top-1/2 -translate-y-1/2 w-8 h-8 bg-background/70 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
              <ChevronLeft size={16} />
            </button>
            <button onClick={() => setImgIdx(i => (i + 1) % imgs.length)}
              className="absolute right-3 top-1/2 -translate-y-1/2 w-8 h-8 bg-background/70 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
              <ChevronRight size={16} />
            </button>
            <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-1.5">
              {imgs.map((_, i) => (
                <button key={i} onClick={() => setImgIdx(i)}
                  className={`w-2 h-2 rounded-full transition-colors ${i === imgIdx ? 'bg-accent' : 'bg-background/50'}`} />
              ))}
            </div>
          </>
        )}
      </div>

      <div className="p-6">
        <h3 className="font-serif text-2xl font-bold text-foreground mb-2">{getName(room, lang)}</h3>
        <div className="flex items-center gap-4 text-xs text-muted-foreground mb-3">
          <span className="flex items-center gap-1"><Maximize size={12} /> {room.size} m²</span>
          <span className="flex items-center gap-1"><Layers size={12} /> {room.floor} {t('rooms.floor', lang)}</span>
          <span className="flex items-center gap-1"><Users size={12} /> {room.maxGuests} {t('rooms.guests', lang)}</span>
        </div>
        <p className="text-sm text-muted-foreground mb-4 leading-relaxed">{getDesc(room, lang)}</p>
        <div className="flex flex-wrap gap-2 mb-5">
          {room.amenities.map(a => (
            <span key={a} className="text-xs px-2 py-1 bg-muted rounded-sm">
              {amenityIcons[a]} {a.charAt(0).toUpperCase() + a.slice(1)}
            </span>
          ))}
        </div>
        <div className="flex items-end justify-between">
          <div>
            <span className="font-serif text-2xl font-bold text-foreground">
              {formatPrice(currency === 'uzs' ? room.priceUzs : room.priceUsd, currency)}
            </span>
            <span className="text-sm text-muted-foreground ml-1">/ {t('rooms.perNight', lang)}</span>
          </div>
          <Link to="/booking" className="px-5 py-2 bg-gradient-gold text-espresso font-semibold text-sm rounded-sm hover:opacity-90 transition-opacity">
            {t('rooms.bookNow', lang)}
          </Link>
        </div>
      </div>
    </motion.div>
  );
};

const RoomsPage = () => {
  const { lang } = useAppStore();

  return (
    <div className="min-h-screen">
      <Navbar />
      <div className="pt-24 pb-20">
        <div className="container mx-auto px-4">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-14">
            <h1 className="font-serif text-4xl md:text-5xl font-bold text-foreground mb-3">{t('rooms.title', lang)}</h1>
            <div className="w-16 h-px bg-gradient-to-r from-transparent via-accent to-transparent mx-auto" />
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {rooms.map(room => <RoomCard key={room.id} room={room} />)}
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default RoomsPage;
