import { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate, Link } from 'react-router-dom';
import Navbar from '@/components/Navbar';
import { useAppStore, useAuthStore } from '@/lib/store';
import { t } from '@/lib/i18n';
import { toast } from 'sonner';

const LoginPage = () => {
  const { lang } = useAppStore();
  const { login } = useAuthStore();
  const navigate = useNavigate();
  const [phone, setPhone] = useState('+998 ');
  const [pin, setPin] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanPhone = phone.replace(/\D/g, '');
    if (login(cleanPhone, pin)) {
      toast.success(lang === 'uz' ? 'Xush kelibsiz!' : lang === 'ru' ? 'Добро пожаловать!' : 'Welcome!');
      navigate('/dashboard');
    } else {
      toast.error(lang === 'uz' ? "Noto'g'ri telefon yoki PIN" : lang === 'ru' ? 'Неверный телефон или ПИН' : 'Invalid phone or PIN');
    }
  };

  return (
    <div className="min-h-screen">
      <Navbar />
      <div className="pt-24 pb-20 flex items-center justify-center min-h-screen">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
          className="w-full max-w-sm mx-auto px-4">
          <h1 className="font-serif text-3xl font-bold text-foreground text-center mb-8">{t('auth.login', lang)}</h1>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="text-sm text-muted-foreground mb-1 block">{t('auth.phone', lang)}</label>
              <input value={phone} onChange={e => setPhone(e.target.value)}
                className="w-full px-4 py-2.5 bg-background border border-border rounded-sm text-sm"
                placeholder="+998 XX XXX XX XX" />
            </div>
            <div>
              <label className="text-sm text-muted-foreground mb-1 block">{t('auth.pin', lang)}</label>
              <input value={pin} onChange={e => setPin(e.target.value.replace(/\D/g, '').slice(0, 6))}
                type="password" maxLength={6}
                className="w-full px-4 py-2.5 bg-background border border-border rounded-sm text-sm tracking-[0.5em] text-center"
                placeholder="• • • •" />
            </div>
            <button type="submit" className="w-full py-3 bg-gradient-gold text-espresso font-semibold rounded-sm hover:opacity-90 transition-opacity">
              {t('auth.login', lang)}
            </button>
          </form>
          <div className="mt-4 text-center space-y-2">
            <Link to="/forgot-pin" className="text-sm text-accent hover:underline block">{t('auth.forgotPin', lang)}</Link>
            <Link to="/register" className="text-sm text-muted-foreground hover:text-foreground block">{t('auth.register', lang)}</Link>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default LoginPage;
