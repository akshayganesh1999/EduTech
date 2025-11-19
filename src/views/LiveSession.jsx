import React, { useState, useEffect } from 'react';
import { Clock, Video, Play, BookOpen, User } from 'lucide-react';
import Card from '../components/Card';
import StatusBadge from '../components/StatusBadge';

/**
 * LiveSession Component (The original complex component)
 */
export default function LiveSession({ sessions }) {

    const initialSession = sessions.length > 0 ? sessions.find(s => s.status === 'Live') || sessions[0] : null;

    const [selectedSession, setSelectedSession] = useState(initialSession);
    const [activeTab, setActiveTab] = useState('upcoming'); // 'upcoming', 'history'

    const filteredSessions = sessions.filter(s =>
        activeTab === 'upcoming' ? s.status !== 'Completed' : s.status === 'Completed'
    );

    useEffect(() => {
        // Ensure a session is selected when tabs change and the list isn't empty
        if (!selectedSession || !filteredSessions.find(s => s.id === selectedSession.id)) {
             setSelectedSession(filteredSessions[0] || null);
        }
    }, [activeTab, filteredSessions, selectedSession]);

    const SessionCard = ({ session }) => (
        <Card
            // Selected state now includes a background color for better visual feedback
            className={`cursor-pointer transition duration-300 ${session.id === selectedSession?.id ? 'bg-gray-700 ring-2 ring-teal-400 border-teal-500' : 'hover:bg-gray-700'}`}
            onClick={() => setSelectedSession(session)}
        >
            <div className="flex justify-between items-start">
                <h3 className="text-lg font-semibold text-white">{session.title}</h3>
                <StatusBadge status={session.status} />
            </div>
            <p className="text-sm text-gray-400 mt-1 mb-3">{session.course}</p>
            <div className="flex items-center text-sm text-gray-300">
                <Clock className="w-4 h-4 mr-2 text-violet-400" />
                {session.time}
            </div>
        </Card>
    );

    return (
        <div className="space-y-6 flex-grow p-8 lg:p-10">
            <h1 className="text-3xl font-bold text-white border-b border-gray-700 pb-3">Virtual Classroom & Live Sessions</h1>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 h-[calc(100vh-180px)]">

                {/* Live Video / Interface (Simulated) */}
                <Card className="lg:col-span-2 p-0 overflow-hidden flex flex-col">
                    <div className="relative flex-grow bg-gray-900 flex flex-col justify-between">
                        <div className="p-4 bg-gray-900/90 backdrop-blur-sm">
                            <p className="text-xl font-bold text-white">{selectedSession?.title || 'No Session Selected'}</p>
                            <p className="text-sm text-gray-400">{selectedSession?.course || ''}</p>
                        </div>

                        {/* Main Video/Whiteboard Area */}
                        <div className="flex-grow flex items-center justify-center">
                            <div className="text-center">
                                <Video className="w-12 h-12 mx-auto text-violet-400 mb-4" />
                                <p className="text-xl font-medium text-gray-300 mb-6">
                                    {selectedSession?.status === 'Live' ? 'LIVE NOW: Click to Join' : 'Session Preview / Countdown'}
                                </p>
                                <button
                                    className="mt-4 bg-teal-500 hover:bg-teal-600 text-gray-900 font-semibold py-3 px-8 rounded-full transition duration-200 text-lg shadow-xl shadow-teal-500/30 disabled:opacity-50"
                                    disabled={!selectedSession}
                                >
                                    {selectedSession?.status === 'Live' ? 'Join Virtual Classroom' : 'Notify Me'}
                                </button>
                            </div>
                        </div>

                        {/* Mock Controls */}
                        <div className="p-3 bg-gray-900/90 backdrop-blur-sm flex justify-center space-x-4 text-white border-t border-gray-700">
                            <button className="p-2 bg-gray-700 rounded-full hover:bg-gray-600"><Video className="w-5 h-5" /></button>
                            <button className="p-2 bg-gray-700 rounded-full hover:bg-gray-600"><BookOpen className="w-5 h-5" /></button>
                            <button className="p-2 bg-gray-700 rounded-full hover:bg-gray-600"><User className="w-5 h-5" /></button>
                        </div>
                    </div>
                </Card>

                {/* Session List */}
                <div className="flex flex-col h-full">
                    <div className="flex space-x-4 mb-4 border-b border-gray-700">
                        <button
                            onClick={() => setActiveTab('upcoming')}
                            className={`pb-2 text-sm font-medium ${activeTab === 'upcoming' ? 'text-teal-400 border-b-2 border-teal-400' : 'text-gray-400 hover:text-white'}`}
                        >
                            Upcoming Sessions
                        </button>
                        <button
                            onClick={() => setActiveTab('history')}
                            className={`pb-2 text-sm font-medium ${activeTab === 'history' ? 'text-teal-400 border-b-2 border-teal-400' : 'text-gray-400 hover:text-white'}`}
                        >
                            Past Recordings
                        </button>
                    </div>
                    <div className="space-y-4 overflow-y-auto pr-2 flex-grow custom-scrollbar">
                        {filteredSessions.map(session => (
                            <SessionCard key={session.id} session={session} />
                        ))}
                        {filteredSessions.length === 0 && (
                            <p className="text-gray-500 pt-10 text-center">No {activeTab} sessions found.</p>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}