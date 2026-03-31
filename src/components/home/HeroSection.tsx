import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { useAppStore } from '@/lib/store';
import { t } from '@/lib/i18n';
import heroImg from '@/assets/hero-hotel.jpg';

const HeroSection = () => {
  const { lang } = useAppStore();

  return (
    <section className="relative h-screen min-h-[600px] flex items-center justify-center overflow-hidden">
      <img
        src={heroImg}
        alt="Grand Atlas Hotel"
        className="absolute inset-0 w-full h-full object-cover"
        width={1920}
        height={1080}
      />
      <div className="absolute inset-0 bg-gradient-hero" />
      
      <div className="relative z-10 text-center px-4 max-w-3xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
        >
          <p className="text-gold-light text-sm md:text-base tracking-[0.3em] uppercase mb-4 font-sans">
            Toshkent, O'zbekiston
          </p>
          <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl font-bold text-cream tracking-wide mb-4">
            GRAND <span className="text-gradient-gold">ATLAS</span>
          </h1>
          <div className="w-20 h-px bg-gradient-to-r from-transparent via-gold to-transparent mx-auto mb-6" />
          <p className="text-cream/80 text-lg md:text-xl font-serif italic mb-2">
            {t('hero.tagline', lang)}
          </p>
          <p className="text-cream/60 text-sm md:text-base font-sans mb-10">
            {t('hero.subtitle', lang)}
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <Link
            to="/booking"
            className="px-8 py-3 bg-gradient-gold text-espresso font-sans font-semibold text-sm tracking-wider uppercase rounded-sm hover:opacity-90 transition-opacity"
          >
            {t('hero.book', lang)}
          </Link>
          <Link
            to="/rooms"
            className="px-8 py-3 border border-cream/30 text-cream font-sans text-sm tracking-wider uppercase rounded-sm hover:bg-cream/10 transition-colors"
          >
            {t('hero.explore', lang)}
          </Link>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        animate={{ y: [0, 8, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <div className="w-5 h-8 border border-cream/30 rounded-full flex justify-center pt-1.5">
          <div className="w-1 h-2 bg-cream/50 rounded-full" />
        </div>
      </motion.div>
    </section>
  );
};

export default HeroSection;
