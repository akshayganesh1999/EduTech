import React from 'react';

/**
 * Reusable Navigation Item for the Sidebar.
 */
export default function NavItem({ icon: Icon, label, targetView, currentView, setView, onClick, isDestructive = false }) {
    
    // Determine the action handler: use the specific onClick (for Logout) or the navigation function (for page views)
    const handler = onClick || (() => setView(targetView));
    
    // Determine the active state (treating 'dashboard' as default view for initial empty state)
    const isActive = (currentView === targetView || (targetView === 'dashboard' && currentView === ''));

    return (
        <button
            className={`flex items-center w-full px-4 py-3 rounded-xl transition duration-200 text-left 
            ${isDestructive
                ? 'text-red-400 hover:bg-gray-700/50'
                : isActive
                    ? 'bg-violet-700/50 text-white font-semibold shadow-inner shadow-violet-500/30'
                    : 'text-gray-300 hover:bg-gray-700/50 hover:text-white'
            }`}
            onClick={handler}
        >
            <Icon className="w-5 h-5 mr-3" />
            {label}
        </button>
    );
}