'use client';

import React, { useState } from 'react';
import { useRouter, useParams } from 'next/navigation';
import { useTranslation } from 'react-i18next';
import { useSelector } from 'react-redux';
import { useGetDoctorByIdQuery, useGetDoctorSlotsQuery } from '../../../../store/api/doctorsApi';
import { useBookAppointmentMutation } from '../../../../store/api/appointmentsApi';
import { selectCurrentUser } from '../../../../store/slices/authSlice';
import { Card } from '../../../../shared/ui/Card';
import { Button } from '../../../../shared/ui/Button';
import { Skeleton } from '../../../../shared/ui/Skeleton';
import { Star, MapPin, Calendar, Clock, ChevronLeft, ShieldCheck, CheckCircle } from 'lucide-react';
import Link from 'next/link';
import '../../../../i18n/config';

export default function DoctorDetailPage() {
  const { t } = useTranslation();
  const router = useRouter();
  const { id } = useParams() as { id: string };
  const user = useSelector(selectCurrentUser);

  const { data: doctorResponse, isLoading: isDoctorLoading } = useGetDoctorByIdQuery(id);
  const { data: slotsResponse, isLoading: isSlotsLoading } = useGetDoctorSlotsQuery(id);
  const [bookTrigger, { isLoading: isBooking }] = useBookAppointmentMutation();

  const [selectedSlot, setSelectedSlot] = useState<any | null>(null);
  const [notes, setNotes] = useState('');
  const [bookingSuccess, setBookingSuccess] = useState(false);
  const [bookingError, setBookingError] = useState<string | null>(null);

  const doctor = doctorResponse?.data;
  const slots = slotsResponse?.data || [];

  const handleBookAppointment = async () => {
    if (!user) {
      // Redirect to login if unauthenticated
      router.push(`/login?redirect=/doctors/${id}`);
      return;
    }

    if (!selectedSlot) return;
    setBookingError(null);

    try {
      await bookTrigger({
        doctorId: id,
        slotDatetime: selectedSlot.startTime,
        notes: notes || undefined,
      }).unwrap();
      setBookingSuccess(true);
    } catch (err: any) {
      setBookingError(err.data?.message || 'Failed to book appointment. Please try selecting another slot.');
    }
  };

  if (isDoctorLoading) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-12 space-y-6">
        <Skeleton className="h-44" />
        <Skeleton className="h-64" />
      </div>
    );
  }

  if (!doctor) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-16 text-center">
        <p className="text-slate-500 font-bold">Doctor not found</p>
        <Link href="/doctors">
          <Button variant="outline" className="mt-4">Back to search</Button>
        </Link>
      </div>
    );
  }

  // Format slots for easy presentation (group by date)
  const formatTime = (isoString: string) => {
    const date = new Date(isoString);
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  const formatDateLabel = (isoString: string) => {
    const date = new Date(isoString);
    return date.toLocaleDateString([], { weekday: 'short', month: 'short', day: 'numeric' });
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      
      {/* Back button */}
      <Link href="/doctors" className="inline-flex items-center gap-1.5 text-slate-500 hover:text-medical-500 font-semibold mb-6 transition-colors">
        <ChevronLeft className="w-5 h-5" />
        Back to list
      </Link>

      {bookingSuccess ? (
        <Card className="max-w-lg mx-auto text-center py-10 px-6 space-y-6">
          <div className="w-16 h-16 rounded-full bg-emerald-50 dark:bg-emerald-950/20 text-emerald-600 flex items-center justify-center mx-auto text-3xl">
            <CheckCircle className="w-12 h-12" />
          </div>
          <h2 className="text-2xl font-extrabold text-slate-900 dark:text-white">Booking Confirmed!</h2>
          <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
            Your appointment with <span className="font-bold text-slate-800 dark:text-slate-200">{doctor.user?.name}</span> has been scheduled successfully. You can manage this appointment in your profile.
          </p>
          <div className="flex gap-4 justify-center">
            <Link href="/appointments">
              <Button>View Appointments</Button>
            </Link>
            <Link href="/">
              <Button variant="outline">Go Home</Button>
            </Link>
          </div>
        </Card>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Left Column: Profile Card */}
          <div className="lg:col-span-2 space-y-6">
            <Card className="p-6">
              <div className="flex flex-col sm:flex-row gap-6 items-start">
                <img
                  src={doctor.photoUrl || 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?q=80&w=200'}
                  alt={doctor.user?.name}
                  className="w-24 h-24 rounded-2xl object-cover border border-slate-100 dark:border-dark-border"
                />
                <div className="flex-1">
                  <div className="flex items-center gap-1.5 bg-emerald-50 dark:bg-emerald-950/20 text-emerald-600 dark:text-emerald-400 px-2 py-0.5 rounded-md text-[10px] font-bold w-fit mb-2">
                    <ShieldCheck className="w-3.5 h-3.5" />
                    Verified Specialist
                  </div>
                  
                  <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white tracking-tight">
                    {doctor.user?.name}
                  </h1>
                  
                  <p className="text-base text-medical-600 dark:text-medical-400 font-semibold mt-1">
                    {doctor.specialisation}
                  </p>

                  <div className="flex items-center gap-4 mt-4 text-sm text-slate-500 dark:text-slate-400">
                    <div className="flex items-center gap-1">
                      <Star className="w-4 h-4 text-amber-500 fill-amber-500" />
                      <span className="font-bold text-slate-700 dark:text-slate-200">{doctor.rating}</span>
                    </div>
                    <span>•</span>
                    <span>{doctor.experienceYears} years experience</span>
                    <span>•</span>
                    <span>Fee: <span className="font-bold text-slate-700 dark:text-slate-200">{doctor.consultationFee} TJS</span></span>
                  </div>
                </div>
              </div>

              <div className="mt-8">
                <h3 className="font-bold text-slate-800 dark:text-white text-base">Biography</h3>
                <p className="text-sm text-slate-500 dark:text-slate-400 mt-2 leading-relaxed">
                  {doctor.bio}
                </p>
              </div>
            </Card>

            {/* Availability Calendar */}
            <Card className="p-6">
              <div className="flex items-center gap-2 font-bold text-slate-800 dark:text-white mb-6">
                <Calendar className="w-5 h-5 text-medical-500" />
                <span>Available Consultation Slots</span>
              </div>

              {isSlotsLoading ? (
                <div className="grid grid-cols-3 gap-3">
                  <Skeleton className="h-10" />
                  <Skeleton className="h-10" />
                  <Skeleton className="h-10" />
                </div>
              ) : slots.length === 0 ? (
                <p className="text-sm text-slate-400 dark:text-slate-500 italic">
                  No slots currently available for online booking. Please contact the hospital directly.
                </p>
              ) : (
                <div className="space-y-6">
                  {/* Group slots by day */}
                  {Array.from(new Set(slots.map(s => new Date(s.startTime).toDateString()))).map((dateStr) => {
                    const daySlots = slots.filter(s => new Date(s.startTime).toDateString() === dateStr);
                    return (
                      <div key={dateStr} className="space-y-3">
                        <h4 className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider">
                          {formatDateLabel(daySlots[0].startTime)}
                        </h4>
                        <div className="grid grid-cols-3 sm:grid-cols-4 gap-2.5">
                          {daySlots.map((slot) => {
                            const isSelected = selectedSlot?.id === slot.id;
                            return (
                              <button
                                key={slot.id}
                                disabled={slot.isBooked}
                                onClick={() => setSelectedSlot(slot)}
                                className={`py-2 px-3 border text-sm font-semibold rounded-xl text-center transition-all cursor-pointer ${
                                  slot.isBooked
                                    ? 'bg-slate-50 dark:bg-dark-card/20 text-slate-300 dark:text-slate-700 border-slate-100 dark:border-dark-border cursor-not-allowed'
                                    : isSelected
                                    ? 'border-medical-500 bg-medical-50 text-medical-600 dark:bg-medical-950/20 dark:text-medical-400'
                                    : 'border-slate-100 dark:border-dark-border hover:border-slate-300 dark:hover:border-slate-600 text-slate-600 dark:text-slate-300'
                                }`}
                              >
                                {formatTime(slot.startTime)}
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </Card>
          </div>

          {/* Right Column: Checkout Sidebar */}
          <div className="lg:col-span-1">
            <div className="sticky top-24">
              <Card className="p-6 space-y-6">
                <h3 className="font-bold text-slate-800 dark:text-white text-base">Booking Summary</h3>

                {selectedSlot ? (
                  <div className="space-y-4">
                    <div className="bg-slate-50 dark:bg-slate-900/60 p-4 rounded-xl space-y-3 border border-slate-100 dark:border-dark-border">
                      <div className="flex gap-2.5 items-center">
                        <Calendar className="w-4 h-4 text-medical-500" />
                        <span className="text-xs font-semibold text-slate-700 dark:text-slate-200">
                          {formatDateLabel(selectedSlot.startTime)}
                        </span>
                      </div>
                      <div className="flex gap-2.5 items-center">
                        <Clock className="w-4 h-4 text-medical-500" />
                        <span className="text-xs font-semibold text-slate-700 dark:text-slate-200">
                          {formatTime(selectedSlot.startTime)} - {formatTime(selectedSlot.endTime)}
                        </span>
                      </div>
                    </div>

                    <div className="flex flex-col gap-1.5">
                      <label className="text-xs font-semibold text-slate-500 uppercase">Consultation Notes</label>
                      <textarea
                        rows={3}
                        value={notes}
                        onChange={(e) => setNotes(e.target.value)}
                        placeholder="Add notes (symptoms, history...)"
                        className="w-full px-3 py-2 bg-white dark:bg-dark-card border border-slate-200 dark:border-dark-border rounded-input text-sm text-slate-800 dark:text-slate-100 focus:outline-none"
                      />
                    </div>

                    <div className="border-t border-slate-100 dark:border-dark-border pt-4 flex justify-between text-sm">
                      <span className="text-slate-500">Total Consultation Fee:</span>
                      <span className="font-bold text-slate-800 dark:text-slate-200">{doctor.consultationFee} TJS</span>
                    </div>

                    {bookingError && (
                      <p className="text-xs text-red-500 font-semibold">{bookingError}</p>
                    )}

                    <Button
                      onClick={handleBookAppointment}
                      className="w-full"
                      isLoading={isBooking}
                    >
                      {user ? 'Confirm Consultation' : 'Login to Book'}
                    </Button>
                  </div>
                ) : (
                  <p className="text-sm text-slate-400 dark:text-slate-500 italic">
                    Please select a date and time slot from the calendar to proceed with booking.
                  </p>
                )}
              </Card>
            </div>
          </div>

        </div>
      )}

    </div>
  );
}
