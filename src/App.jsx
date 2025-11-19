import React, { useState, useEffect, useCallback } from 'react';
import Landing from './auth/Landing';
import Login from './auth/Login';
import SignUp from './auth/Signup';
import DashboardContent from './views/DashboardContent';

export default function App() {
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    
    const [page, setPage] = useState('landing'); 

    // Handle Logout Action
    const handleLogout = useCallback(() => {
        console.log('User signed out.'); 
        setIsAuthenticated(false);
        setPage('login');
    }, []);

    useEffect(() => {
        if (!isAuthenticated && (page === 'dashboard' || page === 'courses' || page === 'live' || page === 'assignments' || page === 'profile' || page === 'settings')) {
            setPage('login');
        } else if (isAuthenticated && (page === 'login' || page === 'signup' || page === 'landing')) {
             setPage('dashboard');
        }
    }, [isAuthenticated, page]);

    const renderPage = () => {
        if (!isAuthenticated) {
            switch (page) {
                case 'login':
                    return <Login setPage={setPage} setIsAuthenticated={setIsAuthenticated} />;
                case 'signup':
                    return <SignUp setPage={setPage} setIsAuthenticated={setIsAuthenticated} />;
                case 'landing':
                default:
                    return <Landing setPage={setPage} />;
            }
        } else {
            return <DashboardContent onLogout={handleLogout} />;
        }
    };

    return (
        <div className="font-sans min-h-screen">
            {renderPage()}
        </div>
    );
}