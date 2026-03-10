"use client";

import React, { createContext, useContext, useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import api from '@/lib/api';
import toast from 'react-hot-toast';

interface User {
    id: string;
    name: string;
    email: string;
    phone: string;
    role: 'buyer' | 'builder' | 'admin';
    status: string;
}

interface AuthContextType {
    user: User | null;
    loading: boolean;
    login: (data: any) => Promise<void>;
    register: (data: any) => Promise<void>;
    logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
    const [user, setUser] = useState<User | null>(null);
    const [loading, setLoading] = useState(true);
    const router = useRouter();

    useEffect(() => {
        const savedUser = localStorage.getItem('user');
        if (savedUser) {
            setUser(JSON.parse(savedUser));
        }
        setLoading(false);
    }, []);

    const login = async (data: any) => {
        try {
            const response = await api.post('/auth/login', data);
            const { access_token, user } = response.data;
            localStorage.setItem('user', JSON.stringify(user));
            localStorage.setItem('token', access_token);
            setUser(user);
            toast.success('Login successful');

            if (user.role === 'admin') router.push('/admin');
            else if (user.role === 'builder') router.push('/builder');
            else router.push('/buyer');
        } catch (error: any) {
            toast.error(error.response?.data?.message || 'Login failed');
            throw error;
        }
    };

    const register = async (data: any) => {
        try {
            const response = await api.post('/auth/register', data);
            const { access_token, user } = response.data;
            localStorage.setItem('user', JSON.stringify(user));
            localStorage.setItem('token', access_token);
            setUser(user);
            toast.success('Registration successful');

            if (user.status === 'PENDING') {
                router.push('/auth/pending');
            } else {
                router.push(user.role === 'builder' ? '/builder' : '/buyer');
            }
        } catch (error: any) {
            toast.error(error.response?.data?.message || 'Registration failed');
            throw error;
        }
    };

    const logout = () => {
        localStorage.removeItem('user');
        localStorage.removeItem('token');
        setUser(null);
        router.push('/');
    };

    return (
        <AuthContext.Provider value={{ user, loading, login, register, logout }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (!context) throw new Error('useAuth must be used within AuthProvider');
    return context;
};
