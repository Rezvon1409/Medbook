'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useTranslation } from 'react-i18next';
import { useDispatch } from 'react-redux';
import { registerSchema, RegisterInput, Role } from 'shared';
import { useRegisterMutation } from '../../../store/api/authApi';
import { setCredentials } from '../../../store/slices/authSlice';
import { Button } from '../../../shared/ui/Button';
import { Input } from '../../../shared/ui/Input';
import { Card } from '../../../shared/ui/Card';
import { ShieldCheck, AlertCircle } from 'lucide-react';
import '../../../i18n/config';

export default function RegisterPage() {
  const { t } = useTranslation();
  const router = useRouter();
  const dispatch = useDispatch();
  const [registerTrigger, { isLoading }] = useRegisterMutation();
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors },
  } = useForm<RegisterInput>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      role: 'PATIENT' as Role,
    },
  });

  const selectedRole = watch('role');

  const onSubmit = async (data: RegisterInput) => {
    setErrorMsg(null);
    try {
      const response = await registerTrigger(data).unwrap();
      dispatch(
        setCredentials({
          user: response.data.user,
          accessToken: response.data.accessToken,
        })
      );
      router.push('/');
    } catch (err: any) {
      setErrorMsg(err.data?.message || 'Registration failed. Email or phone number might already be in use.');
    }
  };

  return (
    <div className="min-h-[90vh] w-full flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-slate-50 to-blue-50/20 dark:from-dark-bg dark:to-dark-bg transition-colors duration-300">
      <Card className="w-full max-w-md p-8 shadow-xl border-slate-100">
        
        {/* Header */}
        <div className="flex flex-col items-center text-center gap-3 mb-8">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-medical-500 to-accent-cyan flex items-center justify-center text-white font-bold text-xl shadow-md">
            M
          </div>
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
            {t('auth.registerTitle')}
          </h2>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            {t('auth.registerSubtitle')}
          </p>
        </div>

        {/* Global Error */}
        {errorMsg && (
          <div className="mb-6 p-4 bg-red-50 dark:bg-red-950/20 border border-red-100 dark:border-red-950/40 rounded-xl flex gap-3 text-red-600 dark:text-red-400 text-sm">
            <AlertCircle className="w-5 h-5 shrink-0" />
            <span>{errorMsg}</span>
          </div>
        )}

        {/* Register Form */}
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <Input
            {...register('name')}
            type="text"
            label={t('auth.fullName')}
            placeholder="Dilnoza Salimova"
            error={errors.name?.message}
          />

          <Input
            {...register('email')}
            type="email"
            label={t('auth.email')}
            placeholder="dilnoza@medbook.tj"
            error={errors.email?.message}
          />

          <Input
            {...register('phone')}
            type="text"
            label={t('auth.phone')}
            placeholder="+992 901 23 4567"
            error={errors.phone?.message}
          />

          <Input
            {...register('password')}
            type="password"
            label={t('auth.password')}
            placeholder="••••••••"
            error={errors.password?.message}
          />

          {/* Role selector buttons */}
          <div className="flex flex-col gap-2">
            <span className="text-sm font-medium text-slate-700 dark:text-slate-300">
              {t('auth.role')}
            </span>
            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => setValue('role', 'PATIENT')}
                className={`py-3 px-4 border rounded-xl font-semibold text-sm transition-all cursor-pointer ${
                  selectedRole === 'PATIENT'
                    ? 'border-medical-500 bg-medical-50 text-medical-600 dark:bg-medical-950/20 dark:text-medical-400 dark:border-medical-500'
                    : 'border-slate-200 dark:border-dark-border text-slate-600 dark:text-slate-400'
                }`}
              >
                {t('auth.patient')}
              </button>
              <button
                type="button"
                onClick={() => setValue('role', 'DOCTOR')}
                className={`py-3 px-4 border rounded-xl font-semibold text-sm transition-all cursor-pointer ${
                  selectedRole === 'DOCTOR'
                    ? 'border-medical-500 bg-medical-50 text-medical-600 dark:bg-medical-950/20 dark:text-medical-400 dark:border-medical-500'
                    : 'border-slate-200 dark:border-dark-border text-slate-600 dark:text-slate-400'
                }`}
              >
                {t('auth.doctor')}
              </button>
            </div>
            {errors.role && (
              <p className="text-xs text-red-500 font-medium">{errors.role.message}</p>
            )}
          </div>

          <Button type="submit" className="w-full mt-2" size="lg" isLoading={isLoading}>
            {t('common.register')}
          </Button>
        </form>

        {/* Footer */}
        <div className="mt-8 pt-6 border-t border-slate-100 dark:border-dark-border text-center text-sm text-slate-500 dark:text-slate-400">
          <span>{t('auth.hasAccount')}</span>{' '}
          <Link href="/login" className="font-semibold text-medical-600 dark:text-medical-400 hover:underline">
            {t('common.login')}
          </Link>
        </div>

      </Card>
    </div>
  );
}
