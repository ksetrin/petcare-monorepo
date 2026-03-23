import React, { useState, useRef, useEffect } from 'react';
import { Phone, ChevronLeft } from 'lucide-react';
import { Button } from '../shared/ui/Button';
import { Input } from '../shared/ui/Input';
import { Label } from '../shared/ui/Label';
import { useAuthActions, useAuthStore } from '@petcare/core';
import { useNavigate } from 'react-router-dom';

export function LoginPage() {
    const { login, clearError } = useAuthActions();
    const user = useAuthStore(state => state.user);
    const authError = useAuthStore(state => state.error);
    const navigate = useNavigate();
    
    const [step, setStep] = useState<'phone' | 'otp'>('phone');
    const [phone, setPhone] = useState('+7');
    const [otp, setOtp] = useState(['', '', '', '']);
    const [isLoading, setIsLoading] = useState(false);
    
    // Auto-focus next OTP input
    const otpRefs = [useRef<HTMLInputElement>(null), useRef<HTMLInputElement>(null), useRef<HTMLInputElement>(null), useRef<HTMLInputElement>(null)];

    useEffect(() => {
        if (user) {
            navigate('/', { replace: true });
        }
    }, [user, navigate]);

    useEffect(() => {
        if (authError) {
            setIsLoading(false);
            console.error(authError);
            clearError();
        }
    }, [authError, clearError]);

    const handlePhoneSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (phone.length < 11) return;
        setIsLoading(true);
        setTimeout(() => {
            setIsLoading(false);
            setStep('otp');
            // Auto-focus first input after a tick
            setTimeout(() => otpRefs[0].current?.focus(), 50);
        }, 800);
    };

    const handleOtpChange = (index: number, value: string) => {
        if (!/^\d*$/.test(value)) return;
        
        const newOtp = [...otp];
        newOtp[index] = value;
        setOtp(newOtp);

        // Move target to next if value is filled
        if (value && index < 3) {
            otpRefs[index + 1].current?.focus();
        }
    };

    const handleOtpKeyDown = (index: number, e: React.KeyboardEvent<HTMLInputElement>) => {
        if (e.key === 'Backspace' && !otp[index] && index > 0) {
            otpRefs[index - 1].current?.focus();
        }
    };

    const handleOtpSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        const code = otp.join('');
        if (code.length === 4) {
            setIsLoading(true);
            try {
                // The mock API requires EXACTLY 'test@test.com' and '123123'
                await login('test@test.com', '123123'); 
            } catch (err) {
                setIsLoading(false);
            }
        }
    };

    return (
        <div className="flex flex-col min-h-screen bg-neutral-50 p-6 animate-in fade-in duration-500 justify-center">
            
            <div className="w-full max-w-sm mx-auto space-y-8">
                {/* Logo Area */}
                <div className="text-center space-y-2">
                    <div className="w-16 h-16 bg-primary-500 rounded-3xl mx-auto flex items-center justify-center transform -rotate-6 shadow-lg shadow-primary-500/30">
                        <span className="text-white text-3xl">🐾</span>
                    </div>
                    <h1 className="text-2xl font-black text-neutral-900 tracking-tight mt-6">
                        PetCare<span className="text-primary-500">.</span>
                    </h1>
                    <p className="text-neutral-500 text-sm font-medium">Экосистема заботы о любимцах</p>
                </div>

                {/* Main Card */}
                <div className="bg-white rounded-[2rem] p-6 sm:p-8 shadow-xl shadow-neutral-200/50 border border-neutral-100 relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-primary-100 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 opacity-50"></div>
                    
                    {step === 'phone' ? (
                        <div className="animate-in fade-in slide-in-from-right-4 duration-300 relative z-10">
                            <h2 className="text-xl font-bold text-neutral-900 mb-6">Вход или регистрация</h2>
                            <form onSubmit={handlePhoneSubmit} className="space-y-6">
                                <div className="space-y-1.5">
                                    <Label htmlFor="phone">Номер телефона</Label>
                                    <div className="relative">
                                        <Phone className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400" size={18} />
                                        <Input 
                                            id="phone" 
                                            type="tel" 
                                            placeholder="+7 (999) 000-00-00" 
                                            className="pl-10 h-14 text-lg font-medium"
                                            value={phone}
                                            onChange={(e) => setPhone(e.target.value)}
                                            autoFocus
                                        />
                                    </div>
                                </div>

                                <Button type="submit" className="w-full h-14 text-lg font-bold shadow-soft" disabled={phone.length < 11 || isLoading}>
                                    {isLoading ? "Отправляем код..." : "Получить код"}
                                </Button>
                            </form>
                            <p className="text-center text-[10px] text-neutral-400 mt-6 leading-relaxed max-w-xs mx-auto">
                                Нажимая кнопку, вы соглашаетесь с условиями пользовательского соглашения
                            </p>
                        </div>
                    ) : (
                        <div className="animate-in fade-in slide-in-from-right-4 duration-300 relative z-10">
                            <button onClick={() => setStep('phone')} className="flex items-center text-sm font-bold text-neutral-400 hover:text-neutral-600 mb-6 transition-colors">
                                <ChevronLeft size={16} className="mr-1" /> Изменить номер
                            </button>
                            <h2 className="text-xl font-bold text-neutral-900 mb-1">Код из SMS</h2>
                            <p className="text-sm text-neutral-500 mb-6">Мы отправили 4-значный код на номер <span className="font-bold text-neutral-900">{phone}</span></p>
                            
                            <form onSubmit={handleOtpSubmit} className="space-y-8">
                                <div className="flex gap-3 justify-center">
                                    {otp.map((digit, idx) => (
                                        <input
                                            key={idx}
                                            ref={otpRefs[idx]}
                                            type="text"
                                            inputMode="numeric"
                                            maxLength={1}
                                            className="w-14 h-16 text-center text-3xl font-black bg-neutral-50 border border-neutral-200 rounded-2xl focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 outline-none transition-all placeholder:text-neutral-300"
                                            placeholder="•"
                                            value={digit}
                                            onChange={(e) => handleOtpChange(idx, e.target.value)}
                                            onKeyDown={(e) => handleOtpKeyDown(idx, e)}
                                        />
                                    ))}
                                </div>

                                <Button type="submit" className="w-full h-14 text-lg font-bold shadow-soft" disabled={otp.join('').length < 4 || isLoading}>
                                    {isLoading ? "Вход..." : "Подтвердить"}
                                </Button>
                            </form>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
