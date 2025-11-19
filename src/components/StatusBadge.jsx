import React from 'react';
import { Clock, CheckCircle, AlertTriangle } from 'lucide-react';

export default function StatusBadge({ status }) {
    let color = 'bg-gray-700 text-gray-300';
    let Icon = Clock;

    // 1. Strong Positive Status (Completed/Graded)
    if (status === 'Completed' || status === 'Graded') {
        color = 'bg-green-500/20 text-green-300'; 
        Icon = CheckCircle;
    
    // 2. Mid-Positive Status (Submitted/Live)
    } else if (status === 'Submitted' || status === 'Live') {
        color = 'bg-teal-500/20 text-teal-300'; 
        Icon = CheckCircle;

    // 3. Cautionary Status (Pending/Upcoming)
    } else if (status === 'Pending' || status === 'Upcoming') {
        color = 'bg-violet-500/20 text-violet-300'; 
        Icon = AlertTriangle;
    }

    return (
        <span className={`inline-flex items-center px-3 py-1 text-xs font-medium rounded-full ${color}`}>
            <Icon className="w-3 h-3 mr-1" />
            {status}
        </span>
    );
}