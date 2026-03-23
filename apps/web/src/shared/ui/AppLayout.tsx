import React from 'react';
import { Outlet, NavLink } from 'react-router-dom';
import { Home, Calendar, FileText, User } from 'lucide-react';
import { cn } from '../lib/utils';

export function AppLayout() {
    return (
        <div className="min-h-screen bg-[var(--color-background)] pb-20 md:pb-0 md:flex">
            {/* Desktop Sidebar */}
            <aside className="hidden md:flex flex-col w-64 border-r border-neutral-200 bg-white h-screen sticky top-0 px-4 py-6">
                <div className="font-bold text-2xl text-[var(--color-primary)] mb-8 px-4 flex items-center gap-2">
                    <span className="text-3xl">🐾</span> PetCare
                </div>
                <nav className="flex flex-col gap-2">
                    <NavItem to="/" icon={<Home size={20} />} label="Главная" />
                    <NavItem to="/calendar" icon={<Calendar size={20} />} label="Календарь" />
                    <NavItem to="/history" icon={<FileText size={20} />} label="История" />
                    <NavItem to="/profile" icon={<User size={20} />} label="Профиль" />
                </nav>
            </aside>

            {/* Main Content Area */}
            <main className="flex-1 w-full max-w-lg mx-auto md:max-w-4xl p-4 md:p-8">
                <Outlet />
            </main>

            {/* Mobile Bottom Navigation */}
            <nav className="fixed bottom-0 w-full bg-white/80 backdrop-blur-xl border-t border-neutral-200/60 flex justify-around py-2 pb-[env(safe-area-inset-bottom,0px)] md:hidden z-50 shadow-[0_-4px_24px_rgba(0,0,0,0.04)]">
                 <MobileTab to="/" icon={<Home size={24} strokeWidth={1.5} />} label="Главная" />
                 <MobileTab to="/calendar" icon={<Calendar size={24} strokeWidth={1.5} />} label="Календарь" />
                 <MobileTab to="/history" icon={<FileText size={24} strokeWidth={1.5} />} label="История" />
                 <MobileTab to="/profile" icon={<User size={24} strokeWidth={1.5} />} label="Профиль" />
            </nav>
        </div>
    );
}

function NavItem({ to, icon, label }: { to: string, icon: React.ReactNode, label: string }) {
    return (
        <NavLink 
            to={to} 
            className={({ isActive }) => cn(
                "flex items-center gap-3 px-4 py-3 rounded-2xl transition-all duration-200",
                isActive 
                    ? "bg-primary-50 text-primary-600 font-medium shadow-sm" 
                    : "text-neutral-500 hover:bg-neutral-50 hover:text-neutral-900"
            )}
        >
            {icon}
            <span>{label}</span>
        </NavLink>
    );
}

function MobileTab({ to, icon, label }: { to: string, icon: React.ReactNode, label: string }) {
    return (
        <NavLink 
            to={to} 
            className={({ isActive }) => cn(
                "flex flex-col items-center gap-1 min-w-[64px] transition-colors py-1",
                isActive ? "text-primary-600" : "text-neutral-400 hover:text-neutral-700"
            )}
        >
            {icon}
            <span className="text-[10px] font-medium tracking-tight">{label}</span>
        </NavLink>
    );
}
