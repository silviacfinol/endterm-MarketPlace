'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '../context/AuthContext';
import type { FormEvent } from 'react';
import type { LoginResponse } from '../context/AuthContext';
import { API_URL } from '../lib/api';

//==============================
// Interface for Login Response
//==============================

export default function LoginPage() {
    const [username, setUsername] = useState('');
    const [passwordInput, setPasswordInput] = useState('');
    const [loading, setLoading] = useState<boolean>(false);
    const [errorMessage, setErrorMessage] = useState<string>('');

    const { dispatch } = useAuth();
    const router = useRouter();

    //Event handler for form submission
    const handleLogin = async (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setErrorMessage('');
        setLoading(true);

        try {
            const response = await fetch(`${API_URL}/auth/login`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    username: username,
                    password: passwordInput,
                }),
            }); 

            if (response.status === 400 || response.status === 401) {
                throw new Error('Invalid username or password. Try again');
            } 

            if (!response.ok) {
                throw new Error('Unable to log in. Please try again.')

            }

            const data: LoginResponse = await response.json();
            // Obtain token DummyJSON
            const token = data.accessToken;

            if (!token) {
                throw new Error('Login response did not include an authentication token');
            }

            //dispatch the login success action to update the auth state
            dispatch ({
                type: 'LOGIN_SUCCESS',
                payload: {
                    user: {
                        id: data.id,
                        username: data.username,
                        email: data.email,
                        firstName: data.firstName,
                        lastName: data.lastName,
                        gender: data.gender,
                        image: data.image,
                    },
                    token: token,
                },
            });

            router.push('/');
        } catch (error: unknown) {
            if (error instanceof Error) {
                setErrorMessage(error.message);
            } else {
                setErrorMessage('Unknown error occurred during login');
            }
        } finally {
            setLoading(false);
        }
    };

    //render 
    return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 p-4">
        <div className="bg-white p-8 rounded shadow-md w-full max-w-md">
            <h1 className="text-2xl font-bold mb-6 text-blue-600 text-center">Login</h1>

            {errorMessage && (
                <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4 text-sm">
                    {errorMessage}
                </div>
            )}
            <form onSubmit={handleLogin} className="space-y-4">
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Username</label>
                    <input
                        type="text"
                        placeholder='Enter your username'
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                        required
                        className="w-full px-3 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-900"
                    />
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Password</label>
                    <input
                        type="password"
                        placeholder='Enter your password'
                        value={passwordInput}
                        onChange={(e) => setPasswordInput(e.target.value)}
                        required
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-900"
                    />
                </div>
                <button
                    type="submit"
                    disabled={loading}
                    className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded-md transition duration-200 disabled:opacity-50 cursor-pointer"
                >
                    {loading ? 'Logging in...' : 'Login'}
                </button>
            </form>
        </div>
    </div>
    );
}

