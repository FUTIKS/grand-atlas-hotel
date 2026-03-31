import { motion } from 'framer-motion';
import { Star, BadgeCheck } from 'lucide-react';
import { useAppStore } from '@/lib/store';
import { t } from '@/lib/i18n';
import { reviews } from '@/lib/data';

const ReviewsSection = () => {
  const { lang } = useAppStore();
  const avg = (reviews.reduce((a, r) => a + r.rating, 0) / reviews.length).toFixed(1);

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
            {t('reviews.title', lang)}
          </h2>
          <div className="w-16 h-px bg-gradient-to-r from-transparent via-accent to-transparent mx-auto mb-4" />
          <div className="flex items-center justify-center gap-2">
            <span className="font-serif text-3xl font-bold text-foreground">{avg}</span>
            <span className="text-muted-foreground">/ 5.0</span>
            <div className="flex ml-2">
              {[1,2,3,4,5].map(s => (
                <Star key={s} size={16} className={s <= Math.round(Number(avg)) ? 'text-accent fill-accent' : 'text-muted'} />
              ))}
            </div>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {reviews.map((r, i) => (
            <motion.div
              key={r.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-card border border-border rounded-sm p-6"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-full bg-accent/20 flex items-center justify-center font-serif font-bold text-accent">
                  {r.name.charAt(0)}
                </div>
                <div>
                  <div className="flex items-center gap-1.5">
                    <span className="text-sm font-medium text-foreground">{r.name}</span>
                    {r.verified && <BadgeCheck size={14} className="text-accent" />}
                  </div>
                  <span className="text-xs text-muted-foreground">{r.date} · {r.roomType}</span>
                </div>
              </div>
              <div className="flex mb-3">
                {[1,2,3,4,5].map(s => (
                  <Star key={s} size={14} className={s <= r.rating ? 'text-accent fill-accent' : 'text-muted'} />
                ))}
              </div>
              <p className="text-sm text-muted-foreground leading-relaxed">{r.text}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ReviewsSection;
