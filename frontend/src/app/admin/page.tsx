'use client';

import React, { useState, useEffect } from 'react';
import { useSelector } from 'react-redux';
import { useRouter } from 'next/navigation';
import { selectCurrentUser } from '../../store/slices/authSlice';
import { useTranslation } from 'react-i18next';
import { Button } from '../../shared/ui/Button';
import { 
  ShieldAlert, 
  Users, 
  Activity, 
  Building2, 
  Star, 
  CheckCircle, 
  XCircle, 
  FileCheck, 
  TrendingUp, 
  Lock, 
  LogOut,
  RefreshCw,
  Bell
} from 'lucide-react';
import '../../i18n/config';

interface MockDoctorApplication {
  id: string;
  name: string;
  specialty: string;
  experience: number;
  phone: string;
  email: string;
  status: 'PENDING' | 'VERIFIED' | 'REJECTED';
}

export default function AdminDashboardPage() {
  const { t } = useTranslation();
  const router = useRouter();
  const user = useSelector(selectCurrentUser);
  
  const [activeTab, setActiveTab] = useState<'analytics' | 'verification' | 'hospitals' | 'logs'>('analytics');
  const [isLoading, setIsLoading] = useState(false);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  // Dynamic system events simulation logs
  const [systemLogs, setSystemLogs] = useState([
    { time: '14:38', event: 'Dr. Parvina Sodiqova updated schedule slots', type: 'info' },
    { time: '14:24', event: 'Patient Dilnoza Salimova booked appointment with Dr. Rustam Davlatov', type: 'success' },
    { time: '14:15', event: 'New Doctor application submitted by Dr. Firuz Karimov', type: 'warning' },
    { time: '13:58', event: 'System backup generated successfully', type: 'info' },
  ]);

  // Mock application queue
  const [applications, setApplications] = useState<MockDoctorApplication[]>([
    {
      id: 'app-1',
      name: 'Dr. Firuz Karimov',
      specialty: 'Neurologist',
      experience: 14,
      phone: '+992 93 888 7766',
      email: 'firuz.karimov@medbook.tj',
      status: 'PENDING'
    },
    {
      id: 'app-2',
      name: 'Dr. Manzura Negmatova',
      specialty: 'Gastroenterologist',
      experience: 9,
      phone: '+992 90 444 3322',
      email: 'manzura@medbook.tj',
      status: 'PENDING'
    },
    {
      id: 'app-3',
      name: 'Dr. Alisher Safarov',
      specialty: 'Surgeon',
      experience: 22,
      phone: '+992 91 777 5544',
      email: 'alisher.safarov@medbook.tj',
      status: 'VERIFIED'
    }
  ]);

  // Auth Guard
  useEffect(() => {
    if (!user) {
      router.push('/login');
    }
  }, [user, router]);

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50 dark:bg-dark-bg p-4">
        <div className="glass p-8 rounded-2xl border border-slate-100 dark:border-dark-border max-w-sm w-full text-center">
          <Lock className="w-12 h-12 text-slate-400 mx-auto mb-4 animate-pulse" />
          <h2 className="text-xl font-bold mb-2">Access Restrained</h2>
          <p className="text-sm text-slate-500 mb-6">Please log in to continue</p>
        </div>
      </div>
    );
  }

  // Double Check Role Authorization (Allow SUPER_ADMIN and DOCTOR for demonstration as requested)
  const isAuthorized = user.role === 'SUPER_ADMIN' || user.role === 'DOCTOR';

  if (!isAuthorized) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50 dark:bg-dark-bg p-4">
        <div className="glass p-8 rounded-2xl border border-slate-100 dark:border-dark-border max-w-md w-full text-center">
          <ShieldAlert className="w-16 h-16 text-rose-500 mx-auto mb-4 animate-bounce" />
          <h2 className="text-2xl font-extrabold text-slate-800 dark:text-slate-200 mb-2">Доступ ограничен</h2>
          <p className="text-sm text-slate-500 dark:text-slate-400 mb-6 leading-relaxed">
            Этот раздел предназначен исключительно для **Администраторов** или **Лицензированных врачей** MedBook.
            Ваша текущая роль: <span className="px-2 py-0.5 rounded bg-slate-100 dark:bg-dark-card text-xs font-bold uppercase">{user.role}</span>
          </p>
          <div className="flex gap-4 justify-center">
            <Button variant="outline" onClick={() => router.push('/')}>Go Home</Button>
            <Button variant="danger" onClick={() => router.push('/login')}>Switch Account</Button>
          </div>
        </div>
      </div>
    );
  }

  const handleVerify = (id: string, name: string) => {
    setIsLoading(true);
    setTimeout(() => {
      setApplications(prev => 
        prev.map(app => app.id === id ? { ...app, status: 'VERIFIED' } : app)
      );
      setSystemLogs(prev => [
        { time: new Date().toLocaleTimeString('ru-RU', { hour: '2-digit', minute: '2-digit' }), event: `Admin verified Doctor profile for ${name}`, type: 'success' },
        ...prev
      ]);
      setIsLoading(false);
      setSuccessMessage(`Doctor ${name} has been successfully verified!`);
      setTimeout(() => setSuccessMessage(null), 3000);
    }, 800);
  };

  const handleReject = (id: string, name: string) => {
    setIsLoading(true);
    setTimeout(() => {
      setApplications(prev => 
        prev.map(app => app.id === id ? { ...app, status: 'REJECTED' } : app)
      );
      setSystemLogs(prev => [
        { time: new Date().toLocaleTimeString('ru-RU', { hour: '2-digit', minute: '2-digit' }), event: `Admin rejected Doctor application for ${name}`, type: 'danger' },
        ...prev
      ]);
      setIsLoading(false);
    }, 800);
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-dark-bg text-slate-900 dark:text-slate-100 transition-colors duration-300">
      
      {/* Top Admin Banner */}
      <div className="w-full bg-slate-900 text-white px-4 py-3 sm:px-6 lg:px-8 flex flex-wrap items-center justify-between gap-4 shadow-inner">
        <div className="flex items-center gap-3">
          <span className="flex h-3 w-3 relative">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500"></span>
          </span>
          <span className="text-xs font-semibold uppercase tracking-wider text-slate-300">
            MedBook Control Center &bull; Secured Session
          </span>
        </div>
        <div className="flex items-center gap-4">
          <span className="text-sm font-medium text-slate-200">
            {user.name} ({user.role})
          </span>
          <button 
            onClick={() => router.push('/')}
            className="text-xs text-slate-400 hover:text-white flex items-center gap-1 transition-colors cursor-pointer"
          >
            <LogOut className="w-3.5 h-3.5" /> Log Out Dashboard
          </button>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        
        {/* Header Title */}
        <div className="mb-8 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <h1 className="text-3xl font-extrabold bg-gradient-to-r from-medical-600 to-accent-cyan bg-clip-text text-transparent">
              Панель управления MedBook
            </h1>
            <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
              Администрирование клиник, модерация врачей и общая аналитика экосистемы Таджикистана.
            </p>
          </div>
          <div className="flex items-center gap-3">
            <button 
              onClick={() => {
                setIsLoading(true);
                setTimeout(() => setIsLoading(false), 500);
              }}
              className="p-2.5 bg-white dark:bg-dark-card border border-slate-200 dark:border-dark-border rounded-xl hover:bg-slate-50 transition-colors shadow-sm cursor-pointer"
            >
              <RefreshCw className={`w-5 h-5 text-slate-500 ${isLoading ? 'animate-spin' : ''}`} />
            </button>
            <div className="relative">
              <span className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-rose-500 text-[10px] font-bold text-white">
                2
              </span>
              <button className="p-2.5 bg-white dark:bg-dark-card border border-slate-200 dark:border-dark-border rounded-xl hover:bg-slate-50 transition-colors shadow-sm cursor-pointer">
                <Bell className="w-5 h-5 text-slate-500" />
              </button>
            </div>
          </div>
        </div>

        {/* Success Alert */}
        {successMessage && (
          <div className="mb-6 p-4 rounded-xl bg-emerald-50 dark:bg-emerald-950/20 border border-emerald-200 dark:border-emerald-800 text-emerald-800 dark:text-emerald-300 text-sm font-semibold flex items-center gap-2 animate-in fade-in duration-300">
            <CheckCircle className="w-5 h-5" />
            {successMessage}
          </div>
        )}

        {/* Tab Selection */}
        <div className="mb-8 border-b border-slate-200 dark:border-dark-border flex gap-4 overflow-x-auto pb-px">
          <button
            onClick={() => setActiveTab('analytics')}
            className={`py-3.5 px-1.5 text-sm font-bold border-b-2 transition-all flex items-center gap-2 cursor-pointer ${
              activeTab === 'analytics'
                ? 'border-medical-500 text-medical-600 dark:text-medical-400 font-extrabold'
                : 'border-transparent text-slate-500 hover:text-slate-700 dark:hover:text-slate-300'
            }`}
          >
            <TrendingUp className="w-4 h-4" /> Аналитика
          </button>
          <button
            onClick={() => setActiveTab('verification')}
            className={`py-3.5 px-1.5 text-sm font-bold border-b-2 transition-all flex items-center gap-2 cursor-pointer ${
              activeTab === 'verification'
                ? 'border-medical-500 text-medical-600 dark:text-medical-400 font-extrabold'
                : 'border-transparent text-slate-500 hover:text-slate-700 dark:hover:text-slate-300'
            }`}
          >
            <FileCheck className="w-4 h-4" /> Очередь врачей (Applications)
          </button>
          <button
            onClick={() => setActiveTab('hospitals')}
            className={`py-3.5 px-1.5 text-sm font-bold border-b-2 transition-all flex items-center gap-2 cursor-pointer ${
              activeTab === 'hospitals'
                ? 'border-medical-500 text-medical-600 dark:text-medical-400 font-extrabold'
                : 'border-transparent text-slate-500 hover:text-slate-700 dark:hover:text-slate-300'
            }`}
          >
            <Building2 className="w-4 h-4" /> Управление клиниками
          </button>
          <button
            onClick={() => setActiveTab('logs')}
            className={`py-3.5 px-1.5 text-sm font-bold border-b-2 transition-all flex items-center gap-2 cursor-pointer ${
              activeTab === 'logs'
                ? 'border-medical-500 text-medical-600 dark:text-medical-400 font-extrabold'
                : 'border-transparent text-slate-500 hover:text-slate-700 dark:hover:text-slate-300'
            }`}
          >
            <Activity className="w-4 h-4" /> Логи системы
          </button>
        </div>

        {/* Tab Contents */}
        {activeTab === 'analytics' && (
          <div className="space-y-8">
            {/* Stats Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              
              <div className="glass p-6 rounded-2xl border border-slate-100 dark:border-dark-border shadow-sm flex items-center gap-5">
                <div className="w-12 h-12 rounded-xl bg-blue-50 dark:bg-blue-950/20 text-blue-600 dark:text-blue-400 flex items-center justify-center">
                  <Users className="w-6 h-6" />
                </div>
                <div>
                  <span className="text-xs text-slate-400 font-semibold block">Всего пациентов</span>
                  <span className="text-2xl font-black mt-0.5 block">1,402</span>
                </div>
              </div>

              <div className="glass p-6 rounded-2xl border border-slate-100 dark:border-dark-border shadow-sm flex items-center gap-5">
                <div className="w-12 h-12 rounded-xl bg-emerald-50 dark:bg-emerald-950/20 text-emerald-600 dark:text-emerald-400 flex items-center justify-center">
                  <CheckCircle className="w-6 h-6" />
                </div>
                <div>
                  <span className="text-xs text-slate-400 font-semibold block">Активных врачей</span>
                  <span className="text-2xl font-black mt-0.5 block">48</span>
                </div>
              </div>

              <div className="glass p-6 rounded-2xl border border-slate-100 dark:border-dark-border shadow-sm flex items-center gap-5">
                <div className="w-12 h-12 rounded-xl bg-purple-50 dark:bg-purple-950/20 text-purple-600 dark:text-purple-400 flex items-center justify-center">
                  <Activity className="w-6 h-6" />
                </div>
                <div>
                  <span className="text-xs text-slate-400 font-semibold block">Всего консультаций</span>
                  <span className="text-2xl font-black mt-0.5 block">320</span>
                </div>
              </div>

              <div className="glass p-6 rounded-2xl border border-slate-100 dark:border-dark-border shadow-sm flex items-center gap-5">
                <div className="w-12 h-12 rounded-xl bg-amber-50 dark:bg-amber-950/20 text-amber-500 flex items-center justify-center">
                  <Star className="w-6 h-6" />
                </div>
                <div>
                  <span className="text-xs text-slate-400 font-semibold block">Рейтинг сервиса</span>
                  <span className="text-2xl font-black mt-0.5 block">4.9 / 5.0</span>
                </div>
              </div>

            </div>

            {/* Quick Actions & Charts Simulation */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              
              {/* Simulation Analytics Block */}
              <div className="lg:col-span-2 glass p-6 rounded-2xl border border-slate-100 dark:border-dark-border shadow-sm">
                <h3 className="text-lg font-bold mb-4">Статистика обращений за май 2026</h3>
                <div className="h-64 flex items-end gap-3 pt-6 border-b border-slate-200 dark:border-dark-border">
                  <div className="flex-1 bg-slate-100 dark:bg-dark-card rounded-t-lg h-[40%] flex items-center justify-center text-xs font-bold text-slate-500">12 Май</div>
                  <div className="flex-1 bg-slate-100 dark:bg-dark-card rounded-t-lg h-[55%] flex items-center justify-center text-xs font-bold text-slate-500">13 Май</div>
                  <div className="flex-1 bg-slate-100 dark:bg-dark-card rounded-t-lg h-[48%] flex items-center justify-center text-xs font-bold text-slate-500">14 Май</div>
                  <div className="flex-1 bg-slate-100 dark:bg-dark-card rounded-t-lg h-[75%] flex items-center justify-center text-xs font-bold text-slate-500">15 Май</div>
                  <div className="flex-1 bg-medical-500/80 rounded-t-lg h-[92%] flex items-center justify-center text-xs font-bold text-white shadow-lg shadow-medical-500/20">16 Май</div>
                  <div className="flex-1 bg-medical-500 rounded-t-lg h-[98%] flex items-center justify-center text-xs font-bold text-white shadow-lg shadow-medical-500/30">17 Май (Сегодня)</div>
                </div>
              </div>

              {/* Quick Actions Panel */}
              <div className="glass p-6 rounded-2xl border border-slate-100 dark:border-dark-border shadow-sm flex flex-col gap-4">
                <h3 className="text-lg font-bold">Быстрые действия</h3>
                <Button 
                  onClick={() => router.push('/doctors')}
                  variant="outline" 
                  className="w-full text-left justify-start"
                >
                  📖 Просмотреть каталог врачей
                </Button>
                <Button 
                  onClick={() => router.push('/hospitals')}
                  variant="outline" 
                  className="w-full text-left justify-start"
                >
                  🏥 Открыть каталог клиник
                </Button>
                <Button 
                  onClick={() => setActiveTab('verification')}
                  className="w-full justify-start"
                >
                  📋 Модерировать заявки врачей
                </Button>
              </div>

            </div>
          </div>
        )}

        {activeTab === 'verification' && (
          <div className="glass rounded-2xl border border-slate-100 dark:border-dark-border shadow-sm overflow-hidden">
            <div className="p-6 border-b border-slate-100 dark:border-dark-border">
              <h3 className="text-lg font-bold">Заявки врачей на верификацию</h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                Для включения врача в публичный реестр MedBook, администратор должен подтвердить лицензию.
              </p>
            </div>
            
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-slate-50/50 dark:bg-dark-card/50 text-xs font-bold text-slate-500 uppercase border-b border-slate-100 dark:border-dark-border">
                    <th className="py-4 px-6">ФИО Врача</th>
                    <th className="py-4 px-6">Специализация</th>
                    <th className="py-4 px-6">Опыт работы</th>
                    <th className="py-4 px-6">Контакты</th>
                    <th className="py-4 px-6">Статус</th>
                    <th className="py-4 px-6 text-right">Действие</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-dark-border">
                  {applications.map(app => (
                    <tr key={app.id} className="text-sm hover:bg-slate-50/40 dark:hover:bg-dark-card/35 transition-colors">
                      <td className="py-4 px-6 font-bold">{app.name}</td>
                      <td className="py-4 px-6">{app.specialty}</td>
                      <td className="py-4 px-6 font-semibold">{app.experience} {t('common.years')}</td>
                      <td className="py-4 px-6 text-xs">
                        <div>{app.phone}</div>
                        <div className="text-slate-400 mt-0.5">{app.email}</div>
                      </td>
                      <td className="py-4 px-6">
                        <span className={`px-2 py-0.5 rounded-full text-[10px] font-black uppercase ${
                          app.status === 'PENDING' ? 'bg-amber-100 text-amber-800' :
                          app.status === 'VERIFIED' ? 'bg-emerald-100 text-emerald-800' :
                          'bg-rose-100 text-rose-800'
                        }`}>
                          {app.status}
                        </span>
                      </td>
                      <td className="py-4 px-6 text-right">
                        {app.status === 'PENDING' ? (
                          <div className="flex gap-2 justify-end">
                            <button
                              onClick={() => handleVerify(app.id, app.name)}
                              className="p-1.5 bg-emerald-50 hover:bg-emerald-100 text-emerald-600 dark:bg-emerald-950/20 dark:text-emerald-400 rounded-lg transition-colors cursor-pointer"
                              title="Verify License"
                            >
                              <CheckCircle className="w-4 h-4" />
                            </button>
                            <button
                              onClick={() => handleReject(app.id, app.name)}
                              className="p-1.5 bg-rose-50 hover:bg-rose-100 text-rose-500 dark:bg-rose-950/20 dark:text-rose-400 rounded-lg transition-colors cursor-pointer"
                              title="Reject Application"
                            >
                              <XCircle className="w-4 h-4" />
                            </button>
                          </div>
                        ) : (
                          <span className="text-xs text-slate-400 font-medium">Рассмотрено</span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {activeTab === 'hospitals' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="glass p-6 rounded-2xl border border-slate-100 dark:border-dark-border shadow-sm">
              <h3 className="text-lg font-bold mb-2">Зарегистрированные клиники</h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 mb-6">Клиники-партнеры системы MedBook в Таджикистане.</p>
              
              <div className="space-y-4">
                <div className="p-4 rounded-xl bg-slate-50 dark:bg-dark-card/50 flex justify-between items-center">
                  <div>
                    <h4 className="font-bold text-sm">Istiqlol Medical Complex</h4>
                    <span className="text-xs text-slate-400">г. Душанбе</span>
                  </div>
                  <span className="px-2 py-0.5 rounded bg-blue-100 dark:bg-blue-900/40 text-blue-600 text-xs font-bold">5 отделений</span>
                </div>
                <div className="p-4 rounded-xl bg-slate-50 dark:bg-dark-card/50 flex justify-between items-center">
                  <div>
                    <h4 className="font-bold text-sm">Shifo Diagnostic Center</h4>
                    <span className="text-xs text-slate-400">г. Душанбе</span>
                  </div>
                  <span className="px-2 py-0.5 rounded bg-blue-100 dark:bg-blue-900/40 text-blue-600 text-xs font-bold">4 отделения</span>
                </div>
                <div className="p-4 rounded-xl bg-slate-50 dark:bg-dark-card/50 flex justify-between items-center">
                  <div>
                    <h4 className="font-bold text-sm">Sogd Regional Hospital</h4>
                    <span className="text-xs text-slate-400">г. Худжанд</span>
                  </div>
                  <span className="px-2 py-0.5 rounded bg-blue-100 dark:bg-blue-900/40 text-blue-600 text-xs font-bold">4 отделения</span>
                </div>
              </div>
            </div>

            <div className="glass p-6 rounded-2xl border border-slate-100 dark:border-dark-border shadow-sm">
              <h3 className="text-lg font-bold mb-2">Добавить новое отделение</h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 mb-6">Создать медицинское отделение или настроить услуги клиник.</p>
              <form onSubmit={(e) => { e.preventDefault(); alert('Department added successfully (Simulation)!'); }} className="space-y-4">
                <div>
                  <label className="text-xs font-bold text-slate-400 block mb-1">КЛИНИКА</label>
                  <select className="w-full bg-slate-50 dark:bg-dark-card border border-slate-200 dark:border-dark-border p-2.5 rounded-xl text-sm focus:outline-none focus:border-medical-500">
                    <option>Istiqlol Medical Complex</option>
                    <option>Shifo Diagnostic Center</option>
                    <option>Sogd Regional Hospital</option>
                  </select>
                </div>
                <div>
                  <label className="text-xs font-bold text-slate-400 block mb-1">НАЗВАНИЕ ОТДЕЛЕНИЯ</label>
                  <input placeholder="например, Офтальмология" type="text" className="w-full bg-slate-50 dark:bg-dark-card border border-slate-200 dark:border-dark-border p-2.5 rounded-xl text-sm focus:outline-none focus:border-medical-500" required />
                </div>
                <Button type="submit" className="w-full">Создать отделение</Button>
              </form>
            </div>
          </div>
        )}

        {activeTab === 'logs' && (
          <div className="glass p-6 rounded-2xl border border-slate-100 dark:border-dark-border shadow-sm">
            <div className="flex justify-between items-center mb-4 border-b border-slate-100 dark:border-dark-border pb-3">
              <h3 className="text-lg font-bold">Аудит-логи системы</h3>
              <span className="px-2 py-0.5 bg-slate-100 dark:bg-dark-card text-xs font-bold rounded">Live Logs</span>
            </div>
            
            <div className="space-y-3 font-mono text-xs max-h-96 overflow-y-auto pt-2">
              {systemLogs.map((log, index) => (
                <div key={index} className="flex gap-4 p-2 rounded hover:bg-slate-50/50 dark:hover:bg-dark-card/20">
                  <span className="text-slate-400">{log.time}</span>
                  <span className={`px-1.5 py-0.2 rounded text-[10px] font-black uppercase inline-block ${
                    log.type === 'success' ? 'bg-emerald-100 text-emerald-800' :
                    log.type === 'warning' ? 'bg-amber-100 text-amber-800' :
                    log.type === 'danger' ? 'bg-rose-100 text-rose-800' :
                    'bg-slate-100 text-slate-800'
                  }`}>
                    {log.type}
                  </span>
                  <span className="text-slate-600 dark:text-slate-300">{log.event}</span>
                </div>
              ))}
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
