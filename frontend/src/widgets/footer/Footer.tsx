'use client';

import React from 'react';
import Link from 'next/link';
import { useTranslation } from 'react-i18next';
import '../../i18n/config';

export const Footer: React.FC = () => {
  const { t } = useTranslation();
  const currentYear = new Date().getFullYear();

  return (
    <footer className="w-full bg-slate-50 dark:bg-dark-card border-t border-slate-100 dark:border-dark-border py-12 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-4 gap-8">
        
        {/* About MedBook */}
        <div className="md:col-span-2 flex flex-col gap-4">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-medical-500 to-accent-cyan flex items-center justify-center text-white font-bold text-base shadow-sm">
              M
            </div>
            <span className="text-lg font-bold bg-gradient-to-r from-medical-500 to-accent-cyan bg-clip-text text-transparent">
              {t('common.appName')}
            </span>
          </div>
          <p className="text-sm text-slate-500 dark:text-slate-400 max-w-sm leading-relaxed">
            {t('landing.footerText')}
          </p>
        </div>

        {/* Quick Links */}
        <div className="flex flex-col gap-3">
          <h4 className="text-sm font-bold text-slate-800 dark:text-slate-200 uppercase tracking-wider">
            {t('common.navigation')}
          </h4>
          <Link href="/" className="text-sm text-slate-500 dark:text-slate-400 hover:text-medical-500 transition-colors">
            {t('common.home')}
          </Link>
          <Link href="/doctors" className="text-sm text-slate-500 dark:text-slate-400 hover:text-medical-500 transition-colors">
            {t('common.doctors')}
          </Link>
          <Link href="/hospitals" className="text-sm text-slate-500 dark:text-slate-400 hover:text-medical-500 transition-colors">
            {t('common.hospitals')}
          </Link>
        </div>

        {/* Contact Info */}
        <div className="flex flex-col gap-3">
          <h4 className="text-sm font-bold text-slate-800 dark:text-slate-200 uppercase tracking-wider">
            {t('common.contacts')}
          </h4>
          <p className="text-sm text-slate-500 dark:text-slate-400 leading-normal">
            Dushanbe, Tajikistan<br />
            Rudaki Avenue 34
          </p>
          <p className="text-sm font-semibold text-medical-600 dark:text-medical-400">
            support@medbook.tj
          </p>
        </div>

      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12 pt-6 border-t border-slate-200/60 dark:border-dark-border flex flex-col md:flex-row justify-between items-center gap-4">
        <p className="text-xs text-slate-400 dark:text-slate-500">
          &copy; {currentYear} {t('common.appName')}. All rights reserved.
        </p>
        <p className="text-xs text-slate-400 dark:text-slate-500">
          "Медицина в одно касание"
        </p>
      </div>
    </footer>
  );
};

export default Footer;
