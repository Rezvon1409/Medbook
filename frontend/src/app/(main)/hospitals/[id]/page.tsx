'use client';

import React from 'react';
import { useParams } from 'next/navigation';
import { useTranslation } from 'react-i18next';
import { useGetHospitalByIdQuery } from '../../../../store/api/hospitalsApi';
import { Card } from '../../../../shared/ui/Card';
import { Button } from '../../../../shared/ui/Button';
import { Skeleton } from '../../../../shared/ui/Skeleton';
import { MapPin, Phone, Star, ShieldCheck, ChevronLeft, Building, Stethoscope } from 'lucide-react';
import Link from 'next/link';
import '../../../../i18n/config';

export default function HospitalDetailPage() {
  const { t } = useTranslation();
  const { id } = useParams() as { id: string };

  const { data: response, isLoading } = useGetHospitalByIdQuery(id);
  const hospital = response?.data;

  if (isLoading) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-12 space-y-6">
        <Skeleton className="h-64" />
        <Skeleton className="h-44" />
      </div>
    );
  }

  if (!hospital) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-16 text-center">
        <p className="text-slate-500 font-bold">Hospital not found</p>
        <Link href="/hospitals">
          <Button variant="outline" className="mt-4">Back to search</Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      
      {/* Back button */}
      <Link href="/hospitals" className="inline-flex items-center gap-1.5 text-slate-500 hover:text-medical-500 font-semibold mb-6 transition-colors">
        <ChevronLeft className="w-5 h-5" />
        Back to list
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left Column: Hospital Info Details */}
        <div className="lg:col-span-2 space-y-6">
          <Card className="p-0 overflow-hidden">
            <img
              src={hospital.photoUrl || 'https://images.unsplash.com/photo-1587351021759-3e566b6af7cc?q=80&w=600'}
              alt={hospital.name}
              className="w-full h-72 object-cover"
            />
            <div className="p-6 space-y-4">
              <h1 className="text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
                {hospital.name}
              </h1>

              <div className="flex flex-wrap gap-4 text-sm text-slate-500 dark:text-slate-400">
                <div className="flex items-center gap-1">
                  <MapPin className="w-4.5 h-4.5 text-slate-400" />
                  <span>{hospital.address}, {hospital.city}</span>
                </div>
                <div className="flex items-center gap-1">
                  <Phone className="w-4.5 h-4.5 text-slate-400" />
                  <span>{hospital.phone}</span>
                </div>
                <div className="flex items-center gap-1">
                  <Star className="w-4 h-4 text-amber-500 fill-amber-500" />
                  <span className="font-bold text-slate-700 dark:text-slate-200">{hospital.rating}</span>
                </div>
              </div>
            </div>
          </Card>

          {/* Departments & Services */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <Card className="p-6">
              <h3 className="font-bold text-slate-800 dark:text-white text-base mb-4 flex items-center gap-2">
                <Building className="w-5 h-5 text-medical-500" />
                {t('directory.departments')}
              </h3>
              <div className="flex flex-wrap gap-2">
                {hospital.departments?.map((dept, idx) => (
                  <span
                    key={idx}
                    className="px-3 py-1.5 bg-slate-50 dark:bg-slate-900/60 border border-slate-100 dark:border-dark-border text-slate-600 dark:text-slate-300 text-xs font-semibold rounded-lg"
                  >
                    {dept}
                  </span>
                ))}
              </div>
            </Card>

            <Card className="p-6">
              <h3 className="font-bold text-slate-800 dark:text-white text-base mb-4 flex items-center gap-2">
                <Stethoscope className="w-5 h-5 text-medical-500" />
                {t('directory.services')}
              </h3>
              <div className="flex flex-wrap gap-2">
                {hospital.services?.map((serv, idx) => (
                  <span
                    key={idx}
                    className="px-3 py-1.5 bg-medical-50 dark:bg-medical-950/20 border border-medical-100/50 dark:border-medical-950 text-medical-700 dark:text-medical-400 text-xs font-semibold rounded-lg"
                  >
                    {serv}
                  </span>
                ))}
              </div>
            </Card>
          </div>
        </div>

        {/* Right Column: Affiliated Doctors List */}
        <div className="lg:col-span-1 space-y-6">
          <Card className="p-6">
            <h3 className="font-bold text-slate-800 dark:text-white text-base mb-6">
              Affiliated Doctors
            </h3>

            {hospital.doctors?.length === 0 ? (
              <p className="text-sm text-slate-400 italic">No doctors currently registered at this hospital.</p>
            ) : (
              <div className="space-y-4">
                {hospital.doctors?.map((doc: any) => (
                  <div
                    key={doc.id}
                    className="flex gap-3 items-center justify-between p-3 rounded-xl border border-slate-100 dark:border-dark-border hover:bg-slate-50 dark:hover:bg-dark-card transition-colors duration-200"
                  >
                    <div className="flex gap-2.5 items-center">
                      <img
                        src={doc.photoUrl || 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?q=80&w=200'}
                        alt={doc.user?.name}
                        className="w-10 h-10 rounded-full object-cover border border-slate-100 dark:border-dark-border"
                      />
                      <div>
                        <h4 className="text-xs font-bold text-slate-850 dark:text-white leading-tight">
                          {doc.user?.name}
                        </h4>
                        <p className="text-[10px] text-slate-500 mt-0.5">{doc.specialisation}</p>
                      </div>
                    </div>
                    <Link href={`/doctors/${doc.id}`}>
                      <Button size="sm" variant="ghost" className="text-xs py-1 px-2.5">
                        Book
                      </Button>
                    </Link>
                  </div>
                ))}
              </div>
            )}
          </Card>
        </div>

      </div>

    </div>
  );
}
