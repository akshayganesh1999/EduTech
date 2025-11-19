import React, { useState } from 'react';
import { LogOut } from 'lucide-react';
import Card from '../components/Card';

/**
 * Login Page Component
 */
export default function Login({ setPage, setIsAuthenticated }) {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    const handleLogin = (e) => {
        e.preventDefault();
        if (email && password) {
            // Simulate successful login
            setIsAuthenticated(true);
            setPage('dashboard');
        }
    };

    return (
        <div className="min-h-screen bg-gray-900 flex items-center justify-center p-4">
            <Card className="w-full max-w-md p-8 bg-gray-800 border border-violet-800/50">
                <h2 className="text-3xl font-bold text-white mb-2 text-center">Welcome Back</h2>
                <p className="text-gray-400 mb-8 text-center">Sign in to access your virtual classroom.</p>

                <form onSubmit={handleLogin} className="space-y-6">
                    <div>
                        <label className="block text-sm font-medium text-gray-300 mb-1" htmlFor="email">Email Address</label>
                        <input
                            id="email"
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                            className="w-full px-4 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white placeholder-gray-500 focus:ring-violet-500 focus:border-violet-500"
                            placeholder="you@example.com"
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-300 mb-1" htmlFor="password">Password</label>
                        <input
                            id="password"
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                            className="w-full px-4 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white placeholder-gray-500 focus:ring-violet-500 focus:border-violet-500"
                            placeholder="••••••••"
                        />
                    </div>

                    <button
                        type="submit"
                        className="w-full bg-violet-600 hover:bg-violet-700 text-white font-semibold py-2.5 rounded-lg transition duration-300 shadow-lg shadow-violet-500/30 flex items-center justify-center"
                    >
                        <LogOut className="w-5 h-5 mr-2 rotate-180"/> Login
                    </button>
                </form>

                <p className="mt-6 text-sm text-gray-400 text-center">
                    Don't have an account? 
                    <button 
                        onClick={() => setPage('signup')}
                        className="text-teal-400 hover:text-teal-300 ml-1 font-medium"
                    >
                        Sign up here
                    </button>
                </p>
            </Card>
        </div>
    );
}