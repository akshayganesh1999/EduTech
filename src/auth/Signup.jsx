import React, { useState } from 'react';
import { Zap } from 'lucide-react';
import Card from '../components/Card';

/**
 * Sign Up Page Component
 */
export default function SignUp({ setPage, setIsAuthenticated }) {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    const handleSignUp = (e) => {
        e.preventDefault();
        if (name && email && password) {
            // Simulate successful signup and immediate login
            setIsAuthenticated(true);
            setPage('dashboard');
        }
    };

    return (
        <div className="min-h-screen bg-gray-900 flex items-center justify-center p-4">
            <Card className="w-full max-w-md p-8 bg-gray-800 border border-teal-800/50">
                <h2 className="text-3xl font-bold text-white mb-2 text-center">Create Account</h2>
                <p className="text-gray-400 mb-8 text-center">Start your free trial today!</p>

                <form onSubmit={handleSignUp} className="space-y-6">
                    <div>
                        <label className="block text-sm font-medium text-gray-300 mb-1" htmlFor="name">Full Name</label>
                        <input
                            id="name"
                            type="text"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            required
                            className="w-full px-4 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white placeholder-gray-500 focus:ring-teal-500 focus:border-teal-500"
                            placeholder="Jane Doe"
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-300 mb-1" htmlFor="email">Email Address</label>
                        <input
                            id="email"
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                            className="w-full px-4 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white placeholder-gray-500 focus:ring-teal-500 focus:border-teal-500"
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
                            className="w-full px-4 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white placeholder-gray-500 focus:ring-teal-500 focus:border-teal-500"
                            placeholder="••••••••"
                        />
                    </div>

                    <button
                        type="submit"
                        className="w-full bg-teal-500 hover:bg-teal-600 text-gray-900 font-semibold py-2.5 rounded-lg transition duration-300 shadow-lg shadow-teal-500/30 flex items-center justify-center"
                    >
                        <Zap className="w-5 h-5 mr-2"/> Sign Up & Access
                    </button>
                </form>

                <p className="mt-6 text-sm text-gray-400 text-center">
                    Already have an account? 
                    <button 
                        onClick={() => setPage('login')}
                        className="text-violet-400 hover:text-violet-300 ml-1 font-medium"
                    >
                        Login here
                    </button>
                </p>
            </Card>
        </div>
    );
}