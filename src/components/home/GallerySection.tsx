import { motion } from 'framer-motion';
import { useAppStore } from '@/lib/store';
import { t } from '@/lib/i18n';
import heroImg from '@/assets/hero-hotel.jpg';
import poolImg from '@/assets/gallery-pool.jpg';
import restaurantImg from '@/assets/gallery-restaurant.jpg';
import spaImg from '@/assets/gallery-spa.jpg';
import roomStd from '@/assets/room-standard.jpg';
import roomSuite from '@/assets/room-suite.jpg';

const images = [heroImg, poolImg, restaurantImg, spaImg, roomStd, roomSuite];

const GallerySection = () => {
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
            {t('gallery.title', lang)}
          </h2>
          <div className="w-16 h-px bg-gradient-to-r from-transparent via-accent to-transparent mx-auto" />
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
          {images.map((img, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className={`overflow-hidden rounded-sm ${i === 0 ? 'md:col-span-2 md:row-span-2' : ''}`}
            >
              <img
                src={img}
                alt={`Grand Atlas Gallery ${i + 1}`}
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-500 cursor-pointer"
                loading="lazy"
                style={{ minHeight: i === 0 ? '300px' : '200px' }}
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default GallerySection;
