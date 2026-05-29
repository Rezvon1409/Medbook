'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useTranslation } from 'react-i18next';
import { useSelector, useDispatch } from 'react-redux';
import { selectCurrentUser, logOut } from '../../store/slices/authSlice';
import { useTheme } from '../../shared/hooks/useTheme';
import { Button } from '../../shared/ui/Button';
import { useLogoutMutation } from '../../store/api/authApi';
import { Globe, Sun, Moon, Menu, X, User as UserIcon, Calendar, Compass, ShieldAlert } from 'lucide-react';
import '../../i18n/config';

export const Header: React.FC = () => {
  const { t, i18n } = useTranslation();
  const { isDark, toggleTheme } = useTheme();
  const user = useSelector(selectCurrentUser);
  const dispatch = useDispatch();
  const pathname = usePathname();
  const router = useRouter();

  const [logoutTrigger] = useLogoutMutation();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isLangOpen, setIsLangOpen] = useState(false);

  const handleLogout = async () => {
    try {
      await logoutTrigger().unwrap();
    } catch (e) {
      // Ignore network errors on logout
    }
    dispatch(logOut());
    router.push('/');
  };

  const changeLanguage = (lng: string) => {
    i18n.changeLanguage(lng);
    setIsLangOpen(false);
  };

  const navLinks = [
    { href: '/', label: t('common.home') },
    { href: '/doctors', label: t('common.doctors') },
    { href: '/hospitals', label: t('common.hospitals') },
  ];

  return (
    <header className="sticky top-0 z-50 w-full border-b border-slate-100 dark:border-dark-border bg-white/80 dark:bg-dark-bg/80 backdrop-blur-md transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-medical-500 to-accent-cyan flex items-center justify-center text-white font-bold text-lg shadow-md shadow-medical-500/20">
            M
          </div>
          <span className="text-xl font-bold bg-gradient-to-r from-medical-500 to-accent-cyan bg-clip-text text-transparent">
            {t('common.appName')}
          </span>
        </Link>

        {/* Desktop Nav Links */}
        <nav className="hidden md:flex items-center gap-6">
          {navLinks.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`text-sm font-medium transition-colors hover:text-medical-500 ${
                  isActive
                    ? 'text-medical-500 dark:text-medical-400 font-semibold'
                    : 'text-slate-600 dark:text-slate-300'
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        {/* Actions Menu */}
        <div className="hidden md:flex items-center gap-4">
          
          {/* Dark Mode Toggle */}
          <button
            onClick={toggleTheme}
            className="p-2 text-slate-500 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-dark-card rounded-lg transition-colors cursor-pointer"
            aria-label="Toggle Theme"
          >
            {isDark ? <Sun className="w-5 h-5 text-amber-500" /> : <Moon className="w-5 h-5" />}
          </button>

          {/* Language Selector */}
          <div className="relative">
            <button
              onClick={() => setIsLangOpen(!isLangOpen)}
              className="p-2 text-slate-500 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-dark-card rounded-lg transition-colors flex items-center gap-1 cursor-pointer"
            >
              <Globe className="w-5 h-5" />
              <span className="text-xs uppercase font-semibold">{i18n.language || 'ru'}</span>
            </button>
            
            {isLangOpen && (
              <div className="absolute right-0 mt-2 w-32 bg-white dark:bg-dark-card border border-slate-100 dark:border-dark-border rounded-xl shadow-lg py-1 z-50">
                <button
                  onClick={() => changeLanguage('tj')}
                  className="w-full text-left px-4 py-2 text-sm text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 cursor-pointer"
                >
                  {t('common.tj')}
                </button>
                <button
                  onClick={() => changeLanguage('ru')}
                  className="w-full text-left px-4 py-2 text-sm text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 cursor-pointer"
                >
                  {t('common.ru')}
                </button>
                <button
                  onClick={() => changeLanguage('en')}
                  className="w-full text-left px-4 py-2 text-sm text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 cursor-pointer"
                >
                  {t('common.en')}
                </button>
              </div>
            )}
          </div>

          {/* User Auth Info */}
          {user ? (
            <div className="flex items-center gap-3">
              <Link href="/appointments">
                <Button variant="outline" size="sm" className="flex items-center gap-2">
                  <Calendar className="w-4 h-4" />
                  {t('common.appointments')}
                </Button>
              </Link>
              {(user.role === 'SUPER_ADMIN' || user.role === 'DOCTOR') && (
                <Link href="/admin">
                  <Button variant="outline" size="sm" className="flex items-center gap-2 border-indigo-200 text-indigo-600 hover:bg-indigo-50 dark:border-indigo-900/30 dark:text-indigo-400 dark:hover:bg-indigo-950/20 font-semibold shadow-sm shadow-indigo-500/5">
                    <ShieldAlert className="w-4 h-4" />
                    Панель
                  </Button>
                </Link>
              )}
              <div className="flex items-center gap-2 pl-2 border-l border-slate-100 dark:border-dark-border">
                <div className="w-8 h-8 rounded-full bg-medical-100 dark:bg-medical-900/40 text-medical-600 dark:text-medical-400 flex items-center justify-center font-bold text-sm">
                  {user.name.charAt(0)}
                </div>
                <span className="text-sm font-medium max-w-[120px] truncate text-slate-700 dark:text-slate-200">
                  {user.name}
                </span>
                <Button variant="ghost" size="sm" onClick={handleLogout} className="px-2">
                  {t('common.logout')}
                </Button>
              </div>
            </div>
          ) : (
            <div className="flex items-center gap-2">
              <Link href="/login">
                <Button variant="ghost" size="sm">
                  {t('common.login')}
                </Button>
              </Link>
              <Link href="/register">
                <Button size="sm">
                  {t('common.register')}
                </Button>
              </Link>
            </div>
          )}
        </div>

        {/* Mobile Menu Button */}
        <div className="md:hidden flex items-center gap-2">
          {/* Dark Mode */}
          <button
            onClick={toggleTheme}
            className="p-2 text-slate-500 dark:text-slate-400 rounded-lg"
          >
            {isDark ? <Sun className="w-5 h-5 text-amber-500" /> : <Moon className="w-5 h-5" />}
          </button>
          
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="p-2 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-dark-card rounded-lg"
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

      </div>

      {/* Mobile Drawer */}
      {isMenuOpen && (
        <div className="md:hidden border-t border-slate-100 dark:border-dark-border bg-white dark:bg-dark-bg p-4 flex flex-col gap-4 animate-in slide-in-from-top duration-200">
          <nav className="flex flex-col gap-2.5">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setIsMenuOpen(false)}
                className={`px-3 py-2 rounded-lg text-base font-medium ${
                  pathname === link.href
                    ? 'bg-medical-50 text-medical-600 dark:bg-medical-950/20 dark:text-medical-400'
                    : 'text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-dark-card'
                }`}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="flex flex-col gap-2.5 pt-4 border-t border-slate-100 dark:border-dark-border">
            <div className="flex justify-between items-center px-3">
              <span className="text-sm text-slate-500 dark:text-slate-400">{t('common.city')}</span>
              <div className="flex gap-2">
                <button
                  onClick={() => changeLanguage('tj')}
                  className={`text-xs font-semibold px-2 py-1 rounded ${
                    i18n.language === 'tj' ? 'bg-medical-500 text-white' : 'bg-slate-100 dark:bg-dark-card'
                  }`}
                >
                  TJ
                </button>
                <button
                  onClick={() => changeLanguage('ru')}
                  className={`text-xs font-semibold px-2 py-1 rounded ${
                    i18n.language === 'ru' ? 'bg-medical-500 text-white' : 'bg-slate-100 dark:bg-dark-card'
                  }`}
                >
                  RU
                </button>
                <button
                  onClick={() => changeLanguage('en')}
                  className={`text-xs font-semibold px-2 py-1 rounded ${
                    i18n.language === 'en' ? 'bg-medical-500 text-white' : 'bg-slate-100 dark:bg-dark-card'
                  }`}
                >
                  EN
                </button>
              </div>
            </div>

            {user ? (
              <div className="flex flex-col gap-2.5 mt-2">
                <div className="flex items-center gap-3 px-3 py-2">
                  <div className="w-10 h-10 rounded-full bg-medical-100 dark:bg-medical-900/40 text-medical-600 dark:text-medical-400 flex items-center justify-center font-bold">
                    {user.name.charAt(0)}
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold text-slate-800 dark:text-slate-200">{user.name}</h4>
                    <p className="text-xs text-slate-500 dark:text-slate-400">{user.email}</p>
                  </div>
                </div>
                <Link href="/appointments" onClick={() => setIsMenuOpen(false)}>
                  <Button variant="outline" className="w-full justify-start gap-2">
                    <Calendar className="w-4 h-4" />
                    {t('common.appointments')}
                  </Button>
                </Link>
                {(user.role === 'SUPER_ADMIN' || user.role === 'DOCTOR') && (
                  <Link href="/admin" onClick={() => setIsMenuOpen(false)}>
                    <Button variant="outline" className="w-full justify-start gap-2 border-indigo-200 text-indigo-600 hover:bg-indigo-50 dark:border-indigo-900/30 dark:text-indigo-400">
                      <ShieldAlert className="w-4 h-4" />
                      Панель управления
                    </Button>
                  </Link>
                )}
                <Button variant="ghost" onClick={handleLogout} className="w-full justify-start text-red-500 hover:bg-red-50 dark:hover:bg-red-950/20">
                  {t('common.logout')}
                </Button>
              </div>
            ) : (
              <div className="flex flex-col gap-2 mt-2">
                <Link href="/login" onClick={() => setIsMenuOpen(false)}>
                  <Button variant="outline" className="w-full">
                    {t('common.login')}
                  </Button>
                </Link>
                <Link href="/register" onClick={() => setIsMenuOpen(false)}>
                  <Button className="w-full">
                    {t('common.register')}
                  </Button>
                </Link>
              </div>
            )}
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
