export const courses = [
    { id: 1, title: 'Advanced React & Tailwind Mastery', instructor: 'Dr. Jane Doe', progress: 75, modules: 8, lastAccess: '2 hours ago', nextLesson: 'Hooks & Context API' },
    { id: 2, title: 'Data Science Fundamentals in Python', instructor: 'Dr. John Smith', progress: 45, modules: 12, nextLesson: 'Pandas & NumPy Basics' },
    { id: 3, title: 'Modern UI/UX Design Principles', instructor: 'Sarah Chen', progress: 10, modules: 6, nextLesson: 'Figma Prototyping' },
    { id: 4, title: 'JavaScript ES6 & Beyond', instructor: 'Alex Green', progress: 100, modules: 10, lastAccess: 'Oct 15, 2025', nextLesson: 'Course Completed' }, // Completed Course
];

export const assignments = [
    { id: 1, course: 'Advanced React & Tailwind Mastery', title: 'Component Architecture Critique', dueDate: 'Nov 25, 2025', status: 'Pending', grade: null, details: 'Analyze a large-scale React component library and propose three architectural improvements.' },
    { id: 2, course: 'Data Science Fundamentals in Python', title: 'Exploratory Data Analysis Report', dueDate: 'Nov 20, 2025', status: 'Submitted', grade: 'A-' },
    { id: 3, course: 'Modern UI/UX Design Principles', title: '5-Page Wireframe Mockup', dueDate: 'Dec 01, 2025', status: 'Pending', grade: null, details: 'Create high-fidelity wireframes for a new mobile e-commerce application.' },
    { id: 4, course: 'JavaScript ES6 & Beyond', title: 'Final Project Submission', dueDate: 'Oct 10, 2025', status: 'Graded', grade: 'A+' }, // Graded Assignment
];

export const liveSessions = [
    { id: 1, course: 'Advanced React & Tailwind Mastery', title: 'Q&A: State Management', time: 'Today, 2:00 PM IST', status: 'Live' },
    { id: 2, course: 'Data Science Fundamentals in Python', title: 'Office Hours: EDA Review', time: 'Tomorrow, 10:00 AM IST', status: 'Upcoming' },
    { id: 3, course: 'Modern UI/UX Design Principles', title: 'Design Critique Workshop', time: 'Nov 22, 4:00 PM IST', status: 'Upcoming' },
    { id: 4, course: 'JavaScript ES6 & Beyond', title: 'Final Review & Wrap-up', time: 'Oct 10, 11:00 AM IST', status: 'Completed' }, // Completed Session
];