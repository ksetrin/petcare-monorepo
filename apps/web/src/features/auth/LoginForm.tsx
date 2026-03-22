import React, { useState } from 'react';
import { useAuthStore } from '@petcare/core';

export const LoginForm = () => {
    const [email, setEmail] = useState('test@test.com');
    const [password, setPassword] = useState('123123');

    const { user, isLoading, error, login, logout, clearError } = useAuthStore();

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        await login(email, password);
    };

    if (user) {
        return (
            <div style={{ padding: 20, border: '1px solid #ccc', borderRadius: 8 }}>
                <h2>Привет, {user.name}!</h2>
                <p>Email: {user.email}</p>
                <button onClick={logout}>Выйти</button>
            </div>
        );
    }

    // Иначе — форму авторизации
    return (
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', width: 300, gap: 10 }}>
            <h2>Вход в PetCare</h2>

            {error && (
                <div style={{ color: 'red', fontSize: '14px' }}>
                    {error} <span style={{cursor: 'pointer'}} onClick={clearError}>✖</span>
                </div>
            )}

            <input
                type="email"
                placeholder="Email (test@test.com)"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                disabled={isLoading}
            />
            <input
                type="password"
                placeholder="Пароль (123123)"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                disabled={isLoading}
            />

            <button type="submit" disabled={isLoading ||!email ||!password}>
                {isLoading? 'Загрузка...' : 'Войти'}
            </button>
        </form>
    );
};
