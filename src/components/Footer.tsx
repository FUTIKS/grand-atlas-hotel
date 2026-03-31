import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin } from 'lucide-react';
import { useAppStore } from '@/lib/store';
import { t } from '@/lib/i18n';

const Footer = () => {
  const { lang } = useAppStore();

  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          <div className="md:col-span-1">
            <h3 className="font-serif text-2xl font-bold tracking-wider mb-4">
              GRAND <span className="text-gradient-gold">ATLAS</span>
            </h3>
            <p className="text-sm opacity-70 leading-relaxed">
              {t('hero.subtitle', lang)}
            </p>
          </div>

          <div>
            <h4 className="font-serif text-lg mb-4">{t('nav.rooms', lang)}</h4>
            <div className="flex flex-col gap-2 text-sm opacity-70">
              <Link to="/rooms" className="hover:opacity-100 transition-opacity">Standard</Link>
              <Link to="/rooms" className="hover:opacity-100 transition-opacity">Classic</Link>
              <Link to="/rooms" className="hover:opacity-100 transition-opacity">Premium</Link>
              <Link to="/rooms" className="hover:opacity-100 transition-opacity">Suite</Link>
              <Link to="/rooms" className="hover:opacity-100 transition-opacity">Presidential</Link>
            </div>
          </div>

          <div>
            <h4 className="font-serif text-lg mb-4">{t('nav.contact', lang)}</h4>
            <div className="flex flex-col gap-3 text-sm opacity-70">
              <div className="flex items-center gap-2">
                <MapPin size={14} /> <span>{t('footer.address', lang)}</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone size={14} /> <span>+998 71 123 45 67</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail size={14} /> <span>info@grandatlas.uz</span>
              </div>
            </div>
          </div>

          <div>
            <h4 className="font-serif text-lg mb-4">Social</h4>
            <div className="flex gap-3">
              {['Instagram', 'Telegram', 'Facebook'].map(s => (
                <a key={s} href="#" className="text-xs px-3 py-1.5 border border-primary-foreground/20 rounded-sm opacity-70 hover:opacity-100 transition-opacity">
                  {s}
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-primary-foreground/10 text-center text-xs opacity-50">
          © 2026 Grand Atlas Hotel. {t('footer.rights', lang)}.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
