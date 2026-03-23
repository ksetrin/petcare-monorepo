import React, { useState } from 'react';
import { useAuth, useAuthActions } from '@petcare/core';
import { Button } from '../../shared/ui/Button';
import { Input } from '../../shared/ui/Input';

export const LoginForm = () => {
    const [email, setEmail] = useState('test@test.com');
    const [password, setPassword] = useState('123123');

    const { isLoading, error } = useAuth();
    const { login, clearError } = useAuthActions();

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        await login(email, password);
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
                <label className="text-xs font-bold text-neutral-500 ml-1 uppercase tracking-wider">Email</label>
                <Input
                    type="email"
                    placeholder="Введите email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    disabled={isLoading}
                    error={!!error}
                />
            </div>
            <div className="space-y-1.5">
                <label className="text-xs font-bold text-neutral-500 ml-1 uppercase tracking-wider">Пароль</label>
                <Input
                    type="password"
                    placeholder="Ваш пароль"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    disabled={isLoading}
                    error={!!error}
                />
            </div>

            <Button type="submit" disabled={isLoading || !email || !password} isLoading={isLoading} className="mt-2 w-full">
                Войти в аккаунт
            </Button>
        </form>
    );
};
