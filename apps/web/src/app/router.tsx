import React from 'react';
import { createBrowserRouter, Navigate } from 'react-router-dom';
import { LoginPage } from '../pages/LoginPage';
import { DashboardPage } from '../pages/DashboardPage';
import { CalendarPage } from '../pages/CalendarPage';
import { PetProfilePage } from '../pages/PetProfilePage';
import { AddPetPage } from '../pages/AddPetPage';
import { HistoryPage } from '../pages/HistoryPage';
import { AddEventPage } from '../pages/AddEventPage';
import { SettingsPage } from '../pages/SettingsPage';
import { ArchivePage } from '../pages/ArchivePage';
import { BookingPage } from '../pages/BookingPage';
import { LoyaltyPage } from '../pages/LoyaltyPage';
import { AppLayout } from '../shared/ui/AppLayout';
import { useAuthStore } from '@petcare/core';

const ProtectedRoute = ({ children }: { children: React.ReactNode }) => {
    const user = useAuthStore((state) => state.user);

    if (!user) {
        return <Navigate to="/login" replace />;
    }

    return <>{children}</>;
};

export const router = createBrowserRouter([
    {
        path: '/login',
        element: <LoginPage />
    },
    {
        path: '/add-pet',
        element: (
            <ProtectedRoute>
                <AddPetPage />
            </ProtectedRoute>
        )
    },
    {
        path: '/',
        element: (
            <ProtectedRoute>
                <AppLayout />
            </ProtectedRoute>
        ),
        children: [
            {
                index: true,
                element: <DashboardPage />
            },
            {
                path: 'history',
                element: <HistoryPage />
            },
            {
                path: 'settings',
                element: <SettingsPage />
            },
            {
                path: 'archive',
                element: <ArchivePage />
            },
            {
                path: 'booking',
                element: <BookingPage />
            },
            {
                path: 'loyalty',
                element: <LoyaltyPage />
            },
            {
                path: 'add-event',
                element: <AddEventPage />
            },
            {
                path: 'calendar',
                element: <CalendarPage />
            },
            {
                path: 'history',
                element: <div className="p-8 text-neutral-500 font-medium text-center bg-white m-4 rounded-3xl shadow-soft">История болезни (в разработке)</div>
            },
            {
                path: 'profile',
                element: <PetProfilePage />
            }
        ]
    }
]);
