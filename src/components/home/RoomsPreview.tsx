import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { useAppStore } from '@/lib/store';
import { t } from '@/lib/i18n';
import { rooms, formatPrice } from '@/lib/data';
import type { Lang } from '@/lib/i18n';
import roomStandard from '@/assets/room-standard.jpg';
import roomPremium from '@/assets/room-premium.jpg';
import roomSuite from '@/assets/room-suite.jpg';
import roomPresidential from '@/assets/room-presidential.jpg';

const roomImages: Record<string, string> = {
  standard: roomStandard,
  classic: roomPremium,
  premium: roomPremium,
  suite: roomSuite,
  presidential: roomPresidential,
};

const getName = (room: typeof rooms[0], lang: Lang) => {
  if (lang === 'ru') return room.nameRu;
  if (lang === 'en') return room.nameEn;
  return room.nameUz;
};

const RoomsPreview = () => {
  const { lang, currency } = useAppStore();

  return (
    <section className="py-20">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground mb-3">
            {t('rooms.title', lang)}
          </h2>
          <div className="w-16 h-px bg-gradient-to-r from-transparent via-accent to-transparent mx-auto" />
        </motion.div>

        <div className="flex gap-6 overflow-x-auto pb-6 snap-x snap-mandatory scrollbar-hide">
          {rooms.map((room, i) => (
            <motion.div
              key={room.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="min-w-[300px] md:min-w-[340px] snap-start bg-card rounded-sm overflow-hidden border border-border group"
            >
              <div className="relative h-48 overflow-hidden">
                <img
                  src={roomImages[room.id] || roomStandard}
                  alt={getName(room, lang)}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  loading="lazy"
                />
                <div className={`absolute top-3 right-3 px-2 py-0.5 text-xs rounded-sm font-sans font-medium ${
                  room.availability === 'available' ? 'bg-green-500/90 text-primary-foreground' :
                  room.availability === 'almost_full' ? 'bg-accent/90 text-accent-foreground' :
                  'bg-destructive/90 text-destructive-foreground'
                }`}>
                  {t(`rooms.${room.availability === 'almost_full' ? 'almostFull' : room.availability}`, lang)}
                </div>
              </div>
              <div className="p-5">
                <h3 className="font-serif text-xl font-semibold text-foreground mb-1">{getName(room, lang)}</h3>
                <p className="text-xs text-muted-foreground mb-3">
                  {room.size} m² · {room.floor} {t('rooms.floor', lang)} · {room.maxGuests} {t('rooms.guests', lang)}
                </p>
                <div className="flex items-end justify-between">
                  <div>
                    <span className="font-serif text-xl font-bold text-foreground">
                      {formatPrice(currency === 'uzs' ? room.priceUzs : room.priceUsd, currency)}
                    </span>
                    <span className="text-xs text-muted-foreground ml-1">/ {t('rooms.perNight', lang)}</span>
                  </div>
                  <Link to="/booking" className="text-xs px-3 py-1.5 bg-gradient-gold text-espresso font-semibold rounded-sm hover:opacity-90 transition-opacity">
                    {t('rooms.bookNow', lang)}
                  </Link>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default RoomsPreview;
