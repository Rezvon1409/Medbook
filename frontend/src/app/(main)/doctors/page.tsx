'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useTranslation } from 'react-i18next';
import { useGetDoctorsQuery } from '../../../store/api/doctorsApi';
import { Card } from '../../../shared/ui/Card';
import { Button } from '../../../shared/ui/Button';
import { Input } from '../../../shared/ui/Input';
import { Skeleton } from '../../../shared/ui/Skeleton';
import { Star, MapPin, Search, Filter, ShieldCheck, ChevronRight } from 'lucide-react';
import '../../../i18n/config';

export default function DoctorsPage() {
  const { t } = useTranslation();
  
  // Search & Filter state
  const [search, setSearch] = useState('');
  const [specialisation, setSpecialisation] = useState('');
  const [city, setCity] = useState('');

  // Fetch doctors dynamically
  const { data: response, isLoading, isError } = useGetDoctorsQuery({
    search: search || undefined,
    specialisation: specialisation || undefined,
    city: city || undefined,
  });

  const doctors = response?.data || [];

  const handleClearFilters = () => {
    setSearch('');
    setSpecialisation('');
    setCity('');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      
      {/* Page Header */}
      <div className="mb-10 text-left">
        <h1 className="text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
          {t('directory.doctorsTitle')}
        </h1>
        <p className="text-sm text-slate-500 dark:text-slate-400 mt-2">
          {t('directory.doctorsSubtitle')}
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        
        {/* Filters Sidebar */}
        <div className="lg:col-span-1 space-y-6 bg-slate-50 dark:bg-dark-card/40 p-6 rounded-2xl border border-slate-100 dark:border-dark-border h-fit">
          <div className="flex items-center gap-2 font-bold text-slate-800 dark:text-white">
            <Filter className="w-5 h-5 text-medical-500" />
            <span>Filters</span>
          </div>

          <div className="space-y-4">
            {/* Search Input */}
            <div className="relative">
              <Search className="absolute left-3 top-3 w-4 h-4 text-slate-400" />
              <input
                type="text"
                placeholder={t('common.search')}
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full pl-9 pr-4 py-2 bg-white dark:bg-dark-card border border-slate-200 dark:border-dark-border rounded-input text-sm text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-medical-500"
              />
            </div>

            {/* Specialization Filter */}
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Specialty</label>
              <select
                value={specialisation}
                onChange={(e) => setSpecialisation(e.target.value)}
                className="w-full px-3 py-2 bg-white dark:bg-dark-card border border-slate-200 dark:border-dark-border rounded-input text-sm text-slate-800 dark:text-slate-300 focus:outline-none"
              >
                <option value="">All Specialties</option>
                <option value="Cardiologist">Cardiology</option>
                <option value="Pediatrician">Pediatrics</option>
                <option value="Dermatologist">Dermatology</option>
              </select>
            </div>

            {/* City Filter */}
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider">City</label>
              <select
                value={city}
                onChange={(e) => setCity(e.target.value)}
                className="w-full px-3 py-2 bg-white dark:bg-dark-card border border-slate-200 dark:border-dark-border rounded-input text-sm text-slate-800 dark:text-slate-300 focus:outline-none"
              >
                <option value="">All Cities</option>
                <option value="Dushanbe">Dushanbe</option>
                <option value="Khujand">Khujand</option>
              </select>
            </div>

            {/* Reset Button */}
            <Button variant="outline" size="sm" onClick={handleClearFilters} className="w-full">
              Reset Filters
            </Button>

          </div>
        </div>

        {/* Doctor List */}
        <div className="lg:col-span-3">
          {isLoading ? (
            <div className="space-y-4">
              <Skeleton className="h-36" />
              <Skeleton className="h-36" />
              <Skeleton className="h-36" />
            </div>
          ) : doctors.length === 0 ? (
            <div className="text-center py-16 bg-slate-50 dark:bg-dark-card/10 rounded-2xl border border-dashed border-slate-200 dark:border-dark-border">
              <p className="text-slate-500 dark:text-slate-400 font-medium">
                {t('directory.noDoctors')}
              </p>
              <Button onClick={handleClearFilters} variant="outline" className="mt-4">
                Clear all filters
              </Button>
            </div>
          ) : (
            <div className="space-y-4">
              {doctors?.map((doc) => (
                <Card key={doc.id} hoverable className="p-6">
                  <div className="flex flex-col sm:flex-row gap-6 justify-between items-start sm:items-center">
                    
                    <div className="flex gap-4 items-start">
                      <img
                        src={doc.photoUrl || 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?q=80&w=200'}
                        alt={doc.user?.name}
                        className="w-20 h-20 rounded-2xl object-cover border border-slate-100 dark:border-dark-border"
                      />
                      <div>
                        <div className="flex items-center gap-1.5 bg-emerald-50 dark:bg-emerald-950/20 text-emerald-600 dark:text-emerald-400 px-2 py-0.5 rounded-md text-[10px] font-bold w-fit mb-2">
                          <ShieldCheck className="w-3.5 h-3.5" />
                          {t('common.verified')}
                        </div>
                        
                        <h3 className="text-lg font-bold text-slate-800 dark:text-white leading-tight">
                          {doc.user?.name}
                        </h3>
                        
                        <p className="text-sm text-slate-500 dark:text-slate-400 font-medium mt-1">
                          {doc.specialisation}
                        </p>
                        
                        <div className="flex items-center gap-1 mt-2 text-xs text-slate-400">
                          <MapPin className="w-3.5 h-3.5 shrink-0" />
                          <span>Dushanbe, Istiqlol Hospital</span>
                        </div>
                      </div>
                    </div>

                    <div className="flex flex-col sm:items-end justify-between gap-4 h-full border-t sm:border-t-0 pt-4 sm:pt-0 border-slate-100 dark:border-dark-border w-full sm:w-auto">
                      <div className="flex flex-row sm:flex-col items-center sm:items-end justify-between sm:justify-start gap-1">
                        <div className="flex items-center gap-1 bg-amber-50 dark:bg-amber-950/20 text-amber-500 px-2 py-0.5 rounded-md text-xs font-bold w-fit">
                          <Star className="w-3.5 h-3.5 fill-current" />
                          {doc.rating}
                        </div>
                        <span className="text-xs text-slate-400 mt-1">
                          {doc.experienceYears} years experience
                        </span>
                      </div>

                      <div className="flex items-center justify-between sm:justify-end gap-6 w-full sm:w-auto">
                        <div className="text-slate-500 text-sm">
                          Fee: <span className="font-bold text-slate-800 dark:text-slate-200">{doc.consultationFee} TJS</span>
                        </div>
                        <Link href={`/doctors/${doc.id}`}>
                          <Button size="sm" className="flex items-center gap-1">
                            {t('common.bookNow')}
                            <ChevronRight className="w-4 h-4" />
                          </Button>
                        </Link>
                      </div>
                    </div>

                  </div>
                </Card>
              ))}
            </div>
          )}
        </div>

      </div>

    </div>
  );
}
