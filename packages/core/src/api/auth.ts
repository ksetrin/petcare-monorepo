export interface User {
    id: string;
    name: string;
    email: string;
}

//todo rewrite mock to real request
export const loginApi = async (email: string, password: string): Promise<User> => {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (email === 'test@test.com' && password === '123123') {
                resolve({ id: '1', name: 'Пётр', email });
            } else {
                reject(new Error('Неверный email или пароль'));
            }
        }, 1000);
    });
};
