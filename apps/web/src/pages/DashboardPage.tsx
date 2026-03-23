import { useAuthStore } from '@petcare/core';

export const DashboardPage = () => {
    const user = useAuthStore((state) => state.user);
    const { logout } = useAuthStore((state) => state.actions);

    return (
        <div style={{ padding: '50px' }}>
            <h1>Главная панель</h1>
            <p>Добро пожаловать, {user?.name}! Это твой дневник питомцев.</p>
            <button onClick={logout}>Выйти из аккаунта</button>
        </div>
    );
};
