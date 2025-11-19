// import React, { useState } from 'react';
// import { Menu, X } from 'lucide-react';
// import Sidebar from './Sidebar';
// // NEW IMPORT
// import DashboardView from './DashboardView'; 
// import PlaceholderView from './PlaceholderView';
// import CoursesView from './CoursesView';
// import LiveSession from './LiveSession';
// import AssignmentsView from './AssignmentView';

// // Import Mock Data
// import { courses, liveSessions, assignments } from '../data/mockData';

// /**
//  * DashboardContent Component (Authenticated, with Sidebar and Content Router)
//  */
// export default function DashboardContent({ onLogout }) {
//     // State for internal dashboard views
//     const [view, setView] = useState('dashboard');
//     const [isSidebarOpen, setIsSidebarOpen] = useState(false); // For mobile menu

//     const renderContent = () => {
//         switch (view) {
//             case 'dashboard':
//                 // RENDER NEW DASHBOARD VIEW WITH DATA
//                 return <DashboardView 
//                     courseData={courses}
//                     assignmentData={assignments}
//                     liveSessions={liveSessions}
//                 />; 
//             case 'courses':
//                 return <CoursesView courseData={courses} />;
//             case 'live':
//                 return <LiveSession sessions={liveSessions} />;
//             case 'assignments':
//                 return <AssignmentsView assignmentData={assignments} />;
//             case 'profile':
//                 return <PlaceholderView title="User Profile" />;
//             case 'settings':
//                 return <PlaceholderView title="Account Settings" />;
//             default:
//                 // Fallback now renders the actual Dashboard
//                 return <DashboardView 
//                     courseData={courses}
//                     assignmentData={assignments}
//                     liveSessions={liveSessions}
//                 />; 
//         }
//     };

//     return (
//         <div className="flex bg-gray-900 min-h-screen">
//             {/* Desktop Sidebar */}
//             <div className="hidden lg:block">
//                 <Sidebar view={view} setView={setView} onLogout={onLogout} />
//             </div>

//             {/* Mobile Sidebar/Menu */}
//             {/* ... (Mobile menu logic remains the same) ... */}
//             <div className={`fixed inset-0 z-40 lg:hidden ${isSidebarOpen ? 'block' : 'hidden'}`}>
//                 <div className="absolute inset-0 bg-gray-900/80 backdrop-blur-sm" onClick={() => setIsSidebarOpen(false)}></div>
//                 <div className="relative w-64 h-full bg-gray-900 flex flex-col">
//                     <Sidebar view={view} setView={(v) => { setView(v); setIsSidebarOpen(false); }} onLogout={onLogout} />
//                     <button 
//                         onClick={() => setIsSidebarOpen(false)}
//                         className="absolute top-4 right-4 text-white p-2 rounded-full hover:bg-gray-700/50"
//                     >
//                         <X className="w-6 h-6" />
//                     </button>
//                 </div>
//             </div>

//             {/* Main Content Area */}
//             <div className="flex-grow flex flex-col overflow-y-auto">
//                 {/* Header (Mobile Menu Button) */}
//                 <header className="lg:hidden p-4 bg-gray-900 border-b border-gray-700 flex justify-between items-center">
//                     <div className="text-xl font-black text-teal-400 tracking-wider">EdTech <span className="text-violet-400">Hub</span></div>
//                     <button 
//                         onClick={() => setIsSidebarOpen(true)}
//                         className="p-2 text-gray-300 rounded-lg hover:bg-gray-700"
//                     >
//                         <Menu className="w-6 h-6" />
//                     </button>
//                 </header>
                
//                 <main className="flex-grow">
//                     {renderContent()}
//                 </main>
//             </div>
//         </div>
//     );
// }


// src/views/DashboardContent.jsx (Updated)

import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import Sidebar from './Sidebar';
import DashboardView from './DashboardView'; 
import PlaceholderView from './PlaceholderView';
import CoursesView from './CoursesView';
import LiveSession from './LiveSession';
import AssignmentsView from './AssignmentView';
// NEW IMPORT
import ProfileView from './ProfileView'; 

// Import Mock Data
import { courses, liveSessions, assignments } from '../data/mockData';

/**
 * DashboardContent Component (Authenticated, with Sidebar and Content Router)
 */
export default function DashboardContent({ onLogout }) {
    // State for internal dashboard views
    const [view, setView] = useState('dashboard');
    const [isSidebarOpen, setIsSidebarOpen] = useState(false); // For mobile menu

    const renderContent = () => {
        switch (view) {
            case 'dashboard':
                return <DashboardView 
                    courseData={courses}
                    assignmentData={assignments}
                    liveSessions={liveSessions}
                />; 
            case 'courses':
                return <CoursesView courseData={courses} />;
            case 'live':
                return <LiveSession sessions={liveSessions} />;
            case 'assignments':
                return <AssignmentsView assignmentData={assignments} />;
            case 'profile':
                // RENDER NEW PROFILE VIEW
                return <ProfileView />;
            case 'settings':
                return <PlaceholderView title="Account Settings" />;
            default:
                return <DashboardView 
                    courseData={courses}
                    assignmentData={assignments}
                    liveSessions={liveSessions}
                />; 
        }
    };

    return (
        <div className="flex bg-gray-900 min-h-screen">
            {/* Desktop Sidebar */}
            <div className="hidden lg:block">
                <Sidebar view={view} setView={setView} onLogout={onLogout} />
            </div>

            {/* Mobile Sidebar/Menu */}
            {/* ... (Mobile menu logic remains the same) ... */}
            <div className={`fixed inset-0 z-40 lg:hidden ${isSidebarOpen ? 'block' : 'hidden'}`}>
                <div className="absolute inset-0 bg-gray-900/80 backdrop-blur-sm" onClick={() => setIsSidebarOpen(false)}></div>
                <div className="relative w-64 h-full bg-gray-900 flex flex-col">
                    <Sidebar view={view} setView={(v) => { setView(v); setIsSidebarOpen(false); }} onLogout={onLogout} />
                    <button 
                        onClick={() => setIsSidebarOpen(false)}
                        className="absolute top-4 right-4 text-white p-2 rounded-full hover:bg-gray-700/50"
                    >
                        <X className="w-6 h-6" />
                    </button>
                </div>
            </div>

            {/* Main Content Area */}
            <div className="flex-grow flex flex-col overflow-y-auto">
                {/* Header (Mobile Menu Button) */}
                <header className="lg:hidden p-4 bg-gray-900 border-b border-gray-700 flex justify-between items-center">
                    <div className="text-xl font-black text-teal-400 tracking-wider">EdTech <span className="text-violet-400">Hub</span></div>
                    <button 
                        onClick={() => setIsSidebarOpen(true)}
                        className="p-2 text-gray-300 rounded-lg hover:bg-gray-700"
                    >
                        <Menu className="w-6 h-6" />
                    </button>
                </header>
                
                <main className="flex-grow">
                    {renderContent()}
                </main>
            </div>
        </div>
    );
}