import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronLeft, Gift, ArrowUpRight, ArrowDownLeft, ShieldCheck, QrCode } from 'lucide-react';
import { cn } from '../shared/lib/utils';
import { Button } from '../shared/ui/Button';

const transactions = [
    { id: 1, type: 'earn', title: 'Оплата приема (Терапевт)', amount: '+120', date: '12 марта 2026' },
    { id: 2, type: 'spend', title: 'Покупка корма (Скидка)', amount: '-450', date: '01 марта 2026' },
    { id: 3, type: 'earn', title: 'Вакцинация (Ежегодная)', amount: '+85', date: '10 фев 2025' },
];

export function LoyaltyPage() {
    const navigate = useNavigate();

    return (
        <div className="flex flex-col min-h-screen bg-neutral-50 pb-20 animate-in slide-in-from-right-4 duration-300">
            {/* Header */}
            <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-xl border-b border-neutral-100 px-4 py-4 flex items-center shadow-sm">
                <button 
                    onClick={() => navigate(-1)}
                    className="w-10 h-10 flex items-center justify-center bg-neutral-100 text-neutral-600 rounded-full hover:bg-neutral-200 transition-colors"
                >
                    <ChevronLeft size={24} />
                </button>
                <div className="flex-1 text-center pr-10">
                    <h1 className="text-lg font-bold text-neutral-900 leading-tight">Программа лояльности</h1>
                </div>
            </header>

            <main className="flex-1 px-4 py-6 max-w-2xl mx-auto w-full flex flex-col gap-8">
                
                {/* Virtual Card */}
                <div className="relative w-full aspect-[1.6/1] rounded-3xl p-6 text-white overflow-hidden shadow-2xl transition-transform active:scale-[0.98]">
                    <div className="absolute inset-0 bg-gradient-to-br from-indigo-500 via-purple-500 to-accent-orange-500 opacity-90"></div>
                    {/* Decorative shines */}
                    <div className="absolute top-0 right-0 w-64 h-64 bg-white/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3"></div>
                    <div className="absolute bottom-0 left-0 w-48 h-48 bg-black/10 rounded-full blur-2xl translate-y-1/3 -translate-x-1/4"></div>
                    
                    <div className="relative z-10 h-full flex flex-col justify-between">
                        <div className="flex justify-between items-start">
                            <div>
                                <h2 className="text-white/80 text-sm font-semibold tracking-wider uppercase mb-1">Статус клиента</h2>
                                <div className="flex items-center gap-1.5 font-black text-xl tracking-tight">
                                    <ShieldCheck size={20} className="text-accent-orange-300" />
                                    PREMIUM
                                </div>
                            </div>
                            <div className="w-12 h-12 bg-white/20 rounded-xl backdrop-blur-md flex items-center justify-center border border-white/30">
                                <QrCode size={24} className="text-white" />
                            </div>
                        </div>

                        <div>
                            <p className="text-white/70 text-xs font-semibold uppercase tracking-widest mb-1">Доступно баллов</p>
                            <div className="text-4xl font-black tracking-tighter">
                                1 250 <span className="text-xl text-white/70 font-bold -ml-1">₽</span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Progress */}
                <div className="bg-white rounded-3xl p-5 border border-neutral-100 shadow-soft">
                    <div className="flex justify-between text-sm font-bold text-neutral-900 mb-3">
                        <span>Кешбэк 5%</span>
                        <span className="text-neutral-400">10%</span>
                    </div>
                    <div className="w-full h-3 bg-neutral-100 rounded-full overflow-hidden mb-3">
                        <div className="w-[65%] h-full bg-gradient-to-r from-primary-400 to-primary-500 rounded-full"></div>
                    </div>
                    <p className="text-xs text-neutral-500 font-medium">Потратьте еще 4 500 ₽ до конца года, чтобы получить кешбэк 10% на все услуги клиники.</p>
                </div>

                {/* Quick Actions */}
                <div className="grid grid-cols-2 gap-3">
                    <button className="flex flex-col items-center justify-center gap-2 p-4 bg-primary-50 text-primary-700 rounded-2xl hover:bg-primary-100 transition-colors border border-primary-100/50 active:scale-95">
                        <Gift size={24} />
                        <span className="text-sm font-bold">Акции</span>
                    </button>
                    <button className="flex flex-col items-center justify-center gap-2 p-4 bg-accent-blue-50 text-accent-blue-700 rounded-2xl hover:bg-accent-blue-100 transition-colors border border-accent-blue-100/50 active:scale-95">
                        <QrCode size={24} />
                        <span className="text-sm font-bold">Списать баллы</span>
                    </button>
                </div>

                {/* History */}
                <div>
                    <h3 className="text-lg font-bold text-neutral-900 mb-4 px-1">История операций</h3>
                    <div className="flex flex-col gap-3">
                        {transactions.map(t => (
                            <div key={t.id} className="flex items-center gap-4 bg-white p-4 rounded-2xl shadow-sm border border-neutral-100">
                                <div className={cn(
                                    "w-10 h-10 rounded-full flex items-center justify-center shrink-0 border",
                                    t.type === 'earn' ? "bg-success-50 text-success-600 border-success-100" : "bg-error-50 text-error-main border-error-100"
                                )}>
                                    {t.type === 'earn' ? <ArrowDownLeft size={20} /> : <ArrowUpRight size={20} />}
                                </div>
                                <div className="flex-1 min-w-0">
                                    <h4 className="font-bold text-neutral-900 leading-tight truncate">{t.title}</h4>
                                    <p className="text-xs text-neutral-500 mt-1">{t.date}</p>
                                </div>
                                <div className={cn(
                                    "font-black tracking-tight",
                                    t.type === 'earn' ? "text-success-600" : "text-neutral-900"
                                )}>
                                    {t.amount}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

            </main>
        </div>
    );
}
