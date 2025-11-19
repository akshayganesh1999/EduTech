import React from 'react';
import { ArrowRight, Calendar, TrendingUp } from 'lucide-react';
import Card from '../components/Card';
import StatusBadge from '../components/StatusBadge';

/**
 * Mock Component for Assignments View
 */
export default function AssignmentsView({ assignmentData }) {
    const pendingAssignments = assignmentData.filter(a => a.status === 'Pending');

    return (
        <div className="space-y-8 p-8 lg:p-10 flex-grow">
            <h1 className="text-3xl font-bold text-white border-b border-gray-700 pb-3">Assignments & Grades</h1>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <Card className="lg:col-span-1 bg-amber-800/20 border-amber-500/50">
                    <h2 className="text-2xl font-bold text-amber-300">{pendingAssignments.length}</h2>
                    <p className="text-sm text-amber-200 mt-1">Pending Submissions</p>
                    <ArrowRight className="w-5 h-5 text-amber-500 mt-4" />
                </Card>
                 <Card className="lg:col-span-1 bg-teal-800/20 border-teal-500/50">
                    <h2 className="text-2xl font-bold text-teal-300">{assignmentData.filter(a => a.status === 'Submitted').length}</h2>
                    <p className="text-sm text-teal-200 mt-1">Submitted, Awaiting Grade</p>
                    <ArrowRight className="w-5 h-5 text-teal-500 mt-4" />
                </Card>
                 <Card className="lg:col-span-1 bg-green-800/20 border-green-500/50">
                    <h2 className="text-2xl font-bold text-green-300">3.8 / 4.0</h2>
                    <p className="text-sm text-green-200 mt-1">GPA (Est.)</p>
                    <TrendingUp className="w-5 h-5 text-green-500 mt-4" />
                </Card>
            </div>

            <div className="overflow-x-auto bg-gray-800 rounded-xl shadow-lg border border-gray-700">
                <table className="min-w-full text-left text-gray-300">
                    <thead className="bg-gray-700 text-sm uppercase">
                        <tr>
                            <th scope="col" className="px-6 py-3">Assignment</th>
                            <th scope="col" className="px-6 py-3">Course</th>
                            <th scope="col" className="px-6 py-3">Due Date</th>
                            <th scope="col" className="px-6 py-3">Status</th>
                            <th scope="col" className="px-6 py-3">Grade</th>
                        </tr>
                    </thead>
                    <tbody>
                        {assignmentData.map(item => (
                            <tr key={item.id} className="border-b border-gray-700 hover:bg-gray-700/50 transition duration-150">
                                <td className="px-6 py-4 font-medium text-white">{item.title}</td>
                                <td className="px-6 py-4 text-sm text-gray-400">{item.course}</td>
                                <td className="px-6 py-4 text-sm text-violet-300 flex items-center">
                                    <Calendar className="w-4 h-4 mr-2"/> {item.dueDate}
                                </td>
                                <td className="px-6 py-4">
                                    <StatusBadge status={item.status} />
                                </td>
                                <td className="px-6 py-4 text-lg font-bold text-green-400">{item.grade || '--'}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}