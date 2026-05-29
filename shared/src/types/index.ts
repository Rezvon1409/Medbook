export type Role = 'PATIENT' | 'DOCTOR' | 'HOSPITAL_ADMIN' | 'SUPER_ADMIN';

export type Language = 'TJ' | 'RU' | 'EN';

export type AppointmentStatus = 'PENDING' | 'CONFIRMED' | 'CANCELLED' | 'COMPLETED';

export type PaymentStatus = 'UNPAID' | 'PAID' | 'REFUNDED';

export interface User {
  id: string;
  email: string;
  name: string;
  phone?: string | null;
  role: Role;
  avatarUrl?: string | null;
  language: Language;
  darkMode: boolean;
  createdAt: Date | string;
  updatedAt: Date | string;
}

export interface Doctor {
  id: string;
  userId: string;
  specialisation: string;
  rating: number;
  experienceYears: number;
  consultationFee: number;
  hospitalId?: string | null;
  photoUrl?: string | null;
  bio?: string | null;
  isVerified: boolean;
  createdAt: Date | string;
  user?: User;
  hospital?: Hospital;
}

export interface Hospital {
  id: string;
  name: string;
  address: string;
  city: string;
  lat?: number | null;
  lng?: number | null;
  rating: number;
  departments: string[];
  workingHours?: any;
  services: string[];
  photoUrl?: string | null;
  phone?: string | null;
  createdAt: Date | string;
}

export interface DoctorSlot {
  id: string;
  doctorId: string;
  startTime: Date | string;
  endTime: Date | string;
  isBooked: boolean;
}

export interface Appointment {
  id: string;
  patientId: string;
  doctorId: string;
  hospitalId?: string | null;
  slotDatetime: Date | string;
  status: AppointmentStatus;
  notes?: string | null;
  paymentStatus: PaymentStatus;
  createdAt: Date | string;
  patient?: User;
  doctor?: Doctor;
  hospital?: Hospital;
}

export interface AuthResponse {
  accessToken: string;
  user: User;
}
