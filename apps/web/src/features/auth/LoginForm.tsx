import React, { useState } from 'react';
import { useAuth, useAuthActions } from '@petcare/core';
import { Button } from '../../shared/ui/Button';
import { Input } from '../../shared/ui/Input';

export const LoginForm = () => {
    const [phone, setPhone] = useState('+79990000000');
    const [code, setCode] = useState('1234');

    const { isLoading, error } = useAuth();
    const { login, clearError } = useAuthActions();

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        await login(phone, code);
    };

    return (
        <form onSubmit={handleSubmit} className="flex flex-col gap-4 w-full">
            {error && (
                <div className="bg-error-50 text-error-main px-4 py-3 rounded-2xl text-sm flex justify-between items-center border border-error-100">
                    <span>{error}</span>
                    <button type="button" onClick={clearError} className="opacity-70 hover:opacity-100 font-bold p-1 text-lg leading-none">&times;</button>
                </div>
            )}

            <div className="space-y-1.5">
                <label className="text-xs font-bold text-neutral-500 ml-1 uppercase tracking-wider">Телефон</label>
                <Input
                    type="tel"
                    placeholder="+7 999 000-00-00"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    disabled={isLoading}
                    error={!!error}
                />
            </div>
            <div className="space-y-1.5">
                <label className="text-xs font-bold text-neutral-500 ml-1 uppercase tracking-wider">Код подтверждения</label>
                <Input
                    type="text"
                    placeholder="0000"
                    maxLength={4}
                    value={code}
                    onChange={(e) => setCode(e.target.value)}
                    disabled={isLoading}
                    error={!!error}
                />
            </div>

            <Button type="submit" disabled={isLoading || !phone || !code} isLoading={isLoading} className="mt-2 w-full">
                Войти в аккаунт
            </Button>
        </form>
    );
};
