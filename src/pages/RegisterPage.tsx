import { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate, Link } from 'react-router-dom';
import Navbar from '@/components/Navbar';
import { useAppStore, useAuthStore } from '@/lib/store';
import { t } from '@/lib/i18n';
import { toast } from 'sonner';

const RegisterPage = () => {
  const { lang } = useAppStore();
  const { register } = useAuthStore();
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [phone, setPhone] = useState('+998 ');
  const [nickname, setNickname] = useState('');
  const [pin, setPin] = useState('');
  const [confirmPin, setConfirmPin] = useState('');
  const [displayName, setDisplayName] = useState('');

  const pinStrength = pin.length < 4 ? 0 : pin.length < 5 ? 1 : 2;

  const handleSubmit = () => {
    if (pin !== confirmPin) {
      toast.error(lang === 'uz' ? "PIN mos kelmadi" : lang === 'ru' ? 'ПИН не совпадает' : 'PINs do not match');
      return;
    }
    const cleanPhone = phone.replace(/\D/g, '');
    const result = register({ phone: cleanPhone, nickname, pin, displayName });
    if (result.success) {
      toast.success(lang === 'uz' ? 'Hisob yaratildi!' : lang === 'ru' ? 'Аккаунт создан!' : 'Account created!');
      navigate('/dashboard');
    } else {
      toast.error(result.error === 'phone_exists'
        ? (lang === 'uz' ? "Bu raqam allaqachon ro'yxatdan o'tgan" : lang === 'ru' ? 'Этот номер уже зарегистрирован' : 'Phone already registered')
        : (lang === 'uz' ? 'Bu nom band' : lang === 'ru' ? 'Имя занято' : 'Nickname taken'));
    }
  };

  return (
    <div className="min-h-screen">
      <Navbar />
      <div className="pt-24 pb-20 flex items-center justify-center min-h-screen">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
          className="w-full max-w-sm mx-auto px-4">
          <h1 className="font-serif text-3xl font-bold text-foreground text-center mb-2">{t('auth.register', lang)}</h1>
          <p className="text-center text-muted-foreground text-sm mb-8">
            {lang === 'uz' ? `Qadam ${step}/4` : lang === 'ru' ? `Шаг ${step}/4` : `Step ${step}/4`}
          </p>

          {step === 1 && (
            <div className="space-y-4">
              <div>
                <label className="text-sm text-muted-foreground mb-1 block">{t('auth.phone', lang)}</label>
                <div className="flex items-center gap-2">
                  <span className="text-lg">🇺🇿</span>
                  <input value={phone} onChange={e => setPhone(e.target.value)}
                    className="flex-1 px-4 py-2.5 bg-background border border-border rounded-sm text-sm"
                    placeholder="+998 XX XXX XX XX" />
                </div>
              </div>
              <button onClick={() => setStep(2)} className="w-full py-3 bg-gradient-gold text-espresso font-semibold rounded-sm">
                {lang === 'uz' ? 'Davom etish' : lang === 'ru' ? 'Продолжить' : 'Continue'}
              </button>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-4">
              <div>
                <label className="text-sm text-muted-foreground mb-1 block">{t('auth.nickname', lang)}</label>
                <input value={nickname} onChange={e => setNickname(e.target.value)}
                  className="w-full px-4 py-2.5 bg-background border border-border rounded-sm text-sm"
                  placeholder="username" />
              </div>
              <button onClick={() => setStep(3)} disabled={!nickname} className="w-full py-3 bg-gradient-gold text-espresso font-semibold rounded-sm disabled:opacity-50">
                {lang === 'uz' ? 'Davom etish' : lang === 'ru' ? 'Продолжить' : 'Continue'}
              </button>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-4">
              <div>
                <label className="text-sm text-muted-foreground mb-1 block">{t('auth.createPin', lang)}</label>
                <p className="text-xs text-accent mb-2">{t('auth.pinHint', lang)}</p>
                <input value={pin} onChange={e => setPin(e.target.value.replace(/\D/g, '').slice(0, 6))}
                  type="password" maxLength={6}
                  className="w-full px-4 py-2.5 bg-background border border-border rounded-sm text-sm tracking-[0.5em] text-center"
                  placeholder="• • • •" />
                <div className="flex gap-1 mt-2">
                  {[0,1,2].map(i => (
                    <div key={i} className={`h-1 flex-1 rounded-full transition-colors ${
                      i <= pinStrength && pin.length > 0 ? (pinStrength === 0 ? 'bg-destructive' : pinStrength === 1 ? 'bg-accent' : 'bg-green-500') : 'bg-muted'
                    }`} />
                  ))}
                </div>
              </div>
              <div>
                <label className="text-sm text-muted-foreground mb-1 block">
                  {lang === 'uz' ? 'PIN tasdiqlash' : lang === 'ru' ? 'Подтвердите ПИН' : 'Confirm PIN'}
                </label>
                <input value={confirmPin} onChange={e => setConfirmPin(e.target.value.replace(/\D/g, '').slice(0, 6))}
                  type="password" maxLength={6}
                  className="w-full px-4 py-2.5 bg-background border border-border rounded-sm text-sm tracking-[0.5em] text-center"
                  placeholder="• • • •" />
              </div>
              <button onClick={() => setStep(4)} disabled={pin.length < 4 || pin !== confirmPin}
                className="w-full py-3 bg-gradient-gold text-espresso font-semibold rounded-sm disabled:opacity-50">
                {lang === 'uz' ? 'Davom etish' : lang === 'ru' ? 'Продолжить' : 'Continue'}
              </button>
            </div>
          )}

          {step === 4 && (
            <div className="space-y-4">
              <div>
                <label className="text-sm text-muted-foreground mb-1 block">{t('auth.displayName', lang)}</label>
                <input value={displayName} onChange={e => setDisplayName(e.target.value)}
                  className="w-full px-4 py-2.5 bg-background border border-border rounded-sm text-sm"
                  placeholder={lang === 'uz' ? 'Ismingiz' : lang === 'ru' ? 'Ваше имя' : 'Your name'} />
              </div>
              <button onClick={handleSubmit} className="w-full py-3 bg-gradient-gold text-espresso font-semibold rounded-sm">
                {t('auth.register', lang)}
              </button>
            </div>
          )}

          <div className="mt-4 text-center">
            <Link to="/login" className="text-sm text-muted-foreground hover:text-foreground">
              {lang === 'uz' ? 'Hisobingiz bormi?' : lang === 'ru' ? 'Есть аккаунт?' : 'Have an account?'} {t('auth.login', lang)}
            </Link>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default RegisterPage;
