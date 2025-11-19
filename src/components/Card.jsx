import React from 'react';

export default function Card({ children, className = '' }) {
    return (
        <div className={`bg-gray-800 p-6 rounded-xl shadow-lg border border-gray-700/50 transition-all duration-300 hover:shadow-xl ${className}`}>
            {children}
        </div>
    );
}