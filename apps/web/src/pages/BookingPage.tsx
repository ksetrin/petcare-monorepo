import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronLeft, MapPin, User as UserIcon, Calendar, Clock, CheckCircle2 } from 'lucide-react';
import { Button } from '../shared/ui/Button';
import { cn } from '../shared/lib/utils';

export function BookingPage() {
    const navigate = useNavigate();
    const [step, setStep] = useState(1);
    const [bookingData, setBookingData] = useState({
        clinic: '',
        doctor: '',
        date: '',
        time: ''
    });

    const nextStep = () => setStep(s => Math.min(s + 1, 4));
    const prevStep = () => setStep(s => Math.max(s - 1, 1));
    const updateData = (key: string, value: string) => {
        setBookingData(prev => ({ ...prev, [key]: value }));
    };

    if (step === 4) {
        return (
            <div className="flex flex-col min-h-screen bg-primary-500 text-white animate-in fade-in duration-500 p-6 items-center justify-center text-center">
                <div className="w-24 h-24 bg-white/20 rounded-full flex items-center justify-center mb-8 backdrop-blur-sm shadow-xl">
                    <CheckCircle2 size={48} className="text-white drop-shadow-md" />
                </div>
                <h1 className="text-3xl font-black mb-4 tracking-tight">Вы записаны!</h1>
                <p className="text-primary-100 opacity-90 text-sm mb-8 max-w-xs">
                    Ждем Арчи {bookingData.date} в {bookingData.time} на прием по адресу: {bookingData.clinic === 'center' ? 'ул. Пушкина, 10' : 'ул. Ленина, 42'}
                </p>
                <div className="bg-white/10 rounded-3xl p-6 w-full max-w-xs backdrop-blur-md mb-8 border border-white/20">
                    <div className="flex justify-between items-center mb-3">
                        <span className="text-primary-100/70 text-sm">Врач</span>
                        <span className="font-bold">{bookingData.doctor}</span>
                    </div>
                </div>
                <Button variant="outline" className="w-full bg-white text-primary-600 border-none hover:bg-neutral-50 h-14 text-lg font-bold shadow-soft" onClick={() => navigate('/')}>
                    Вернуться на главную
                </Button>
            </div>
        );
    }

    return (
        <div className="flex flex-col min-h-screen bg-neutral-50 pb-20 animate-in slide-in-from-right-8 duration-300">
            {/* Header */}
            <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-xl border-b border-neutral-100 px-4 py-4 flex items-center shadow-sm">
                <button 
                    onClick={() => step === 1 ? navigate(-1) : prevStep()}
                    className="w-10 h-10 flex items-center justify-center bg-neutral-100 text-neutral-600 rounded-full hover:bg-neutral-200 transition-colors"
                >
                    <ChevronLeft size={24} />
                </button>
                <div className="flex-1 text-center pr-10">
                    <h1 className="text-lg font-bold text-neutral-900 leading-tight">Онлайн-запись</h1>
                    <p className="text-[10px] text-neutral-400 font-bold uppercase tracking-widest mt-0.5">Шаг {step} из 3</p>
                </div>
            </header>

            {/* Progress Bar */}
            <div className="w-full h-1 bg-neutral-200">
                <div 
                    className="h-full bg-primary-500 transition-all duration-500 ease-out" 
                    style={{ width: `${(step / 3) * 100}%` }}
                ></div>
            </div>

            <main className="flex-1 px-4 py-6 max-w-2xl mx-auto w-full flex flex-col gap-6">
                
                {/* STEP 1: Clinic */}
                {step === 1 && (
                    <div className="animate-in fade-in slide-in-from-right-4 duration-300">
                        <h2 className="text-xl font-bold text-neutral-900 mb-6 flex items-center gap-2">
                            <MapPin className="text-primary-500" /> Выберите филиал
                        </h2>
                        <div className="space-y-4">
                            <SelectCard 
                                active={bookingData.clinic === 'center'} 
                                onClick={() => updateData('clinic', 'center')}
                                title='Ветклиника "Центральная"'
                                subtitle="ул. Пушкина, 10 • 1.2 км от вас"
                            />
                            <SelectCard 
                                active={bookingData.clinic === 'north'} 
                                onClick={() => updateData('clinic', 'north')}
                                title='Филиал "Северный"'
                                subtitle="ул. Ленина, 42 • 5.4 км от вас"
                            />
                        </div>
                        <Button className="w-full mt-8 h-14 text-lg" disabled={!bookingData.clinic} onClick={nextStep}>Далее</Button>
                    </div>
                )}

                {/* STEP 2: Doctor/Specialization */}
                {step === 2 && (
                    <div className="animate-in fade-in slide-in-from-right-4 duration-300">
                        <h2 className="text-xl font-bold text-neutral-900 mb-6 flex items-center gap-2">
                            <UserIcon className="text-primary-500" /> Выберите специалиста
                        </h2>
                        <div className="space-y-4">
                            <SelectCard 
                                active={bookingData.doctor === 'Терапевт (Любой)'} 
                                onClick={() => updateData('doctor', 'Терапевт (Любой)')}
                                title="Дежурный терапевт"
                                subtitle="Ближайшее свободное время"
                            />
                            <SelectCard 
                                active={bookingData.doctor === 'Иванов А.С.'} 
                                onClick={() => updateData('doctor', 'Иванов А.С.')}
                                title="Иванов Алексей Сергеевич"
                                subtitle="Терапевт, Гастроэнтеролог • Стаж 12 лет"
                            />
                            <SelectCard 
                                active={bookingData.doctor === 'Смирнова Е.В.'} 
                                onClick={() => updateData('doctor', 'Смирнова Е.В.')}
                                title="Смирнова Елена Вячеславовна"
                                subtitle="Хирург, Ортопед • Стаж 8 лет"
                            />
                        </div>
                        <Button className="w-full mt-8 h-14 text-lg" disabled={!bookingData.doctor} onClick={nextStep}>Далее</Button>
                    </div>
                )}

                {/* STEP 3: Date & Time */}
                {step === 3 && (
                    <div className="animate-in fade-in slide-in-from-right-4 duration-300">
                        <h2 className="text-xl font-bold text-neutral-900 mb-6 flex items-center gap-2">
                            <Calendar className="text-primary-500" /> Дата и время
                        </h2>
                        
                        {/* Fake Dates Horizontal */}
                        <div className="flex gap-3 overflow-x-auto pb-4 mb-2 -mx-4 px-4 scrollbar-hide">
                            {['24 Марта', '25 Марта', '26 Марта', '27 Марта'].map(d => (
                                <button 
                                    key={d}
                                    onClick={() => updateData('date', d)}
                                    className={cn(
                                        "px-5 py-3 rounded-2xl font-bold text-sm whitespace-nowrap transition-colors border",
                                        bookingData.date === d 
                                            ? "bg-primary-50 text-primary-700 border-primary-200 shadow-sm" 
                                            : "bg-white text-neutral-500 border-neutral-100 hover:bg-neutral-50"
                                    )}
                                >
                                    {d}
                                </button>
                            ))}
                        </div>

                        {/* Fake Times Grid */}
                        {bookingData.date && (
                            <div className="animate-in fade-in duration-300">
                                <h3 className="text-sm font-bold text-neutral-400 uppercase tracking-wider mb-4 mt-2 flex items-center gap-2">
                                    <Clock size={16} /> Доступные слоты
                                </h3>
                                <div className="grid grid-cols-3 gap-3">
                                    {['09:00', '10:30', '11:15', '14:00', '16:45', '18:30'].map(t => (
                                        <button 
                                            key={t}
                                            onClick={() => updateData('time', t)}
                                            className={cn(
                                                "py-3 rounded-xl font-bold text-sm transition-transform active:scale-95 border",
                                                bookingData.time === t 
                                                    ? "bg-primary-500 text-white border-primary-600 shadow-md" 
                                                    : "bg-white text-neutral-700 border-neutral-200 hover:border-primary-300"
                                            )}
                                        >
                                            {t}
                                        </button>
                                    ))}
                                </div>
                            </div>
                        )}

                        <Button className="w-full mt-10 h-14 text-lg" disabled={!bookingData.date || !bookingData.time} onClick={nextStep}>Подтвердить запись</Button>
                    </div>
                )}
            </main>
        </div>
    );
}

function SelectCard({ title, subtitle, active, onClick }: { title: string, subtitle: string, active: boolean, onClick: () => void }) {
    return (
        <div 
            onClick={onClick}
            className={cn(
                "p-5 rounded-3xl border-2 cursor-pointer transition-all active:scale-[0.98]",
                active 
                    ? "border-primary-500 bg-primary-50/50 shadow-soft" 
                    : "border-transparent bg-white shadow-sm hover:border-neutral-200"
            )}
        >
            <div className="flex items-center justify-between">
                <div>
                    <h3 className={cn("font-bold text-lg mb-1 leading-tight", active ? "text-primary-900" : "text-neutral-900")}>{title}</h3>
                    <p className={cn("text-sm font-medium", active ? "text-primary-600" : "text-neutral-500")}>{subtitle}</p>
                </div>
                {/* Radio indicator */}
                <div className={cn(
                    "w-6 h-6 rounded-full border-2 flex items-center justify-center shrink-0 ml-4",
                    active ? "border-primary-500" : "border-neutral-300"
                )}>
                    {active && <div className="w-3 h-3 rounded-full bg-primary-500"></div>}
                </div>
            </div>
        </div>
    );
}
