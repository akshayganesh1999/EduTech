import React from 'react';
import { BookOpen, Zap } from 'lucide-react';
import Card from '../components/Card';

/**
 * Mock Component for Courses View
 */
export default function CoursesView({ courseData }) {
    return (
        <div className="space-y-8 p-8 lg:p-10 flex-grow">
            <h1 className="text-3xl font-bold text-white border-b border-gray-700 pb-3">My Enrolled Courses</h1>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {courseData.map(course => (
                    <Card key={course.id} className="hover:ring-2 hover:ring-violet-500 cursor-pointer">
                        <div className="flex items-center justify-between">
                            <h3 className="text-xl font-semibold text-white">{course.title}</h3>
                            <BookOpen className="w-6 h-6 text-teal-400" />
                        </div>
                        <p className="text-sm text-gray-400 mt-1">Instructor: {course.instructor}</p>
                        
                        <div className="mt-4 space-y-2">
                            <div className="text-sm font-medium text-gray-300">Progress: {course.progress}%</div>
                            <div className="w-full bg-gray-700 rounded-full h-2.5">
                                <div 
                                    className={`h-2.5 rounded-full transition-all duration-700 ${course.progress === 100 ? 'bg-green-500' : 'bg-violet-500'}`} 
                                    style={{ width: `${course.progress}%` }}
                                />
                            </div>
                        </div>

                        <div className="mt-4 flex justify-between items-center text-sm text-gray-400">
                            <span>{course.modules} Modules</span>
                            <span className="flex items-center text-teal-300">
                                <Zap className="w-4 h-4 mr-1"/> {course.nextLesson.split(':')[0]}
                            </span>
                        </div>
                    </Card>
                ))}
            </div>
        </div>
    );
}