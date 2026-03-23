import React, { useState } from 'react';
import { Bell, ChevronRight, Activity, Syringe, FilePlus, CalendarPlus, ShieldAlert, Gift } from 'lucide-react';
import { useAuthStore } from '@petcare/core';
import { useNavigate } from 'react-router-dom';
import { cn } from '../shared/lib/utils';
import { Modal } from '../shared/ui/Modal';

export function DashboardPage() {
    const user = useAuthStore((state) => state.user);
    const navigate = useNavigate();
    const [isNotifOpen, setNotifOpen] = useState(false);

    return (
        <div className="flex flex-col gap-6 pb-6 animate-in fade-in slide-in-from-bottom-4 duration-500 relative">
            {/* Header */}
            <header className="flex justify-between items-center mt-2">
                <div>
                    <h1 className="text-2xl font-bold text-neutral-900 tracking-tight">Привет, {user?.name || 'Александр'}!</h1>
                    <p className="text-sm text-neutral-500 mt-0.5">Как самочувствие ваших питомцев?</p>
                </div>
                <div className="flex gap-2">
                    <button onClick={() => navigate('/add-pet')} className="relative p-2.5 bg-primary-50 rounded-full shadow-sm text-primary-600 hover:bg-primary-100 transition-colors border border-primary-100 shrink-0">
                        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14"/><path d="M12 5v14"/></svg>
                    </button>
                    <button onClick={() => setNotifOpen(true)} className="relative p-2.5 bg-white rounded-full shadow-card text-neutral-400 hover:text-primary-600 transition-colors border border-neutral-100">
                        <Bell size={20} strokeWidth={2} />
                        <span className="absolute top-2.5 right-2.5 w-2 h-2 bg-error-main rounded-full border-2 border-white"></span>
                    </button>
                </div>
            </header>

            {/* Pet Card */}
            <section onClick={() => navigate('/profile')} className="cursor-pointer">
                <div className="bg-gradient-to-br from-primary-500 to-primary-600 rounded-3xl p-5 text-white shadow-card relative overflow-hidden transition-transform active:scale-[0.98]">
                    {/* Decorative Background Elements */}
                    <div className="absolute top-[-20px] right-[-20px] w-32 h-32 bg-white/10 rounded-full blur-2xl"></div>
                    <div className="absolute bottom-[-10px] left-[-10px] w-24 h-24 bg-white/10 rounded-full blur-xl"></div>
                    
                    <div className="flex items-center gap-4 relative z-10">
                        <div className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center border border-white/30 shrink-0 shadow-inner">
                            <span className="text-3xl">🐶</span>
                        </div>
                        <div className="flex-1">
                            <h2 className="text-xl font-bold flex items-center gap-2">
                                Арчи
                                <span className="px-2 py-0.5 bg-white/20 text-xs rounded-full backdrop-blur-sm border border-white/20 font-medium">Corgi</span>
                            </h2>
                            <p className="text-primary-50 text-sm mt-1 font-medium">3 года • 12.5 кг</p>
                        </div>
                        <button className="w-10 h-10 rounded-full bg-white/20 hover:bg-white/30 backdrop-blur-sm flex items-center justify-center transition-colors shadow-sm cursor-pointer">
                            <ChevronRight size={20} />
                        </button>
                    </div>
                    
                    <div className="mt-5 pt-4 border-t border-white/20 flex justify-between items-center relative z-10">
                        <div className="flex items-center gap-2">
                            <div className="w-2.5 h-2.5 rounded-full bg-primary-300 shadow-[0_0_8px_rgba(110,231,183,1)]"></div>
                            <span className="text-sm text-primary-50 font-medium tracking-tight">Отличное здоровье (5/9 BCS)</span>
                        </div>
                        <span className="text-[11px] bg-white text-primary-700 font-bold px-2 py-1 rounded-lg tracking-wider">#CHIP-8492</span>
                    </div>
                    
                    {/* Critical Info Alert Box inside Pet Card */}
                    <div className="mt-4 bg-error-main/90 backdrop-blur-md px-3 py-2.5 rounded-2xl flex items-center gap-2 text-sm border border-error-main/50 shadow-sm relative z-10">
                        <ShieldAlert size={16} className="text-white" strokeWidth={2.5} />
                        <span className="font-semibold text-white tracking-tight">Аллергия: Курица</span>
                    </div>
                </div>
            </section>

            {/* Loyalty Mini-Widget */}
            <section className="-mt-3 animate-in fade-in duration-500 delay-75">
                <button 
                    onClick={() => navigate('/loyalty')}
                    className="w-full bg-white rounded-2xl p-4 flex items-center justify-between shadow-soft border border-neutral-100 transition-colors hover:border-primary-200 hover:bg-neutral-50 active:scale-[0.98]"
                >
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-accent-orange-50 text-accent-orange-500 flex items-center justify-center shrink-0">
                            <Gift size={20} />
                        </div>
                        <div className="text-left">
                            <h3 className="font-bold text-neutral-900 leading-tight">1 250 баллов</h3>
                            <p className="text-xs text-neutral-500 font-medium mt-0.5">Вам доступна скидка</p>
                        </div>
                    </div>
                    <ChevronRight size={20} className="text-neutral-400" />
                </button>
            </section>

            {/* Quick Actions */}
            <section className="grid grid-cols-3 gap-3 md:gap-4">
                <QuickAction icon={<FilePlus size={24} strokeWidth={1.5} />} title="Журнал" color="bg-accent-blue-50 text-accent-blue-600" onClick={() => navigate('/history')} />
                <QuickAction icon={<Syringe size={24} strokeWidth={1.5} />} title="Событие" color="bg-accent-purple-50 text-accent-purple-600" onClick={() => navigate('/add-event')} />
                <QuickAction icon={<Activity size={24} strokeWidth={1.5} />} title="Вес" color="bg-accent-orange-50 text-accent-orange-600" onClick={() => {}} />
            </section>

            {/* Booking Banner */}
            <section className="-mt-1 animate-in fade-in slide-in-from-bottom-2 duration-500 delay-100">
                <button 
                    onClick={() => navigate('/booking')}
                    className="w-full bg-primary-500 rounded-3xl p-5 text-left flex items-center justify-between shadow-soft relative overflow-hidden group active:scale-[0.98] transition-all"
                >
                    <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full blur-2xl origin-top-right group-hover:scale-150 transition-transform duration-700"></div>
                    <div className="flex items-center gap-4 relative z-10">
                        <div className="w-12 h-12 bg-white/20 rounded-2xl flex items-center justify-center text-white backdrop-blur-md border border-white/20">
                            <CalendarPlus size={24} />
                        </div>
                        <div>
                            <h3 className="font-bold text-white text-lg leading-tight">Записаться к врачу</h3>
                            <p className="text-primary-100 text-xs mt-0.5">Доступно 4 слота на сегодня</p>
                        </div>
                    </div>
                    <ChevronRight className="text-primary-100 group-hover:text-white transition-colors relative z-10" />
                </button>
            </section>

            {/* Upcoming Events */}
            <section className="mt-1">
                <div className="flex justify-between items-end mb-4">
                    <h2 className="text-xl font-bold text-neutral-900 tracking-tight">Ближайшие события</h2>
                    <button onClick={() => navigate('/calendar')} className="text-sm font-semibold text-primary-600 hover:text-primary-700">Все</button>
                </div>
                <div className="flex flex-col gap-3">
                    <EventCard 
                        title="Вакцинация (Нобивак)" 
                        date="Завтра, 10:00" 
                        pet="Арчи" 
                        type="vaccine"
                        location="Клиника Биоконтроль"
                    />
                    <EventCard 
                        title="Обработка от клещей" 
                        date="Через 5 дней" 
                        pet="Арчи" 
                        type="pill"
                    />
                </div>
            </section>
            {/* Notifications Modal */}
            <Modal isOpen={isNotifOpen} onClose={() => setNotifOpen(false)} title="Уведомления">
                <div className="flex flex-col gap-4 py-2">
                    <div className="flex gap-3 items-start p-3 bg-neutral-50 rounded-2xl border border-neutral-100 relative shadow-sm">
                        <span className="absolute top-3 right-3 w-2 h-2 bg-error-main rounded-full shadow-[0_0_8px_rgba(223,96,96,0.6)]"></span>
                        <div className="w-10 h-10 rounded-full bg-accent-orange-50 text-accent-orange-600 flex justify-center items-center shrink-0">
                            <Syringe size={20} />
                        </div>
                        <div>
                            <h4 className="font-bold text-neutral-900 text-sm">Завтра вакцинация!</h4>
                            <p className="text-xs text-neutral-500 mt-0.5">Не забудьте взять паспорт Арчи в клинику.</p>
                            <span className="text-[10px] text-neutral-400 mt-2 block font-medium">2 часа назад</span>
                        </div>
                    </div>
                </div>
            </Modal>
        </div>
    );
}

