export interface User {
    id: string;
    name: string;
    phone?: string;
    email?: string;
    accessToken?: string;
}

export const loginApi = async (phone: string, code: string): Promise<User> => {
    const response = await fetch('http://localhost:3000/auth/login', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({ phone, code }),
    });

    if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.error || 'Неверный номер телефона или код подтверждения');
    }

    return response.json();
};
