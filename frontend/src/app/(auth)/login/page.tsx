'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useTranslation } from 'react-i18next';
import { useDispatch } from 'react-redux';
import { loginSchema, LoginInput } from 'shared';
import { useLoginMutation } from '../../../store/api/authApi';
import { setCredentials } from '../../../store/slices/authSlice';
import { Button } from '../../../shared/ui/Button';
import { Input } from '../../../shared/ui/Input';
import { Card } from '../../../shared/ui/Card';
import { ShieldCheck, Mail, Lock, AlertCircle } from 'lucide-react';
import '../../../i18n/config';

export default function LoginPage() {
  const { t } = useTranslation();
  const router = useRouter();
  const dispatch = useDispatch();
  const [loginTrigger, { isLoading }] = useLoginMutation();
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginInput>({
    resolver: zodResolver(loginSchema),
  });

  const onSubmit = async (data: LoginInput) => {
    setErrorMsg(null);
    try {
      const response = await loginTrigger(data).unwrap();
      dispatch(
        setCredentials({
          user: response.data.user,
          accessToken: response.data.accessToken,
        })
      );
      router.push('/');
    } catch (err: any) {
      setErrorMsg(err.data?.message || 'Invalid email or password. Please try again.');
    }
  };

  return (
    <div className="min-h-[80vh] w-full flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-slate-50 to-blue-50/20 dark:from-dark-bg dark:to-dark-bg transition-colors duration-300">
      <Card className="w-full max-w-md p-8 shadow-xl shadow-slate-100/30 border-slate-100">
        
        {/* Header */}
        <div className="flex flex-col items-center text-center gap-3 mb-8">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-medical-500 to-accent-cyan flex items-center justify-center text-white font-bold text-xl shadow-md">
            M
          </div>
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
            {t('auth.loginTitle')}
          </h2>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            {t('auth.loginSubtitle')}
          </p>
        </div>

        {/* Global Error message */}
        {errorMsg && (
          <div className="mb-6 p-4 bg-red-50 dark:bg-red-950/20 border border-red-100 dark:border-red-950/40 rounded-xl flex gap-3 text-red-600 dark:text-red-400 text-sm">
            <AlertCircle className="w-5 h-5 shrink-0" />
            <span>{errorMsg}</span>
          </div>
        )}

        {/* Login Form */}
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
          <Input
            {...register('email')}
            type="email"
            label={t('auth.email')}
            placeholder="example@medbook.tj"
            error={errors.email?.message}
          />

          <Input
            {...register('password')}
            type="password"
            label={t('auth.password')}
            placeholder="••••••••"
            error={errors.password?.message}
          />

          <Button type="submit" className="w-full" size="lg" isLoading={isLoading}>
            {t('common.login')}
          </Button>
        </form>

        {/* Footer */}
        <div className="mt-8 pt-6 border-t border-slate-100 dark:border-dark-border text-center text-sm text-slate-500 dark:text-slate-400">
          <span>{t('auth.noAccount')}</span>{' '}
          <Link href="/register" className="font-semibold text-medical-600 dark:text-medical-400 hover:underline">
            {t('auth.register')}
          </Link>
        </div>

      </Card>
    </div>
  );
}
