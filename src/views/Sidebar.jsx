import React from 'react';
import { 
    LayoutDashboard, BookOpen, Video, FileText, User, Settings, LogOut
} from 'lucide-react';
import NavItem from '../components/NavItem';

/**
 * Sidebar Component with Navigation.
 */
export default function Sidebar({ view, setView, onLogout }) {
    return (
        <div className="w-64 bg-gray-900 shadow-2xl p-6 flex flex-col flex-shrink-0 h-full">
            <div className="text-3xl font-black text-teal-400 mb-10 tracking-wider">
                EdTech <span className="text-violet-400">Hub</span>
            </div>

            <nav className="flex-grow space-y-2">
                <NavItem icon={LayoutDashboard} label="Dashboard" targetView="dashboard" currentView={view} setView={setView} />
                <NavItem icon={BookOpen} label="My Courses" targetView="courses" currentView={view} setView={setView} />
                <NavItem icon={Video} label="Live Sessions" targetView="live" currentView={view} setView={setView} />
                <NavItem icon={FileText} label="Assignments" targetView="assignments" currentView={view} setView={setView} />
            </nav>

            <div className="mt-8 pt-6 border-t border-gray-700 space-y-2">
                <NavItem icon={User} label="Profile" targetView="profile" currentView={view} setView={setView} />
                <NavItem icon={Settings} label="Settings" targetView="settings" currentView={view} setView={setView} />
                <NavItem 
                    icon={LogOut} 
                    label="Sign Out" 
                    onClick={onLogout} 
                    isDestructive={true} 
                />
            </div>
        </div>
    );
}