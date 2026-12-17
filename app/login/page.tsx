'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '../context/AuthContext';
import type { SubmitEvent } from 'react';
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
    const handleLogin = async (e: SubmitEvent<HTMLFormElement>) => {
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

            setUsername('');
            setPasswordInput('');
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
        <main className="mx-auto w-full max-w-md px-4 py-12 sm:py-20">
            <section className="rounded-2xl border border-market-line bg-market-surface p-5 sm:p-7" aria-labelledby="sign-in-title">
                <h1 className="mb-4 font-market-display text-2xl tracking-tight" id="sign-in-title">Sign in</h1>
                <form onSubmit={handleLogin} className="grid gap-4">
                    <label className="market-field">
                        Username
                        <input
                            type="text"
                            name="username"
                            autoComplete="username"
                            value={username}
                            onChange={e => setUsername(e.target.value)}
                            required
                        />
                    </label>
                    <label className="market-field">
                        Password
                        <input
                            type="password"
                            name="password"
                            autoComplete="current-password"
                            value={passwordInput}
                            onChange={e => setPasswordInput(e.target.value)}
                            required
                        />
                    </label>
                    <button className="market-button" type="submit" disabled={loading}>
                        {loading ? 'Signing in…' : 'Sign in'}
                    </button>
                </form>
                {errorMessage && <p className="market-status mt-4 border-market-clay/35 bg-market-clay-soft text-market-clay" role="alert">{errorMessage}</p>}
            </section>
        </main>
    );
}

