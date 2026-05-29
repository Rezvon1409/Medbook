import { z } from 'zod';

export const loginSchema = z.object({
  email: z.string().min(1, 'Email is required').email('Invalid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters long'),
});

export const registerSchema = z.object({
  email: z.string().min(1, 'Email is required').email('Invalid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters long'),
  name: z.string().min(2, 'Name must be at least 2 characters long'),
  phone: z.string().optional().or(z.literal('')),
  role: z.enum(['PATIENT', 'DOCTOR', 'HOSPITAL_ADMIN', 'SUPER_ADMIN']).default('PATIENT'),
  secretKey: z.string().optional().or(z.literal('')),
});

export const updateProfileSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters long').optional(),
  phone: z.string().optional().or(z.literal('')),
  language: z.enum(['TJ', 'RU', 'EN']).optional(),
  darkMode: z.boolean().optional(),
});

export const bookAppointmentSchema = z.object({
  doctorId: z.string().uuid('Invalid doctor ID'),
  slotDatetime: z.string().refine((val) => !isNaN(Date.parse(val)), {
    message: 'Invalid slot datetime',
  }),
  notes: z.string().max(500, 'Notes cannot exceed 500 characters').optional(),
});

export type LoginInput = z.infer<typeof loginSchema>;
export type RegisterInput = z.infer<typeof registerSchema>;
export type UpdateProfileInput = z.infer<typeof updateProfileSchema>;
export type BookAppointmentInput = z.infer<typeof bookAppointmentSchema>;