function QuickAction({ icon, title, color, onClick }: { icon: React.ReactNode, title: string, color: string, onClick?: () => void }) {
    return (
        <button onClick={onClick} className="flex flex-col items-center gap-2.5 p-3.5 bg-white rounded-[20px] shadow-card border border-neutral-100/60 hover:bg-neutral-50 transition-all active:scale-95 group">
            <div className={cn("w-14 h-14 rounded-2xl flex items-center justify-center transition-transform group-hover:scale-105", color)}>
                {icon}
            </div>
            <span className="text-xs font-bold text-neutral-700">{title}</span>
        </button>
    );
}

function EventCard({ title, date, pet, type, location }: { title: string, date: string, pet: string, type: 'vaccine' | 'pill', location?: string }) {
    const isVaccine = type === 'vaccine';
    const navigate = useNavigate();
    return (
        <div onClick={() => navigate('/calendar')} className="flex items-center gap-4 bg-white p-4 rounded-3xl shadow-soft border border-neutral-100/80 relative overflow-hidden transition-colors hover:bg-neutral-50 cursor-pointer group active:scale-95">
            <div className={cn("absolute top-0 left-0 w-1.5 h-full rounded-l-3xl", 
                isVaccine ? "bg-accent-orange-400" : "bg-accent-blue-400"
            )}></div>
            
            <div className={cn("w-14 h-14 rounded-2xl flex items-center justify-center shrink-0 ml-1 shadow-sm transition-transform group-hover:scale-105", 
                isVaccine ? "bg-accent-orange-50 text-accent-orange-500" : "bg-accent-blue-50 text-accent-blue-500"
            )}>
                {isVaccine ? <Syringe size={24} strokeWidth={1.5} /> : <CalendarPlus size={24} strokeWidth={1.5} />}
            </div>
            
            <div className="flex-1 min-w-0 py-1">
                <h3 className="font-bold text-neutral-900 truncate tracking-tight">{title}</h3>
                <div className="flex items-center gap-2 text-xs text-neutral-500 mt-1 font-medium">
                    <span className="text-neutral-800">{date}</span>
                    <span className="text-neutral-300">•</span>
                    <span>{pet}</span>
                </div>
                {location && <div className="text-[11px] text-neutral-400 mt-1.5 truncate font-medium flex items-center gap-1">
                    <span className="text-base">📍</span> {location}
                </div>}
            </div>
            
            <button className="w-8 h-8 flex items-center justify-center rounded-full text-neutral-300 group-hover:text-primary-600 transition-colors shrink-0 mr-1">
                <ChevronRight size={20} />
            </button>
        </div>
    );
}
