import React, { useState } from 'react';
import { Settings, Bone, Pill, ActivitySquare, LogOut, User as UserIcon } from 'lucide-react';
import { useAuthStore, useAuthActions } from '@petcare/core';
import { Button } from '../shared/ui/Button';
import { Modal } from '../shared/ui/Modal';
import { Input } from '../shared/ui/Input';
import { Label } from '../shared/ui/Label';

export function PetProfilePage() {
    const user = useAuthStore((state) => state.user);
    const { logout } = useAuthActions();
    const [isWeightModalOpen, setWeightModalOpen] = useState(false);
    const [weight, setWeight] = useState('12.5');

    return (
        <div className="flex flex-col gap-6 pb-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
            {/* User Profile Section (Moved from old login page) */}
            <div className="bg-white rounded-3xl p-5 shadow-soft border border-neutral-100/80 flex items-center justify-between mt-2">
                <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-full bg-primary-50 flex items-center justify-center text-primary-600 border border-primary-100">
                        <UserIcon size={24} strokeWidth={1.5} />
                    </div>
                    <div>
                        <h2 className="font-bold text-neutral-900">{user?.name || 'Владелец'}</h2>
                        <p className="text-xs text-neutral-500">{user?.email || 'Неизвестно'}</p>
                    </div>
                </div>
                <Button variant="ghost" size="icon" onClick={() => logout()} className="text-neutral-400 hover:text-error-main hover:bg-error-50 rounded-full">
                    <LogOut size={20} />
                </Button>
            </div>

            {/* Header / Avatar Section */}
            <div className="bg-white rounded-3xl p-6 shadow-soft border border-neutral-100/80 flex flex-col items-center">
                <div className="w-24 h-24 rounded-full bg-primary-100 flex items-center justify-center text-5xl mb-4 shadow-inner">
                    🐶
                </div>
                <h1 className="text-2xl font-bold text-neutral-900 tracking-tight">Арчи</h1>
                <p className="text-neutral-500 mt-1 font-medium">Вельш-корги пемброк</p>
                <div className="flex gap-2 mt-3">
                    <span className="bg-neutral-100 text-neutral-600 px-3 py-1 rounded-full text-xs font-bold tracking-wide">Кобель</span>
                    <span className="bg-neutral-100 text-neutral-600 px-3 py-1 rounded-full text-xs font-bold tracking-wide">Кастрирован</span>
                </div>
            </div>

            {/* Health Characteristics */}
            <div className="bg-accent-orange-50/50 border border-accent-orange-100 rounded-3xl p-5 shadow-soft flex items-start gap-4 animate-in zoom-in-95 duration-500 delay-100">
                <div className="w-10 h-10 rounded-full bg-accent-orange-100/50 flex items-center justify-center shrink-0 text-accent-orange-500">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/></svg>
                </div>
                <div>
                    <h3 className="font-bold text-neutral-800 uppercase tracking-wider text-[10px] mb-1">Особенности здоровья</h3>
                    <p className="font-medium text-neutral-600 text-sm leading-snug">Пищевая аллергия на курицу • Кровь DEA 1.1</p>
                </div>
            </div>

            {/* General Info */}
            <div className="grid grid-cols-2 gap-3">
                <InfoCard icon={<Bone size={20} className="text-accent-orange-500" />} label="Возраст" value="3 года" />
                <InfoCard icon={<ActivitySquare size={20} className="text-accent-blue-500" />} label="Вес" value={`${weight} кг`} onClick={() => setWeightModalOpen(true)} />
                <InfoCard icon={<Pill size={20} className="text-accent-purple-500" />} label="Чип" value="Да" />
                <div onClick={() => window.location.href = '/settings'} className="bg-neutral-50 rounded-2xl p-4 border border-neutral-100/50 flex flex-col items-center justify-center text-neutral-400 hover:bg-neutral-100 hover:text-neutral-600 transition-colors cursor-pointer shadow-soft active:scale-95">
                    <Settings size={20} className="mb-1" />
                    <span className="text-xs font-bold">Настройки</span>
                </div>
            </div>

            {/* Medical Info */}
            <div>
                <h2 className="text-lg font-bold text-neutral-900 mb-3 ml-1 tracking-tight">Медицинская карта</h2>
                <div className="bg-white rounded-3xl p-5 shadow-soft border border-neutral-100/80 space-y-4">
                    <div className="flex justify-between items-center border-b border-neutral-100 pb-3">
                        <span className="text-neutral-500 text-sm font-medium">Группа крови</span>
                        <span className="font-bold text-neutral-800">DEA 1.1</span>
                    </div>
                    <div className="flex justify-between items-center border-b border-neutral-100 pb-3">
                        <span className="text-neutral-500 text-sm font-medium">Хронические болезни</span>
                        <span className="font-bold text-neutral-800">Нет</span>
                    </div>
                    <div className="flex justify-between items-center">
                        <span className="text-neutral-500 text-sm font-medium">Аллергии</span>
                        <span className="font-bold text-error-main">Курица</span>
                    </div>
                </div>
            </div>

            {/* Edit Weight Modal */}
            <Modal
                isOpen={isWeightModalOpen}
                onClose={() => setWeightModalOpen(false)}
                title="Обновить вес"
                footer={<Button className="w-full" onClick={() => setWeightModalOpen(false)}>Сохранить</Button>}
            >
                <div className="space-y-3 py-2">
                    <Label>Текущий вес (кг)</Label>
                    <Input 
                        type="number" 
                        value={weight} 
                        onChange={(e) => setWeight(e.target.value)} 
                        placeholder="Например: 12.5"
                    />
                </div>
            </Modal>
        </div>
    );
}

function InfoCard({ icon, label, value, onClick }: { icon: React.ReactNode, label: string, value: string, onClick?: () => void }) {
    return (
        <div onClick={onClick} className="bg-white rounded-2xl p-4 shadow-soft border border-neutral-100/80 flex items-center gap-3 transition-colors hover:bg-neutral-50 cursor-pointer active:scale-95">
            <div className="w-10 h-10 rounded-xl bg-neutral-50 flex items-center justify-center shrink-0 border border-neutral-100">
                {icon}
            </div>
            <div>
                <p className="text-[11px] font-semibold text-neutral-400 uppercase tracking-wider">{label}</p>
                <p className="font-bold text-neutral-800">{value}</p>
            </div>
        </div>
    );
}
