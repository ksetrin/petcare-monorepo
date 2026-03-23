import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronLeft, Camera, Check, Cat, Dog, Rabbit, Activity } from 'lucide-react';
import { Button } from '../shared/ui/Button';
import { Input } from '../shared/ui/Input';
import { Label } from '../shared/ui/Label';
import { Textarea } from '../shared/ui/Textarea';
import { Autocomplete } from '../shared/ui/Autocomplete';
import { cn } from '../shared/lib/utils';

const DOG_BREEDS = ["Вельш-корги пемброк", "Лабрадор-ретривер", "Французский бульдог", "Немецкая овчарка", "Золотистый ретривер", "Шпиц", "Йоркширский терьер", "Пудель", "Такса", "Чихуахуа", "Джек-рассел-терьер", "Бигль", "Хаски", "Мопс", "Мальтипу", "Доберман", "Шиба-ину"];
const CAT_BREEDS = ["Мейн-кун", "Шотландская вислоухая", "Британская короткошерстная", "Абиссинская", "Бенгальская", "Сфинкс", "Сибирская", "Ориентальная", "Русская голубая", "Персидская"];

export function AddPetPage() {
    const navigate = useNavigate();
    const [step, setStep] = useState(1);
    
    // Form state (mocking real submit)
    const [form, setForm] = useState({
        type: 'dog',
        gender: 'male',
        name: '',
        breed: '',
        birthDate: '',
        chip: '',
        tattoo: '',
        clinicReg: '',
        bloodType: '',
        allergies: '',
        chronic: ''
    });

    const updateForm = (key: string, value: string) => {
        setForm(prev => ({ ...prev, [key]: value }));
    };

    const nextStep = () => setStep(s => Math.min(s + 1, 3));
    const prevStep = () => setStep(s => Math.max(s - 1, 1));
    const handleComplete = () => {
        // Mock save and redirect
        navigate('/');
    };

    // Derived states
    const canProceedStep1 = form.name.trim() !== '' && form.breed.trim() !== '' && form.birthDate !== '';

    return (
        <div className="flex flex-col min-h-screen bg-neutral-50 pb-20 animate-in fade-in duration-500">
            {/* Header */}
            <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-xl border-b border-neutral-200/50 px-4 py-4 flex items-center shadow-sm">
                <button 
                    onClick={() => step === 1 ? navigate(-1) : prevStep()}
                    className="w-10 h-10 flex items-center justify-center bg-neutral-100 text-neutral-600 rounded-full hover:bg-neutral-200 transition-colors"
                >
                    <ChevronLeft size={24} />
                </button>
                <div className="flex-1 text-center pr-10">
                    <h1 className="text-lg font-bold text-neutral-900 leading-tight">Добавить питомца</h1>
                    <p className="text-xs text-neutral-500 font-medium tracking-wide font-mono">ШАГ {step} ИЗ 3</p>
                </div>
            </header>

            {/* Progress Bar */}
            <div className="w-full h-1 bg-neutral-200">
                <div 
                    className="h-full bg-primary-500 transition-all duration-500 ease-out" 
                    style={{ width: `${(step / 3) * 100}%` }}
                ></div>
            </div>

            {/* Main Form Content */}
            <main className="flex-1 px-4 py-6 md:px-8 max-w-2xl mx-auto w-full flex flex-col gap-8">
                
                {/* --- MOCK: STEP 1 --- */}
                {step === 1 && (
                    <div className="animate-in slide-in-from-right-8 fade-in duration-500 flex flex-col gap-8">
                        {/* Avatar Upload */}
                        <div className="flex flex-col items-center">
                            <button onClick={() => alert("Загрузка фото из галереи")} className="relative w-28 h-28 rounded-full bg-primary-50 border-2 border-dashed border-primary-400 flex flex-col items-center justify-center text-primary-600 hover:bg-primary-100 transition-colors group overflow-hidden active:scale-95">
                                <Camera size={32} className="mb-1 opacity-70 group-hover:scale-110 transition-transform" />
                                <span className="text-[10px] font-bold uppercase tracking-wider opacity-70">Фото</span>
                            </button>
                        </div>

                        {/* Pet Type Selection */}
                        <div className="space-y-3">
                            <Label>Кого мы добавляем?</Label>
                            <div className="grid grid-cols-3 gap-3">
                                <RadioCard active={form.type === 'cat'} onClick={() => updateForm('type', 'cat')}>
                                    <div className="text-3xl mb-2">🐱</div> Кошка
                                </RadioCard>
                                <RadioCard active={form.type === 'dog'} onClick={() => updateForm('type', 'dog')}>
                                    <div className="text-3xl mb-2">🐶</div> Собака
                                </RadioCard>
                                <RadioCard active={form.type === 'other'} onClick={() => updateForm('type', 'other')}>
                                    <Rabbit size={28} className="mb-3 text-neutral-400" /> Другое
                                </RadioCard>
                            </div>
                        </div>

                        {/* Basic Fields */}
                        <div className="space-y-4">
                            <div className="space-y-1.5">
                                <Label>Кличка *</Label>
                                <Input 
                                    placeholder="Например: Арчи" 
                                    value={form.name} 
                                    onChange={(e) => updateForm('name', e.target.value)} 
                                />
                            </div>
                            
                            <div className="space-y-1.5">
                                <Label>Пол *</Label>
                                <div className="grid grid-cols-2 gap-3">
                                    <RadioCard compact active={form.gender === 'male'} onClick={() => updateForm('gender', 'male')}>Самец</RadioCard>
                                    <RadioCard compact active={form.gender === 'female'} onClick={() => updateForm('gender', 'female')}>Самка</RadioCard>
                                </div>
                            </div>

                            <div className="space-y-1.5 relative z-40">
                                <Label>Порода *</Label>
                                <Autocomplete 
                                    placeholder={form.type === 'cat' ? "Начните вводить породу кошки..." : "Начните вводить породу собаки..."}
                                    value={form.breed} 
                                    onChange={(v) => updateForm('breed', v)} 
                                    options={form.type === 'cat' ? CAT_BREEDS : (form.type === 'dog' ? DOG_BREEDS : [...DOG_BREEDS, ...CAT_BREEDS])}
                                />
                            </div>

                            <div className="space-y-1.5">
                                <Label>Дата рождения *</Label>
                                <Input 
                                    type="date"
                                    value={form.birthDate} 
                                    onChange={(e) => updateForm('birthDate', e.target.value)} 
                                />
                            </div>
                        </div>
                        
                        <Button className="w-full mt-4 h-14 text-lg" onClick={nextStep} disabled={!canProceedStep1}>
                            Продолжить
                        </Button>
                    </div>
                )}

                {/* --- MOCK: STEP 2 --- */}
                {step === 2 && (
                    <div className="animate-in slide-in-from-right-8 fade-in duration-500 flex flex-col gap-8">
                        <div>
                            <h2 className="text-2xl font-black text-neutral-900 tracking-tight mb-2">Идентификаторы</h2>
                            <p className="text-neutral-500 text-sm">Эти данные помогут клиникам быстрее находить карту питомца в базе, а также необходимы для перелетов.</p>
                        </div>

                        <div className="space-y-5 bg-white p-5 rounded-3xl shadow-soft border border-neutral-100">
                            <div className="space-y-1.5">
                                <Label>Номер микрочипа</Label>
                                <Input 
                                    placeholder="15-значный код (например: 64309...)" 
                                    value={form.chip} 
                                    onChange={(e) => updateForm('chip', e.target.value)} 
                                />
                            </div>
                            <div className="space-y-1.5">
                                <Label>Номер клейма (тату)</Label>
                                <Input 
                                    placeholder="Буквы и цифры клейма" 
                                    value={form.tattoo} 
                                    onChange={(e) => updateForm('tattoo', e.target.value)} 
                                />
                            </div>
                            <div className="space-y-1.5">
                                <Label>Регистрационный номер в клинике</Label>
                                <Input 
                                    placeholder="Узнайте в регистратуре" 
                                    value={form.clinicReg} 
                                    onChange={(e) => updateForm('clinicReg', e.target.value)} 
                                />
                            </div>
                        </div>

                        <div className="flex gap-3 mt-4">
                            <Button variant="outline" className="flex-1 h-14" onClick={nextStep}>
                                Пропустить
                            </Button>
                            <Button className="flex-[2] h-14 text-lg" onClick={nextStep}>
                                Далее
                            </Button>
                        </div>
                    </div>
                )}

                {/* --- MOCK: STEP 3 --- */}
                {step === 3 && (
                    <div className="animate-in slide-in-from-right-8 fade-in duration-500 flex flex-col gap-8">
                        <div>
                            <h2 className="text-2xl font-black text-neutral-900 tracking-tight mb-2 flex items-center gap-2">
                                <Activity className="text-error-main" /> Медицина
                            </h2>
                            <p className="text-neutral-500 text-sm">Укажите критически важную информацию. Она будет выводиться на главном экране питомца на случай экстренных ситуаций.</p>
                        </div>

                        <div className="space-y-5">
                            <div className="space-y-1.5">
                                <Label>Группа крови (если известна)</Label>
                                <Input 
                                    placeholder="Например: DEA 1.1" 
                                    value={form.bloodType} 
                                    onChange={(e) => updateForm('bloodType', e.target.value)} 
                                />
                            </div>

                            <div className="space-y-1.5">
                                <Label className="flex items-center gap-2">
                                    <span className="w-2 h-2 rounded-full bg-error-400 block"></span>
                                    Аллергии и непереносимость
                                </Label>
                                <Textarea 
                                    placeholder="На пищевые продукты, препараты, вакцины..." 
                                    value={form.allergies} 
                                    onChange={(e) => updateForm('allergies', e.target.value)} 
                                />
                            </div>

                            <div className="space-y-1.5">
                                <Label className="flex items-center gap-2">
                                    <span className="w-2 h-2 rounded-full bg-accent-accent-orange-400 block"></span>
                                    Хронические диагнозы
                                </Label>
                                <Textarea 
                                    placeholder="Например: Почечная недостаточность 1 стадии..." 
                                    value={form.chronic} 
                                    onChange={(e) => updateForm('chronic', e.target.value)} 
                                />
                            </div>
                        </div>

                        <Button className="w-full mt-4 h-14 text-lg shadow-soft" onClick={handleComplete}>
                            <Check className="mr-2" size={24} /> Завершить и сохранить
                        </Button>
                    </div>
                )}
            </main>
        </div>
    );
}

// Inline reusable UI block for the wizard steps
function RadioCard({ children, active, compact, onClick }: { children: React.ReactNode, active: boolean, compact?: boolean, onClick: () => void }) {
    return (
        <button 
            onClick={onClick}
            className={cn(
                "flex flex-col items-center justify-center rounded-2xl border-2 transition-all active:scale-95",
                compact ? "h-12 flex-row gap-2 font-bold px-4 text-sm" : "h-28 font-semibold text-sm",
                active 
                    ? "border-primary-500 bg-primary-50 text-primary-700 shadow-[0_0_0_2px_rgba(47,185,121,0.2)]" 
                    : "border-neutral-200 bg-white text-neutral-500 hover:border-neutral-300 hover:bg-neutral-50"
            )}
        >
            {children}
        </button>
    );
}
