'use client';

import { useAuth } from '../context/AuthContext';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

//==============================
//      Header Component
//==============================
// -->The structure was created by me. The tailwind classes were inserted using Codex

export default function Header() {
    // Authentication and navigation
    const { state, logout } = useAuth();
    const router = useRouter();

    // Logout handler
    function handleLogout() {
        logout();
        router.push('/login');
    }
    return (
        <header className="border-b border-market-line bg-market-canvas">
            <nav className="mx-auto w-full max-w-[82rem] px-4 sm:px-8 lg:px-12 flex min-h-17 flex-wrap items-center justify-between gap-x-5 gap-y-2 py-2" aria-label="Main navigation">
                <Link href="/" className="inline-flex min-h-11 items-center gap-2.5 font-market-display text-xl font-bold tracking-tight sm:text-2xl">
                    <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-market-olive text-base text-market-on-olive" aria-hidden="true">M</span>
                    MarketLens
                </Link>

                <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm font-medium sm:gap-x-6">
                    <Link href="/#catalog" className="inline-flex min-h-11 items-center gap-2 font-medium text-market-muted hover:text-market-ink">Catalog</Link>
                    {state.isAuthenticated ? (
                        <>
                            {state.user && <span className="text-sm text-market-muted">{state.user.username}</span>}
                            <button type="button" className="market-button market-button-secondary" onClick={handleLogout}>
                                Log out
                            </button>
                        </>
                    ) : (
                        <Link className="market-button market-button-secondary" href="/login">Sign in</Link>
                    )}
                </div>
            </nav>
        </header>
    );
}
