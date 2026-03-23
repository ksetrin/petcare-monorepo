import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronLeft, Syringe, Pill, FileText, Check, Scissors } from 'lucide-react';
import { Button } from '../shared/ui/Button';
import { Input } from '../shared/ui/Input';
import { Label } from '../shared/ui/Label';
import { Textarea } from '../shared/ui/Textarea';
import { Tabs } from '../shared/ui/Tabs';

export function AddEventPage() {
    const navigate = useNavigate();
    const [eventType, setEventType] = useState('Вакцина');
    
    const [form, setForm] = useState({
        title: '',
        date: new Date().toISOString().split('T')[0],
        clinic: '',
        notes: ''
    });

    const handleSave = () => {
        // mock save
        navigate(-1);
    };

    return (
        <div className="flex flex-col min-h-screen bg-neutral-50 pb-20 animate-in fade-in slide-in-from-bottom-4 duration-500">
            {/* Header */}
            <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-xl border-b border-neutral-100 px-4 py-4 flex items-center shadow-sm">
                <button 
                    onClick={() => navigate(-1)}
                    className="w-10 h-10 flex items-center justify-center bg-neutral-100 text-neutral-600 rounded-full hover:bg-neutral-200 transition-colors"
                >
                    <ChevronLeft size={24} />
                </button>
                <div className="flex-1 text-center pr-10">
                    <h1 className="text-lg font-bold text-neutral-900 leading-tight">Добавить событие</h1>
                </div>
            </header>

            <main className="flex-1 px-4 py-6 md:px-8 max-w-2xl mx-auto w-full flex flex-col gap-8">
                {/* Event Type Selection */}
                <div className="space-y-4">
                    <Label>Тип события</Label>
                    <div className="bg-white rounded-3xl p-2 border border-neutral-200 shadow-sm flex flex-col gap-2">
                        <TypeOption 
                            icon={<Syringe size={20} />} 
                            label="Вакцина" 
                            desc="Ежегодные прививки" 
                            color="text-accent-purple-600 bg-accent-purple-50"
                            active={eventType === 'Вакцина'} 
                            onClick={() => setEventType('Вакцина')} 
                        />
                        <TypeOption 
                            icon={<Pill size={20} />} 
                            label="Препарат" 
                            desc="Глистогонное, таблетки от клещей" 
                            color="text-accent-orange-600 bg-accent-orange-50"
                            active={eventType === 'Препарат'} 
                            onClick={() => setEventType('Препарат')} 
                        />
                        <TypeOption 
                            icon={<Scissors size={20} />} 
                            label="Процедура" 
                            desc="Груминг, чистка зубов, стрижка когтей" 
                            color="text-accent-blue-600 bg-accent-blue-50"
                            active={eventType === 'Процедура'} 
                            onClick={() => setEventType('Процедура')} 
                        />
                        <TypeOption 
                            icon={<FileText size={20} />} 
                            label="Заметка" 
                            desc="Визит к врачу, симптомы" 
                            color="text-neutral-600 bg-neutral-100"
                            active={eventType === 'Заметка'} 
                            onClick={() => setEventType('Заметка')} 
                        />
                    </div>
                </div>

                {/* Form Fields */}
                <div className="space-y-5">
                    <div className="space-y-1.5">
                        <Label>Название *</Label>
                        <Input 
                            placeholder={eventType === 'Вакцина' ? "Например: Каниген DHA2PPi" : "Название..."}
                            value={form.title}
                            onChange={e => setForm({...form, title: e.target.value})}
                        />
                    </div>
                    
                    <div className="space-y-1.5">
                        <Label>Дата проведения</Label>
                        <Input 
                            type="date"
                            value={form.date}
                            onChange={e => setForm({...form, date: e.target.value})}
                        />
                    </div>

                    {eventType !== 'Заметка' && (
                        <div className="space-y-1.5">
                            <Label>Где проводилось (Клиника / Дом)</Label>
                            <Input 
                                placeholder="Например: Ветклиника Белый Клык"
                                value={form.clinic}
                                onChange={e => setForm({...form, clinic: e.target.value})}
                            />
                        </div>
                    )}

                    <div className="space-y-1.5">
                        <Label>Дополнительные примечания</Label>
                        <Textarea 
                            placeholder="Наблюдения, реакция, рекомендации врача..."
                            value={form.notes}
                            onChange={e => setForm({...form, notes: e.target.value})}
                        />
                    </div>
                </div>

                <Button className="w-full mt-2 h-14 text-lg bg-primary-600 hover:bg-primary-700 shadow-lg shadow-primary-600/20" onClick={handleSave} disabled={!form.title.trim()}>
                    <Check className="mr-2" size={24} /> Сохранить в Журнал
                </Button>
            </main>
        </div>
    );
}

function TypeOption({ icon, label, desc, active, color, onClick }: any) {
    return (
        <label onClick={onClick} className={`flex items-center gap-4 p-3 rounded-2xl cursor-pointer transition-colors border-2 ${active ? 'border-primary-500 bg-primary-50/50' : 'border-transparent hover:bg-neutral-50 text-neutral-500'}`}>
            <div className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 ${active ? color : 'bg-neutral-100'}`}>
                {icon}
            </div>
            <div className="flex-1">
                <div className={`font-bold ${active ? 'text-primary-900' : 'text-neutral-700'}`}>{label}</div>
                <div className="text-xs text-neutral-400 mt-0.5">{desc}</div>
            </div>
            <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${active ? 'border-primary-500' : 'border-neutral-300'}`}>
                {active && <div className="w-3 h-3 bg-primary-500 rounded-full" />}
            </div>
        </label>
    );
}
