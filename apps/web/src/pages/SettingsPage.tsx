import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronLeft, Bell, Moon, Globe, Shield, LogOut, Download } from 'lucide-react';
import { useAuthActions } from '@petcare/core';

export function SettingsPage() {
    const navigate = useNavigate();
    const { logout } = useAuthActions();
    
    // Моковые состояния
    const [pushEnabled, setPushEnabled] = useState(true);
    const [darkMode, setDarkMode] = useState(false);

    return (
        <div className="flex flex-col min-h-screen bg-neutral-50 pb-20 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-xl border-b border-neutral-100 px-4 py-4 flex items-center shadow-sm">
                <button 
                    onClick={() => navigate(-1)}
                    className="w-10 h-10 flex items-center justify-center bg-neutral-100 text-neutral-600 rounded-full hover:bg-neutral-200 transition-colors"
                >
                    <ChevronLeft size={24} />
                </button>
                <div className="flex-1 text-center pr-10">
                    <h1 className="text-lg font-bold text-neutral-900 leading-tight">Настройки</h1>
                </div>
            </header>

            <main className="flex-1 px-4 py-6 max-w-2xl mx-auto w-full space-y-8">
                
                {/* Основные */}
                <section>
                    <h2 className="text-sm font-bold text-neutral-400 tracking-wider uppercase mb-3 ml-2">Приложение</h2>
                    <div className="bg-white rounded-3xl overflow-hidden border border-neutral-200 shadow-sm">
                        <SettingItem 
                            icon={<Bell size={20} className="text-accent-orange-500" />} 
                            title="Push-уведомления" 
                            subtitle="Напоминания о процедурах"
                            action={<Toggle checked={pushEnabled} onChange={() => setPushEnabled(!pushEnabled)} />}
                        />
                        <div className="h-px bg-neutral-100 w-full" />
                        <SettingItem 
                            icon={<Moon size={20} className="text-accent-purple-500" />} 
                            title="Темная тема" 
                            action={<Toggle checked={darkMode} onChange={() => setDarkMode(!darkMode)} />}
                        />
                        <div className="h-px bg-neutral-100 w-full" />
                        <SettingItem 
                            icon={<Globe size={20} className="text-accent-blue-500" />} 
                            title="Язык интерфейса" 
                            action={<span className="text-sm font-medium text-neutral-500 mr-1">Русский</span>}
                            showArrow
                        />
                    </div>
                </section>

                {/* Данные */}
                <section>
                    <h2 className="text-sm font-bold text-neutral-400 tracking-wider uppercase mb-3 ml-2">Данные</h2>
                    <div className="bg-white rounded-3xl overflow-hidden border border-neutral-200 shadow-sm">
                        <SettingItem 
                            icon={<Download size={20} className="text-primary-500" />} 
                            title="Экспорт медкарты" 
                            subtitle="Выгрузить данные в PDF"
                            onClick={() => alert(" PDF с медкартой успешно сгенерирован (скоро)")}
                            showArrow
                        />
                    </div>
                </section>

                {/* Безопасность */}
                <section>
                    <h2 className="text-sm font-bold text-neutral-400 tracking-wider uppercase mb-3 ml-2">Безопасность</h2>
                    <div className="bg-white rounded-3xl overflow-hidden border border-neutral-200 shadow-sm">
                        <SettingItem 
                            icon={<Shield size={20} className="text-primary-500" />} 
                            title="Изменить пароль" 
                            onClick={() => alert("Окно изменения пароля откроется здесь")}
                            showArrow
                        />
                        <div className="h-px bg-neutral-100 w-full" />
                        <SettingItem 
                            icon={<LogOut size={20} className="text-error-main" />} 
                            title="Выйти из аккаунта" 
                            onClick={() => logout()}
                            showArrow
                        />
                    </div>
                </section>

                <div className="text-center pt-6 opacity-60">
                    <p className="text-xs text-neutral-500 font-bold tracking-widest uppercase">PetCare App</p>
                    <p className="text-[10px] text-neutral-400 font-medium mt-1">Версия 1.2.0 (Build 42)</p>
                </div>
            </main>
        </div>
    );
}

function SettingItem({ icon, title, subtitle, action, onClick, showArrow }: any) {
    return (
        <div onClick={onClick} className={`flex items-center gap-4 p-4 ${onClick ? 'cursor-pointer hover:bg-neutral-50 active:bg-neutral-100' : ''} transition-colors`}>
            <div className="w-10 h-10 rounded-xl bg-neutral-50 flex items-center justify-center shrink-0 border border-neutral-100">
                {icon}
            </div>
            <div className="flex-1 min-w-0">
                <div className="font-bold text-neutral-900 leading-tight truncate">{title}</div>
                {subtitle && <div className="text-xs text-neutral-500 mt-0.5 truncate">{subtitle}</div>}
            </div>
            {action && <div>{action}</div>}
            {showArrow && <ChevronLeft size={20} className="text-neutral-300 rotate-180" />}
        </div>
    );
}

function Toggle({ checked, onChange }: { checked: boolean, onChange: () => void }) {
    return (
        <button 
            onClick={onChange}
            className={`w-12 h-7 rounded-full transition-colors relative ${checked ? 'bg-primary-500' : 'bg-neutral-200'}`}
        >
            <div className={`w-5 h-5 bg-white rounded-full absolute top-1 transition-transform shadow-sm ${checked ? 'translate-x-6' : 'translate-x-1'}`} />
        </button>
    );
}
