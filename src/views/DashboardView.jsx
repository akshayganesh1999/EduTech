import React from 'react';
import { 
    Clock, 
    BookOpen, 
    FileText, 
    Video, 
    CalendarCheck,
    BarChart3
} from 'lucide-react';
import Card from '../components/Card';
import StatusBadge from '../components/StatusBadge';

/**
 * Main Student Dashboard View Component.
 * Displays summaries of courses, assignments, and upcoming sessions.
 */
export default function DashboardView({ courseData, assignmentData, liveSessions }) {
    
    // Calculate key metrics
    const totalCourses = courseData.length;
    const coursesInProgress = courseData.filter(c => c.progress < 100).length;
    const pendingAssignments = assignmentData.filter(a => a.status === 'Pending').length;
    const upcomingSession = liveSessions.find(s => s.status === 'Upcoming');

    // Get the most recent assignments (e.g., top 3)
    const recentAssignments = assignmentData.slice(0, 3).filter(a => a.status === 'Pending' || a.status === 'Submitted');

    // Get the most active course (highest progress that isn't 100%)
    const activeCourse = courseData
        .filter(c => c.progress < 100)
        .sort((a, b) => b.progress - a.progress)[0];

    return (
        <div className="space-y-8 p-8 lg:p-10 flex-grow">
            <h1 className="text-3xl font-bold text-white border-b border-gray-700 pb-3">Hello, Jane Doe! 👋</h1>
            <p className="text-gray-400">Welcome back. Here's a summary of your academic progress.</p>

            {/* --- 1. Top Metrics Cards --- */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <Card className="bg-violet-800/20 border-violet-500/50">
                    <h2 className="text-3xl font-bold text-violet-300">{coursesInProgress}</h2>
                    <p className="text-sm text-violet-200 mt-1">Courses in Progress</p>
                    <BookOpen className="w-6 h-6 text-violet-500 mt-3" />
                </Card>
                <Card className="bg-amber-800/20 border-amber-500/50">
                    <h2 className="text-3xl font-bold text-amber-300">{pendingAssignments}</h2>
                    <p className="text-sm text-amber-200 mt-1">Pending Assignments</p>
                    <FileText className="w-6 h-6 text-amber-500 mt-3" />
                </Card>
                <Card className="bg-teal-800/20 border-teal-500/50">
                    <h2 className="text-3xl font-bold text-teal-300">3.8</h2>
                    <p className="text-sm text-teal-200 mt-1">Estimated GPA</p>
                    <BarChart3 className="w-6 h-6 text-teal-500 mt-3" />
                </Card>
                <Card className="bg-gray-800/50 border-gray-600/50">
                    <h2 className="text-3xl font-bold text-gray-300">{totalCourses}</h2>
                    <p className="text-sm text-gray-400 mt-1">Total Enrolled</p>
                    <CalendarCheck className="w-6 h-6 text-gray-500 mt-3" />
                </Card>
            </div>

            {/* --- 2. Focus Areas (Active Course & Upcoming Session) --- */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Active Course Card */}
                {activeCourse && (
                    <Card className="bg-gray-800 border-teal-600/50 hover:shadow-teal-500/10 transition duration-300">
                        <div className="flex items-center space-x-3 text-teal-400 mb-2">
                            <BookOpen className="w-5 h-5" />
                            <h3 className="text-lg font-semibold uppercase tracking-wider">Most Active Course</h3>
                        </div>
                        <h2 className="text-2xl font-bold text-white">{activeCourse.title}</h2>
                        <p className="text-gray-400 mt-1 mb-4">Next Lesson: {activeCourse.nextLesson}</p>

                        <div className="text-sm font-medium text-gray-300 mb-1">Progress: {activeCourse.progress}%</div>
                        <div className="w-full bg-gray-700 rounded-full h-2.5">
                            <div 
                                className="h-2.5 rounded-full bg-teal-500" 
                                style={{ width: `${activeCourse.progress}%` }}
                            />
                        </div>
                    </Card>
                )}

                {/* Upcoming Session Card */}
                {upcomingSession && (
                    <Card className="bg-gray-800 border-violet-600/50 hover:shadow-violet-500/10 transition duration-300">
                        <div className="flex items-center space-x-3 text-violet-400 mb-2">
                            <Video className="w-5 h-5" />
                            <h3 className="text-lg font-semibold uppercase tracking-wider">Next Live Session</h3>
                        </div>
                        <h2 className="text-2xl font-bold text-white">{upcomingSession.title}</h2>
                        <p className="text-gray-400 mt-1 mb-4">Course: {upcomingSession.course}</p>
                        <div className="flex items-center text-md font-medium text-violet-300">
                            <Clock className="w-5 h-5 mr-2" /> 
                            {upcomingSession.time}
                        </div>
                    </Card>
                )}
            </div>

            {/* --- 3. Recent Activity Table --- */}
            <h2 className="text-2xl font-bold text-white pt-4 pb-2">Recent Assignment Activity</h2>
            <div className="bg-gray-800 rounded-xl shadow-lg border border-gray-700 overflow-hidden">
                <table className="min-w-full text-left text-gray-300">
                    <thead className="bg-gray-700 text-sm uppercase">
                        <tr>
                            <th className="px-6 py-3">Assignment</th>
                            <th className="px-6 py-3">Course</th>
                            <th className="px-6 py-3">Status</th>
                        </tr>
                    </thead>
                    <tbody>
                        {recentAssignments.length > 0 ? (
                            recentAssignments.map(item => (
                                <tr key={item.id} className="border-b border-gray-700 hover:bg-gray-700/50 transition duration-150">
                                    <td className="px-6 py-4 font-medium text-white">{item.title}</td>
                                    <td className="px-6 py-4 text-sm text-gray-400">{item.course}</td>
                                    <td className="px-6 py-4"><StatusBadge status={item.status} /></td>
                                </tr>
                            ))
                        ) : (
                            <tr>
                                <td colSpan="3" className="px-6 py-8 text-center text-gray-500">
                                    No recent assignments found. Go enroll in a course!
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
}