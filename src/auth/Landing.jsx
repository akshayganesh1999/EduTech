import React from 'react';
import { LogOut, Zap } from 'lucide-react';

/**
 * Landing Page Component
 */
export default function Landing({ setPage }) {
    return (
        <div className="min-h-screen bg-gray-900 flex flex-col items-center justify-center p-4 text-white">
            <header className="text-center mb-16">
                <h1 className="text-6xl font-black text-teal-400 mb-4 tracking-tight">
                    Learn Without Limits.
                </h1>
                <p className="text-xl text-gray-300 max-w-2xl mx-auto">
                    EdTech Hub provides live sessions, personalized learning paths, and robust assignment tracking to elevate your education.
                </p>
            </header>

            <div className="flex space-x-6">
                <button
                    onClick={() => setPage('login')}
                    className="flex items-center bg-violet-600 hover:bg-violet-700 text-white font-semibold py-3 px-8 rounded-full transition duration-300 text-lg shadow-lg shadow-violet-500/40"
                >
                    <LogOut className="w-5 h-5 mr-2 rotate-180"/> Login
                </button>
                <button
                    onClick={() => setPage('signup')}
                    className="flex items-center bg-teal-500 hover:bg-teal-600 text-gray-900 font-semibold py-3 px-8 rounded-full transition duration-300 text-lg shadow-lg shadow-teal-500/40"
                >
                    <Zap className="w-5 h-5 mr-2"/> Start Free Trial
                </button>
            </div>

            <footer className="mt-20 text-gray-500 text-sm">
                &copy; 2025 EdTech Hub. All rights reserved.
            </footer>
        </div>
    );
}