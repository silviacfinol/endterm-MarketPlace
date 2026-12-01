'use client';

import { useAuth } from '../context/AuthContext';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

export default function Header() {
    const { state, logout } = useAuth();
    const router = useRouter();

    function handleLogout() {
        logout();
        router.push('/login');
    }
    return (
        <header className="bg-blue-600 text-white p-4 flex justify-between items-center shadow-md">
            <h1 className="text-xl font-bold">
                <Link href="/" className="hover:text-gray-300">
                    MarketPlace
                </Link>
            </h1>

            {state.isAuthenticated ? (
                <div>
                    Hola, {state.user?.username}!
                    <button onClick={handleLogout} className="ml-4 bg-red-500 hover:bg-red-700 text-white font-bold py-2 px-4 rounded">
                        Logout
                    </button>
                </div>
            ) : null}
            {!state.isAuthenticated && (
                <Link href="/login">Iniciar Sesión</Link>
            )}
        </header>
    );
}