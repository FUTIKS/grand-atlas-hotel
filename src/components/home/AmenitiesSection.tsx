import { motion } from 'framer-motion';
import { useAppStore } from '@/lib/store';
import { t } from '@/lib/i18n';
import { Wifi, Waves, Sparkles, UtensilsCrossed, Plane, Car, Building2, ConciergeBell, Dumbbell } from 'lucide-react';

const amenities = [
  { icon: Wifi, key: 'amenities.wifi' },
  { icon: Waves, key: 'amenities.pool' },
  { icon: Sparkles, key: 'amenities.spa' },
  { icon: UtensilsCrossed, key: 'amenities.restaurant' },
  { icon: Plane, key: 'amenities.transfer' },
  { icon: Car, key: 'amenities.parking' },
  { icon: Building2, key: 'amenities.conference' },
  { icon: ConciergeBell, key: 'amenities.roomService' },
  { icon: Dumbbell, key: 'amenities.gym' },
];

const AmenitiesSection = () => {
  const { lang } = useAppStore();

  return (
    <section className="py-20 bg-card">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground mb-3">
            {t('amenities.title', lang)}
          </h2>
          <div className="w-16 h-px bg-gradient-to-r from-transparent via-accent to-transparent mx-auto" />
        </motion.div>

        <div className="grid grid-cols-3 md:grid-cols-3 lg:grid-cols-9 gap-6">
          {amenities.map((a, i) => (
            <motion.div
              key={a.key}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              whileHover={{ y: -4 }}
              className="flex flex-col items-center gap-3 p-4"
            >
              <div className="w-14 h-14 rounded-full bg-accent/10 flex items-center justify-center">
                <a.icon className="text-accent" size={22} />
              </div>
              <span className="text-xs text-center text-muted-foreground font-medium">{t(a.key, lang)}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AmenitiesSection;
