'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useSelector } from 'react-redux';
import { useTranslation } from 'react-i18next';
import { useGetAppointmentsQuery, useCancelAppointmentMutation } from '../../store/api/appointmentsApi';
import { selectCurrentUser } from '../../store/slices/authSlice';
import { Card } from '../../shared/ui/Card';
import { Button } from '../../shared/ui/Button';
import { Skeleton } from '../../shared/ui/Skeleton';
import { Calendar, Clock, AlertTriangle, User, MapPin, Building, Activity, XCircle } from 'lucide-react';
import Link from 'next/link';
import '../../i18n/config';

export default function AppointmentsPage() {
  const { t } = useTranslation();
  const router = useRouter();
  const user = useSelector(selectCurrentUser);

  const { data: response, isLoading, refetch } = useGetAppointmentsQuery(undefined, {
    skip: !user,
  });
  const [cancelTrigger, { isLoading: isCancelling }] = useCancelAppointmentMutation();

  const [cancelError, setCancelError] = useState<string | null>(null);

  useEffect(() => {
    // Redirect if unauthenticated
    if (!user) {
      router.push('/login?redirect=/appointments');
    }
  }, [user, router]);

  if (!user) return null;

  const appointments = response?.data || [];

  const handleCancelAppointment = async (id: string) => {
    if (!window.confirm('Are you sure you want to cancel this appointment? This action cannot be undone.')) {
      return;
    }
    setCancelError(null);

    try {
      await cancelTrigger(id).unwrap();
      refetch(); // Reload list
    } catch (err: any) {
      setCancelError(err.data?.message || 'Failed to cancel appointment. Please try again.');
    }
  };

  const formatDate = (isoString: string) => {
    const date = new Date(isoString);
    return date.toLocaleDateString([], { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric' });
  };

  const formatTime = (isoString: string) => {
    const date = new Date(isoString);
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      
      {/* Page Title */}
      <div className="mb-10 text-left">
        <h1 className="text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
          {t('common.appointments')}
        </h1>
        <p className="text-sm text-slate-500 dark:text-slate-400 mt-2">
          View and manage your upcoming or historical medical consultations.
        </p>
      </div>

      {cancelError && (
        <div className="mb-6 p-4 bg-red-50 dark:bg-red-950/20 border border-red-100 dark:border-red-950/40 rounded-xl flex gap-3 text-red-600 dark:text-red-400 text-sm">
          <AlertTriangle className="w-5 h-5 shrink-0" />
          <span>{cancelError}</span>
        </div>
      )}

      {isLoading ? (
        <div className="space-y-4">
          <Skeleton className="h-28" />
          <Skeleton className="h-28" />
        </div>
      ) : appointments.length === 0 ? (
        <Card className="text-center py-16 px-4 max-w-md mx-auto space-y-4">
          <div className="w-12 h-12 rounded-full bg-medical-50 dark:bg-medical-950/20 text-medical-500 flex items-center justify-center mx-auto">
            <Calendar className="w-6 h-6" />
          </div>
          <h3 className="font-bold text-slate-800 dark:text-white">No Appointments Found</h3>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            You don't have any booked medical appointments yet.
          </p>
          <Link href="/doctors">
            <Button size="sm">Book your first consult</Button>
          </Link>
        </Card>
      ) : (
        <div className="space-y-4 max-w-4xl mx-auto">
          {appointments.map((appointment) => {
            const isCancelled = appointment.status === 'CANCELLED';
            return (
              <Card key={appointment.id} className="p-6 relative overflow-hidden">
                
                {/* Visual Status Indicator Banner */}
                <div className={`absolute left-0 top-0 bottom-0 w-1.5 ${
                  isCancelled ? 'bg-red-450 dark:bg-red-600' : 'bg-medical-500'
                }`} />

                <div className="flex flex-col sm:flex-row gap-6 justify-between items-start sm:items-center pl-2">
                  <div className="flex flex-col sm:flex-row gap-4 items-start">
                    
                    {/* Time block */}
                    <div className="bg-slate-50 dark:bg-slate-900/60 p-3 rounded-xl flex flex-col items-center justify-center border border-slate-100 dark:border-dark-border text-center shrink-0 w-24">
                      <Calendar className="w-5 h-5 text-medical-500 mb-1" />
                      <span className="text-[10px] font-bold text-slate-450 dark:text-slate-500 uppercase tracking-wider">
                        {new Date(appointment.slotDatetime).toLocaleDateString([], { month: 'short', day: 'numeric' })}
                      </span>
                      <span className="text-xs font-semibold text-slate-700 dark:text-slate-200 mt-1">
                        {formatTime(appointment.slotDatetime)}
                      </span>
                    </div>

                    <div className="space-y-1.5">
                      {/* Status pill */}
                      <span className={`inline-flex px-2 py-0.5 rounded-full text-[9px] font-bold ${
                        isCancelled
                          ? 'bg-red-50 dark:bg-red-950/20 text-red-600 dark:text-red-400'
                          : 'bg-emerald-50 dark:bg-emerald-950/20 text-emerald-600 dark:text-emerald-400'
                      }`}>
                        {appointment.status}
                      </span>

                      <h3 className="text-base font-bold text-slate-800 dark:text-white leading-tight">
                        {user.role === 'PATIENT'
                          ? `Consultation with ${appointment.doctor?.user?.name}`
                          : `Consultation with Patient ${appointment.patient?.name}`
                        }
                      </h3>

                      <div className="flex flex-col gap-1 text-xs text-slate-400">
                        <div className="flex items-center gap-1.5">
                          <Building className="w-3.5 h-3.5 text-slate-400" />
                          <span>{appointment.hospital?.name}</span>
                        </div>
                        {appointment.notes && (
                          <div className="flex items-center gap-1.5 mt-1 bg-slate-50 dark:bg-slate-900/30 p-2 rounded-lg italic border border-dashed border-slate-100 dark:border-dark-border">
                            <span>" {appointment.notes} "</span>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex items-center gap-4 w-full sm:w-auto justify-end border-t sm:border-t-0 pt-4 sm:pt-0 border-slate-100 dark:border-dark-border">
                    <span className="text-sm font-bold text-slate-700 dark:text-slate-200 uppercase">
                      {appointment.paymentStatus}
                    </span>
                    {!isCancelled && (
                      <Button
                        variant="danger"
                        size="sm"
                        onClick={() => handleCancelAppointment(appointment.id)}
                        isLoading={isCancelling}
                        className="flex items-center gap-1.5"
                      >
                        <XCircle className="w-4 h-4" />
                        Cancel
                      </Button>
                    )}
                  </div>

                </div>

              </Card>
            );
          })}
        </div>
      )}

    </div>
  );
}
