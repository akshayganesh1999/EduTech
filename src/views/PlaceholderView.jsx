import React from 'react';
import { Settings } from 'lucide-react';

/**
 * Placeholder Component for Dashboard/Profile/Settings
 */
export default function PlaceholderView({ title }) {
    return (
        <div className="flex flex-col items-center justify-center flex-grow p-10 text-center">
            <Settings className="w-16 h-16 text-violet-500 mb-4" />
            <h1 className="text-4xl font-extrabold text-white mb-2">{title}</h1>
            <p className="text-gray-400 text-lg">This section is currently under construction. Please check back later!</p>
        </div>
    );
}