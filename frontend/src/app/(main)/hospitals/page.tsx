'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useTranslation } from 'react-i18next';
import { useGetHospitalsQuery } from '../../../store/api/hospitalsApi';
import { Card } from '../../../shared/ui/Card';
import { Button } from '../../../shared/ui/Button';
import { Skeleton } from '../../../shared/ui/Skeleton';
import { MapPin, Search, Building, Filter, ChevronRight, Phone, HelpCircle } from 'lucide-react';
import '../../../i18n/config';

export default function HospitalsPage() {
  const { t } = useTranslation();
  
  // Search & Filter state
  const [search, setSearch] = useState('');
  const [city, setCity] = useState('');

  // Fetch hospitals dynamically
  const { data: response, isLoading } = useGetHospitalsQuery({
    search: search || undefined,
    city: city || undefined,
  });

  const hospitals = response?.data || [];

  const handleClearFilters = () => {
    setSearch('');
    setCity('');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      
      {/* Page Header */}
      <div className="mb-10 text-left">
        <h1 className="text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
          {t('directory.hospitalsTitle')}
        </h1>
        <p className="text-sm text-slate-500 dark:text-slate-400 mt-2">
          {t('directory.hospitalsSubtitle')}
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

        {/* Hospital List */}
        <div className="lg:col-span-3">
          {isLoading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <Skeleton className="h-64" />
              <Skeleton className="h-64" />
            </div>
          ) : hospitals.length === 0 ? (
            <div className="text-center py-16 bg-slate-50 dark:bg-dark-card/10 rounded-2xl border border-dashed border-slate-200 dark:border-dark-border">
              <p className="text-slate-500 dark:text-slate-400 font-medium">
                {t('directory.noHospitals')}
              </p>
              <Button onClick={handleClearFilters} variant="outline" className="mt-4">
                Clear all filters
              </Button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {hospitals.map((hosp) => (
                <Card key={hosp.id} hoverable className="flex flex-col justify-between h-full bg-white dark:bg-dark-card shadow-sm border border-slate-100 dark:border-dark-border">
                  <div>
                    <img
                      src={hosp.photoUrl || 'https://images.unsplash.com/photo-1587351021759-3e566b6af7cc?q=80&w=600'}
                      alt={hosp.name}
                      className="w-full h-44 object-cover rounded-xl border border-slate-100 dark:border-dark-border"
                    />
                    <div className="mt-5 space-y-2">
                      <h3 className="font-bold text-slate-800 dark:text-white text-lg leading-snug">
                        {hosp.name}
                      </h3>
                      <div className="flex items-center gap-1 text-slate-500 dark:text-slate-400 text-xs">
                        <MapPin className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                        <span className="truncate">{hosp.address}, {hosp.city}</span>
                      </div>
                      <div className="flex items-center gap-1.5 text-slate-500 dark:text-slate-400 text-xs">
                        <Phone className="w-3.5 h-3.5 text-slate-400" />
                        <span>{hosp.phone}</span>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-4 mt-6">
                    <div className="h-[1px] bg-slate-100 dark:bg-dark-border" />
                    <div className="flex justify-between items-center text-xs">
                      <span className="font-medium text-slate-600 dark:text-slate-300">
                        Rating: {hosp.rating}
                      </span>
                      <Link href={`/hospitals/${hosp.id}`}>
                        <Button size="sm" className="flex items-center gap-1">
                          {t('common.viewProfile')}
                          <ChevronRight className="w-4 h-4" />
                        </Button>
                      </Link>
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
