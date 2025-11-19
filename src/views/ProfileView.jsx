import React from 'react';
import { 
    User, 
    Mail, 
    BookOpen, 
    Zap, 
    Clock,
    Award
} from 'lucide-react';
import Card from '../components/Card';
import { courses, assignments } from '../data/mockData'; // Use mock data for stats

/**
 * Calculates estimated academic stats based on mock data.
 */
const calculateAcademicStats = () => {
    const totalCourses = courses.length;
    const completedCourses = courses.filter(c => c.progress === 100).length;
    const coursesInProgress = totalCourses - completedCourses;
    
    const completedAssignments = assignments.filter(a => a.status === 'Graded').length;
    const totalAssignments = assignments.length;
    
   
    const averageModules = courses.reduce((sum, c) => sum + c.modules, 0) / totalCourses;
    const remainingModules = courses
        .filter(c => c.progress < 100)
        .reduce((sum, c) => sum + (c.modules * (1 - c.progress / 100)), 0);

    const estimatedHoursRemaining = Math.round(remainingModules * 40);
    
    return {
        totalCourses,
        completedCourses,
        coursesInProgress,
        completedAssignments,
        totalAssignments,
        estimatedHoursRemaining
    };
};


/**
 * User Profile View Component
 */
export default function ProfileView() {
    
    // Mock User Data
    const user = {
        name: "Jane Doe (Student)",
        email: "jane.doe@edtechhub.edu",
        memberSince: "September 2024",
        currentLevel: "Advanced",
        profilePicture: "", 
    };

    const stats = calculateAcademicStats();

   
    const estimatedMonthsRemaining = Math.ceil(stats.estimatedHoursRemaining / 32); 

    return (
        <div className="space-y-8 p-8 lg:p-10 flex-grow">
            <h1 className="text-3xl font-bold text-white border-b border-gray-700 pb-3">My Profile & Academic Overview</h1>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                
                {/* --- 1. User Info Card --- */}
                <Card className="lg:col-span-1 flex flex-col items-center text-center bg-gray-800 border-violet-500/50">
                    <div className="w-24 h-24 rounded-full bg-violet-600 flex items-center justify-center mb-4 text-white text-4xl font-bold">
                        JD 
                    </div>
                    {user.profilePicture}
                    <h2 className="text-2xl font-bold text-white mt-2">{user.name}</h2>
                    <p className="text-gray-400 flex items-center text-sm mt-1">
                        <Mail className="w-4 h-4 mr-2 text-violet-400" /> {user.email}
                    </p>
                    <div className="mt-4 pt-4 border-t border-gray-700 w-full">
                        <p className="text-sm text-gray-500">Member Since: {user.memberSince}</p>
                        <span className="inline-flex items-center mt-2 px-3 py-1 text-xs font-medium rounded-full bg-teal-500/20 text-teal-300">
                            <Zap className="w-3 h-3 mr-1" /> Level: {user.currentLevel}
                        </span>
                    </div>
                </Card>

                {/* --- 2. Academic Stats Grid --- */}
                <div className="lg:col-span-2 grid grid-cols-2 gap-6">
                    <Card className="bg-blue-800/20 border-blue-500/50">
                        <h3 className="text-xl font-medium text-blue-300 flex items-center"><BookOpen className="w-5 h-5 mr-2" /> Completed Courses</h3>
                        <p className="text-4xl font-extrabold text-white mt-2">{stats.completedCourses} / {stats.totalCourses}</p>
                        <p className="text-sm text-blue-200 mt-1">Total Enrolled Courses</p>
                    </Card>
                    <Card className="bg-red-800/20 border-red-500/50">
                        <h3 className="text-xl font-medium text-red-300 flex items-center"><Award className="w-5 h-5 mr-2" /> Graded Assignments</h3>
                        <p className="text-4xl font-extrabold text-white mt-2">{stats.completedAssignments} / {stats.totalAssignments}</p>
                        <p className="text-sm text-red-200 mt-1">Total Assignments Submitted</p>
                    </Card>
                    <Card className="bg-green-800/20 border-green-500/50">
                        <h3 className="text-xl font-medium text-green-300 flex items-center"><Clock className="w-5 h-5 mr-2" /> Est. Completion Time</h3>
                        <p className="text-4xl font-extrabold text-white mt-2">~{estimatedMonthsRemaining}</p>
                        <p className="text-sm text-green-200 mt-1">Months remaining for active courses</p>
                    </Card>
                    <Card className="bg-amber-800/20 border-amber-500/50">
                        <h3 className="text-xl font-medium text-amber-300 flex items-center"><Zap className="w-5 h-5 mr-2" /> Active Course Load</h3>
                        <p className="text-4xl font-extrabold text-white mt-2">{stats.coursesInProgress}</p>
                        <p className="text-sm text-amber-200 mt-1">Courses currently in progress</p>
                    </Card>
                </div>
            </div>

            {/* --- 3. Mock Settings Form (To show edit functionality) --- */}
            <h2 className="text-2xl font-bold text-white pt-4 pb-2 border-b border-gray-700">Account Preferences</h2>
            <Card className="bg-gray-800 space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                        <label htmlFor="name" className="block text-sm font-medium text-gray-300 mb-1">Full Name</label>
                        <input
                            type="text"
                            id="name"
                            defaultValue={user.name.split(' (')[0]}
                            className="w-full px-4 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white focus:ring-violet-500 focus:border-violet-500"
                        />
                    </div>
                    <div>
                        <label htmlFor="timezone" className="block text-sm font-medium text-gray-300 mb-1">Timezone Preference</label>
                        <select
                            id="timezone"
                            className="w-full px-4 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white focus:ring-violet-500 focus:border-violet-500"
                        >
                            <option>IST (Asia/Kolkata) - Current</option>
                            <option>EST (America/New_York)</option>
                            <option>CET (Europe/Paris)</option>
                        </select>
                    </div>
                </div>
                <button className="bg-violet-600 hover:bg-violet-700 text-white font-semibold py-2 px-6 rounded-lg transition duration-300">
                    Save Changes
                </button>
            </Card>
        </div>
    );
}