import { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { User, Calendar, Settings, LogOut, Clock } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { useAppStore, useAuthStore } from '@/lib/store';
import { t } from '@/lib/i18n';
import { format, differenceInDays } from 'date-fns';

const DashboardPage = () => {
  const { lang, currency } = useAppStore();
  const { user, bookings, logout } = useAuthStore();
  const navigate = useNavigate();
  const [tab, setTab] = useState<'upcoming' | 'past' | 'cancelled'>('upcoming');

  if (!user) {
    navigate('/login');
    return null;
  }

  const userBookings = bookings.filter(b => b.userId === user.id && b.status === tab);

  const tabs = [
    { key: 'upcoming' as const, label: t('dashboard.upcoming', lang) },
    { key: 'past' as const, label: t('dashboard.past', lang) },
    { key: 'cancelled' as const, label: t('dashboard.cancelled', lang) },
  ];

  return (
    <div className="min-h-screen">
      <Navbar />
      <div className="pt-24 pb-20">
        <div className="container mx-auto px-4">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            {/* Profile Header */}
            <div className="flex items-center gap-4 mb-10">
              <div className="w-16 h-16 rounded-full bg-accent/20 flex items-center justify-center font-serif text-2xl font-bold text-accent">
                {(user.displayName || user.nickname).charAt(0).toUpperCase()}
              </div>
              <div>
                <h1 className="font-serif text-2xl font-bold text-foreground">{user.displayName || user.nickname}</h1>
                <p className="text-sm text-muted-foreground">@{user.nickname} · +{user.phone.slice(0,3)} *** ** {user.phone.slice(-2)}</p>
              </div>
              <button onClick={() => { logout(); navigate('/'); }}
                className="ml-auto flex items-center gap-1 text-sm text-muted-foreground hover:text-destructive">
                <LogOut size={14} /> {t('nav.logout', lang)}
              </button>
            </div>

            {/* Tabs */}
            <div className="flex items-center gap-1 mb-8 border-b border-border">
              {tabs.map(tb => (
                <button key={tb.key} onClick={() => setTab(tb.key)}
                  className={`px-4 py-2.5 text-sm font-medium border-b-2 transition-colors ${
                    tab === tb.key ? 'border-accent text-foreground' : 'border-transparent text-muted-foreground hover:text-foreground'
                  }`}>
                  {tb.label}
                </button>
              ))}
            </div>

            {/* Bookings */}
            {userBookings.length === 0 ? (
              <div className="text-center py-16">
                <Calendar className="mx-auto mb-4 text-muted-foreground" size={40} />
                <p className="text-muted-foreground">
                  {lang === 'uz' ? 'Bronlar topilmadi' : lang === 'ru' ? 'Бронирований нет' : 'No bookings found'}
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {userBookings.map(b => {
                  const daysUntil = differenceInDays(new Date(b.checkIn), new Date());
                  return (
                    <div key={b.id} className="bg-card border border-border rounded-sm p-5">
                      <div className="flex items-start justify-between mb-3">
                        <div>
                          <h3 className="font-serif text-lg font-semibold text-foreground">{b.roomType}</h3>
                          <p className="text-xs text-muted-foreground font-mono">{b.bookingCode}</p>
                        </div>
                        <span className={`px-2 py-0.5 text-xs rounded-sm ${
                          b.status === 'upcoming' ? 'bg-green-500/10 text-green-600' :
                          b.status === 'cancelled' ? 'bg-destructive/10 text-destructive' :
                          'bg-muted text-muted-foreground'
                        }`}>
                          {t(`dashboard.${b.status}`, lang)}
                        </span>
                      </div>
                      <div className="text-sm text-muted-foreground space-y-1">
                        <p>{format(new Date(b.checkIn), 'dd.MM.yyyy')} — {format(new Date(b.checkOut), 'dd.MM.yyyy')}</p>
                        <p>{b.guests.adults} {t('booking.adults', lang)}{b.guests.children > 0 ? `, ${b.guests.children} ${t('booking.children', lang)}` : ''}</p>
                      </div>
                      {b.status === 'upcoming' && daysUntil > 0 && (
                        <div className="flex items-center gap-1 mt-3 text-xs text-accent">
                          <Clock size={12} />
                          <span>{daysUntil} {lang === 'uz' ? 'kun qoldi' : lang === 'ru' ? 'дней осталось' : 'days left'}</span>
                        </div>
                      )}
                      <div className="mt-3 pt-3 border-t border-border flex justify-between text-sm">
                        <span className="text-muted-foreground">{t('booking.deposit', lang)}</span>
                        <span className={b.depositPaid ? 'text-green-600' : 'text-destructive'}>
                          {b.depositPaid ? '✓' : '✗'} {currency === 'uzs' ? "200,000 so'm" : '$16'}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </motion.div>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default DashboardPage;
