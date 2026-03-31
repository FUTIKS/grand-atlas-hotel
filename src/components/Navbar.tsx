import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, User } from 'lucide-react';
import { useAppStore, useAuthStore } from '@/lib/store';
import { t } from '@/lib/i18n';

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const { lang, setLang, currency, setCurrency } = useAppStore();
  const { user, logout } = useAuthStore();
  const location = useLocation();

  const links = [
    { to: '/', label: t('nav.home', lang) },
    { to: '/rooms', label: t('nav.rooms', lang) },
    { to: '/booking', label: t('nav.booking', lang) },
  ];

  const isActive = (path: string) => location.pathname === path;

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border/50">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="font-serif text-xl md:text-2xl font-bold tracking-wider text-foreground">
          GRAND <span className="text-gradient-gold">ATLAS</span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-6">
          {links.map(l => (
            <Link
              key={l.to}
              to={l.to}
              className={`text-sm font-medium tracking-wide transition-colors ${
                isActive(l.to) ? 'text-accent' : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              {l.label}
            </Link>
          ))}
        </div>

        {/* Controls */}
        <div className="hidden md:flex items-center gap-3">
          {/* Lang */}
          <div className="flex items-center gap-1 text-xs border border-border rounded-sm overflow-hidden">
            {(['uz', 'ru', 'en'] as const).map(l => (
              <button
                key={l}
                onClick={() => setLang(l)}
                className={`px-2 py-1 transition-colors ${
                  lang === l ? 'bg-primary text-primary-foreground' : 'text-muted-foreground hover:text-foreground'
                }`}
              >
                {l.toUpperCase()}
              </button>
            ))}
          </div>

          {/* Currency */}
          <button
            onClick={() => setCurrency(currency === 'uzs' ? 'usd' : 'uzs')}
            className="text-xs px-2 py-1 border border-border rounded-sm text-muted-foreground hover:text-foreground transition-colors"
          >
            {currency === 'uzs' ? "SO'M" : 'USD'}
          </button>

          {/* Auth */}
          {user ? (
            <div className="flex items-center gap-2">
              <Link to="/dashboard" className="flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground">
                <User size={16} />
                <span>{user.displayName || user.nickname}</span>
              </Link>
              <button onClick={logout} className="text-xs text-muted-foreground hover:text-destructive">
                {t('nav.logout', lang)}
              </button>
            </div>
          ) : (
            <Link to="/login" className="text-sm font-medium text-accent hover:text-accent/80">
              {t('nav.login', lang)}
            </Link>
          )}
        </div>

        {/* Mobile menu button */}
        <button onClick={() => setOpen(!open)} className="md:hidden text-foreground">
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-background border-b border-border overflow-hidden"
          >
            <div className="container mx-auto px-4 py-4 flex flex-col gap-3">
              {links.map(l => (
                <Link
                  key={l.to}
                  to={l.to}
                  onClick={() => setOpen(false)}
                  className={`text-sm py-2 ${isActive(l.to) ? 'text-accent' : 'text-muted-foreground'}`}
                >
                  {l.label}
                </Link>
              ))}
              <div className="flex items-center gap-2 pt-2 border-t border-border">
                {(['uz', 'ru', 'en'] as const).map(l => (
                  <button key={l} onClick={() => setLang(l)}
                    className={`text-xs px-2 py-1 rounded ${lang === l ? 'bg-primary text-primary-foreground' : 'text-muted-foreground'}`}>
                    {l.toUpperCase()}
                  </button>
                ))}
                <button onClick={() => setCurrency(currency === 'uzs' ? 'usd' : 'uzs')}
                  className="text-xs px-2 py-1 border border-border rounded text-muted-foreground ml-auto">
                  {currency === 'uzs' ? "SO'M" : 'USD'}
                </button>
              </div>
              {user ? (
                <div className="flex items-center justify-between pt-2 border-t border-border">
                  <Link to="/dashboard" onClick={() => setOpen(false)} className="text-sm text-foreground">
                    {t('nav.dashboard', lang)}
                  </Link>
                  <button onClick={() => { logout(); setOpen(false); }} className="text-xs text-destructive">
                    {t('nav.logout', lang)}
                  </button>
                </div>
              ) : (
                <Link to="/login" onClick={() => setOpen(false)} className="text-sm text-accent pt-2 border-t border-border">
                  {t('nav.login', lang)}
                </Link>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
