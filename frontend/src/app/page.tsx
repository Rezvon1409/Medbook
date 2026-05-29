'use client';

import React from 'react';
import Link from 'next/link';
import { useTranslation } from 'react-i18next';
import { useGetDoctorsQuery } from '../store/api/doctorsApi';
import { useGetHospitalsQuery } from '../store/api/hospitalsApi';
import { Button } from '../shared/ui/Button';
import { Card } from '../shared/ui/Card';
import { Skeleton } from '../shared/ui/Skeleton';
import { User, ShieldCheck, Star, MapPin, Building, ArrowRight, ClipboardList, CheckCircle } from 'lucide-react';
import '../i18n/config';

export default function Home() {
  const { t } = useTranslation();

  // Load doctors and hospitals for visual presentation
  const { data: doctorsData, isLoading: isDoctorsLoading } = useGetDoctorsQuery({ rating: '4.7' });
  const { data: hospitalsData, isLoading: isHospitalsLoading } = useGetHospitalsQuery();

  const mockStats = [
    { value: '150+', label: t('landing.statsDoctors'), icon: <ShieldCheck className="w-6 h-6 text-medical-500" /> },
    { value: '25,000+', label: t('landing.statsPatients'), icon: <Star className="w-6 h-6 text-amber-500" /> },
    { value: '45,000+', label: t('landing.statsAppointments'), icon: <ClipboardList className="w-6 h-6 text-indigo-500" /> },
    { value: '35+', label: t('landing.statsHospitals'), icon: <Building className="w-6 h-6 text-emerald-500" /> },
  ];

  return (
    <div className="flex flex-col w-full pb-20">
      
      {/* 1. Hero Section */}
      <section className="relative w-full py-20 md:py-32 overflow-hidden bg-gradient-to-br from-medical-50 via-white to-sky-50 dark:from-dark-bg dark:via-[#11161d] dark:to-dark-bg transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          
          <div className="flex flex-col gap-6 text-left max-w-xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-medical-100/60 dark:bg-medical-950/20 text-medical-600 dark:text-medical-400 text-xs font-semibold rounded-full w-fit">
              <span className="w-2 h-2 rounded-full bg-medical-500 animate-pulse"></span>
              MedBook — медицина в одно касание
            </div>
            
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-tight text-slate-900 dark:text-white tracking-tight">
              {t('landing.heroTitle')}
            </h1>
            
            <p className="text-lg text-slate-600 dark:text-slate-300 leading-relaxed">
              {t('landing.heroSubtitle')}
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 mt-2">
              <Link href="/doctors">
                <Button size="lg" className="w-full sm:w-auto shadow-lg shadow-medical-500/20 flex items-center gap-2 group">
                  {t('common.bookNow')}
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
              <Link href="/hospitals">
                <Button variant="outline" size="lg" className="w-full sm:w-auto">
                  {t('landing.hospitals')}
                </Button>
              </Link>
            </div>
          </div>

          <div className="relative flex justify-center items-center">
            {/* Visual Glass Card Design */}
            <div className="w-full max-w-[460px] aspect-[4/3] rounded-3xl bg-gradient-to-tr from-medical-500 to-accent-cyan p-1 shadow-2xl shadow-medical-500/20 animate-pulse-subtle">
              <div className="w-full h-full rounded-[20px] bg-white dark:bg-dark-card p-6 flex flex-col justify-between">
                
                <div className="flex justify-between items-start">
                  <div className="flex gap-3 items-center">
                    <div className="w-12 h-12 rounded-xl bg-medical-500 flex items-center justify-center text-white text-xl font-bold shadow-md shadow-medical-500/20">
                      MB
                    </div>
                    <div>
                      <h3 className="font-bold text-slate-800 dark:text-white">Digital Medical Card</h3>
                      <p className="text-xs text-slate-400">MedBook Tajikistan</p>
                    </div>
                  </div>
                  <span className="px-2.5 py-1 bg-emerald-50 dark:bg-emerald-950/20 text-emerald-600 dark:text-emerald-400 text-[10px] font-bold rounded-full">
                    Active Secure
                  </span>
                </div>

                <div className="space-y-4">
                  <div className="h-[2px] bg-slate-100 dark:bg-dark-border w-full" />
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <p className="text-[10px] text-slate-400 uppercase tracking-wider">Patient Name</p>
                      <p className="text-sm font-semibold text-slate-700 dark:text-slate-200">Dilnoza Salimova</p>
                    </div>
                    <div>
                      <p className="text-[10px] text-slate-400 uppercase tracking-wider">Region / City</p>
                      <p className="text-sm font-semibold text-slate-700 dark:text-slate-200">Dushanbe</p>
                    </div>
                  </div>
                </div>

                <div className="flex justify-between items-center bg-slate-50 dark:bg-slate-900/60 p-3 rounded-xl">
                  <div className="flex items-center gap-2">
                    <div className="w-6 h-6 rounded-full bg-medical-100 dark:bg-medical-950 flex items-center justify-center">
                      <Star className="w-3.5 h-3.5 text-medical-600 dark:text-medical-400" />
                    </div>
                    <span className="text-xs font-medium text-slate-600 dark:text-slate-300">Upcoming consultation</span>
                  </div>
                  <span className="text-xs font-bold text-slate-700 dark:text-slate-200">Today, 14:00</span>
                </div>

              </div>
            </div>
          </div>

        </div>
      </section>

      {/* 2. Stats Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 -mt-8 relative z-10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 bg-white dark:bg-dark-card border border-slate-100 dark:border-dark-border p-6 rounded-2xl shadow-xl shadow-slate-100/40 dark:shadow-none transition-colors duration-300">
          {mockStats.map((stat, idx) => (
            <div key={idx} className="flex flex-col items-center text-center p-4 border-r last:border-r-0 border-slate-100 dark:border-dark-border max-md:even:border-r-0 max-md:nth-2:border-r-0">
              <div className="w-12 h-12 rounded-xl bg-slate-50 dark:bg-slate-900 flex items-center justify-center mb-3">
                {stat.icon}
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
                {stat.value}
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 font-medium">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 3. How It Works Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center">
        <h2 className="text-3xl font-bold text-slate-950 dark:text-white mb-2">{t('landing.howItWorks')}</h2>
        <p className="text-slate-500 max-w-md mx-auto mb-12">Book consultations easily with these three steps.</p>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          
          <Card className="flex flex-col items-center p-8 gap-4">
            <div className="w-16 h-16 rounded-2xl bg-medical-50 dark:bg-medical-950/20 text-medical-500 flex items-center justify-center text-2xl font-bold shadow-inner">
              1
            </div>
            <h3 className="text-lg font-bold text-slate-800 dark:text-white">{t('landing.howItWorksStep1')}</h3>
            <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
              {t('landing.howItWorksStep1Desc')}
            </p>
          </Card>

          <Card className="flex flex-col items-center p-8 gap-4">
            <div className="w-16 h-16 rounded-2xl bg-amber-50 dark:bg-amber-950/20 text-amber-500 flex items-center justify-center text-2xl font-bold shadow-inner">
              2
            </div>
            <h3 className="text-lg font-bold text-slate-800 dark:text-white">{t('landing.howItWorksStep2')}</h3>
            <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
              {t('landing.howItWorksStep2Desc')}
            </p>
          </Card>

          <Card className="flex flex-col items-center p-8 gap-4">
            <div className="w-16 h-16 rounded-2xl bg-emerald-50 dark:bg-emerald-950/20 text-emerald-500 flex items-center justify-center text-2xl font-bold shadow-inner">
              3
            </div>
            <h3 className="text-lg font-bold text-slate-800 dark:text-white">{t('landing.howItWorksStep3')}</h3>
            <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
              {t('landing.howItWorksStep3Desc')}
            </p>
          </Card>

        </div>
      </section>

      {/* 4. Top Rated Doctors */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="flex justify-between items-end mb-10">
          <div>
            <h2 className="text-3xl font-bold text-slate-900 dark:text-white">{t('landing.topDoctors')}</h2>
            <p className="text-slate-500 mt-1">{t('landing.topDoctorsSubtitle')}</p>
          </div>
          <Link href="/doctors">
            <Button variant="ghost" className="flex items-center gap-1.5 text-medical-600">
              See All <ArrowRight className="w-4 h-4" />
            </Button>
          </Link>
        </div>

        {isDoctorsLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Skeleton className="h-44" />
            <Skeleton className="h-44" />
            <Skeleton className="h-44" />
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {doctorsData?.data?.slice(0, 3).map((doc) => (
              <Card key={doc.id} hoverable className="flex flex-col justify-between h-full">
                <div>
                  <div className="flex gap-4 items-start">
                    <img
                      src={doc.photoUrl || 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?q=80&w=200'}
                      alt={doc.user?.name}
                      className="w-16 h-16 rounded-xl object-cover border border-slate-100 dark:border-dark-border"
                    />
                    <div className="flex-1">
                      <div className="flex items-center gap-1.5 bg-emerald-50 dark:bg-emerald-950/20 text-emerald-600 dark:text-emerald-400 px-2 py-0.5 rounded-md text-[10px] font-bold w-fit mb-1.5">
                        <CheckCircle className="w-3 h-3" />
                        {t('common.verified')}
                      </div>
                      <h3 className="font-bold text-slate-800 dark:text-white leading-tight">
                        {doc.user?.name}
                      </h3>
                      <p className="text-xs text-slate-500 dark:text-slate-400 font-medium mt-0.5">
                        {doc.specialisation}
                      </p>
                    </div>
                  </div>

                  <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-2 mt-4 leading-relaxed">
                    {doc.bio}
                  </p>
                </div>

                <div className="space-y-4 mt-6">
                  <div className="h-[1px] bg-slate-100 dark:bg-dark-border" />
                  <div className="flex justify-between items-center text-xs">
                    <div className="flex items-center gap-1 text-slate-600 dark:text-slate-300 font-medium">
                      <Star className="w-4 h-4 text-amber-500 fill-amber-500" />
                      {doc.rating}
                    </div>
                    <div className="text-slate-500 dark:text-slate-400">
                      Fee: <span className="font-bold text-slate-800 dark:text-slate-200">{doc.consultationFee} TJS</span>
                    </div>
                  </div>
                  <Link href={`/doctors/${doc.id}`} className="block w-full">
                    <Button className="w-full" size="sm">
                      {t('common.bookNow')}
                    </Button>
                  </Link>
                </div>
              </Card>
            ))}
          </div>
        )}
      </section>

      {/* 5. Partner Hospitals */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 bg-slate-50 dark:bg-[#11161d] rounded-3xl transition-colors duration-300">
        <div className="max-w-3xl mx-auto text-center mb-12">
          <h2 className="text-3xl font-bold text-slate-900 dark:text-white">{t('landing.hospitals')}</h2>
          <p className="text-slate-500 mt-1">{t('landing.hospitalsSubtitle')}</p>
        </div>

        {isHospitalsLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 px-6">
            <Skeleton className="h-44" />
            <Skeleton className="h-44" />
            <Skeleton className="h-44" />
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 px-6">
            {hospitalsData?.data?.slice(0, 3).map((hosp) => (
              <Card key={hosp.id} hoverable className="flex flex-col justify-between h-full bg-white dark:bg-dark-card border-none shadow-md">
                <div>
                  <img
                    src={hosp.photoUrl || 'https://images.unsplash.com/photo-1587351021759-3e566b6af7cc?q=80&w=600'}
                    alt={hosp.name}
                    className="w-full h-40 object-cover rounded-xl border border-slate-100 dark:border-dark-border"
                  />
                  <div className="mt-4">
                    <h3 className="font-bold text-slate-800 dark:text-white text-base leading-snug">
                      {hosp.name}
                    </h3>
                    <div className="flex items-center gap-1 mt-1 text-slate-500 dark:text-slate-400 text-xs">
                      <MapPin className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                      <span className="truncate">{hosp.address}, {hosp.city}</span>
                    </div>
                  </div>
                </div>

                <div className="space-y-4 mt-6">
                  <div className="h-[1px] bg-slate-100 dark:bg-dark-border" />
                  <div className="flex justify-between items-center text-xs">
                    <span className="font-medium text-slate-600 dark:text-slate-300">
                      Rating: {hosp.rating}
                    </span>
                    <span className="text-medical-600 dark:text-medical-400 font-semibold">
                      {hosp.phone}
                    </span>
                  </div>
                  <Link href={`/hospitals/${hosp.id}`} className="block w-full">
                    <Button variant="outline" className="w-full" size="sm">
                      {t('common.viewProfile')}
                    </Button>
                  </Link>
                </div>
              </Card>
            ))}
          </div>
        )}
      </section>

      {/* 6. FAQ Section */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <h2 className="text-3xl font-bold text-slate-900 dark:text-white text-center mb-12">
          {t('landing.faq')}
        </h2>
        
        <div className="space-y-4">
          <div className="p-5 bg-white dark:bg-dark-card border border-slate-100 dark:border-dark-border rounded-xl">
            <h4 className="font-bold text-slate-800 dark:text-white text-base">Is booking appointments via MedBook free?</h4>
            <p className="text-sm text-slate-500 dark:text-slate-400 mt-2 leading-relaxed">
              Yes, using the MedBook app to find doctors and book appointments online is completely free for patients. You only pay the consultation fee at the hospital.
            </p>
          </div>

          <div className="p-5 bg-white dark:bg-dark-card border border-slate-100 dark:border-dark-border rounded-xl">
            <h4 className="font-bold text-slate-800 dark:text-white text-base">How do I verify the doctor's credentials?</h4>
            <p className="text-sm text-slate-500 dark:text-slate-400 mt-2 leading-relaxed">
              All doctors on our platform go through a manual verification process checking their medical license, diploma, and hospital association before getting the green "Verified" badge.
            </p>
          </div>

          <div className="p-5 bg-white dark:bg-dark-card border border-slate-100 dark:border-dark-border rounded-xl">
            <h4 className="font-bold text-slate-800 dark:text-white text-base">Can I cancel an appointment?</h4>
            <p className="text-sm text-slate-500 dark:text-slate-400 mt-2 leading-relaxed">
              Yes. You can cancel your upcoming appointments free of charge through your personal "Appointments" dashboard. This instantly releases the time slot for other patients.
            </p>
          </div>
        </div>
      </section>

    </div>
  );
}
