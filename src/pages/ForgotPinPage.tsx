import { useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import Navbar from '@/components/Navbar';
import { useAppStore, useAuthStore } from '@/lib/store';
import { toast } from 'sonner';

const ForgotPinPage = () => {
  const { lang } = useAppStore();
  const { users } = useAuthStore();
  const [phone, setPhone] = useState('+998 ');
  const [found, setFound] = useState<{ masked: string } | null>(null);

  const handleSearch = () => {
    const clean = phone.replace(/\D/g, '');
    const user = users.find(u => u.phone === clean);
    if (user) {
      const name = user.displayName || user.nickname;
      const masked = name.charAt(0) + '***' + (name.length > 2 ? ' ' + name.charAt(name.length - 1) + '***' : '');
      setFound({ masked });
    } else {
      toast.error(lang === 'uz' ? 'Foydalanuvchi topilmadi' : lang === 'ru' ? 'Пользователь не найден' : 'User not found');
    }
  };

  return (
    <div className="min-h-screen">
      <Navbar />
      <div className="pt-24 pb-20 flex items-center justify-center min-h-screen">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
          className="w-full max-w-sm mx-auto px-4">
          <h1 className="font-serif text-3xl font-bold text-foreground text-center mb-8">
            {lang === 'uz' ? 'PIN tiklash' : lang === 'ru' ? 'Восстановление ПИН' : 'PIN Recovery'}
          </h1>

          {!found ? (
            <div className="space-y-4">
              <input value={phone} onChange={e => setPhone(e.target.value)}
                className="w-full px-4 py-2.5 bg-background border border-border rounded-sm text-sm"
                placeholder="+998 XX XXX XX XX" />
              <button onClick={handleSearch} className="w-full py-3 bg-gradient-gold text-espresso font-semibold rounded-sm">
                {lang === 'uz' ? 'Qidirish' : lang === 'ru' ? 'Найти' : 'Search'}
              </button>
            </div>
          ) : (
            <div className="text-center space-y-4">
              <p className="text-muted-foreground">{lang === 'uz' ? 'Topildi:' : lang === 'ru' ? 'Найден:' : 'Found:'}</p>
              <p className="font-serif text-xl font-bold text-foreground">{found.masked}</p>
              <p className="text-sm text-muted-foreground">
                {lang === 'uz' ? "PIN tiklash uchun qo'llab-quvvatlash xizmatiga murojaat qiling" :
                 lang === 'ru' ? 'Для сброса ПИН обратитесь в службу поддержки' :
                 'Contact support to reset your PIN'}
              </p>
            </div>
          )}

          <Link to="/login" className="block text-center mt-6 text-sm text-muted-foreground hover:text-foreground">
            ← {lang === 'uz' ? 'Kirish sahifasiga' : lang === 'ru' ? 'К входу' : 'Back to login'}
          </Link>
        </motion.div>
      </div>
    </div>
  );
};

export default ForgotPinPage;
