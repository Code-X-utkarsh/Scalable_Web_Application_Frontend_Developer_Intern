import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import EduSidebar from '../components/eduplex/Sidebar';
import { Search, Bell } from 'lucide-react';

export default function DashboardLayout({ children }) {
    const [user, setUser] = useState(null);
    const navigate = useNavigate();

    useEffect(() => {
        const storedUser = localStorage.getItem('user');
        if (storedUser) {
            setUser(JSON.parse(storedUser));
        } else {
            navigate('/login');
        }
    }, [navigate]);

    const handleLogout = () => {
        localStorage.removeItem('user');
        navigate('/'); // <--- Redirects to Home Page now
    };

    if (!user) return null;

    return (
        <div className="min-h-screen bg-white font-ramos flex">
            {/* Sidebar */}
            <div className="fixed left-0 top-0 h-full z-20">
                <EduSidebar onLogout={handleLogout} />
            </div>

            {/* Main Content Area */}
            <main className="flex-1 ml-[280px]">
                {/* Header */}
                <header className="h-24 px-10 flex items-center justify-between bg-white sticky top-0 z-10 border-b border-ramos-neutral-light">
                    <div>
                        <h2 className="text-3xl font-black text-ramos-black tracking-tight">
                            Overview
                        </h2>
                        <p className="text-sm text-ramos-neutral-text font-medium mt-1">
                            Welcome back, {user.name.split(' ')[0]}
                        </p>
                    </div>

                    <div className="flex items-center gap-8">
                        {/* Search Input (Minimalist) */}
                        <div className="relative group">
                            <Search className="absolute left-0 top-1/2 -translate-y-1/2 text-ramos-black w-5 h-5" />
                            <input
                                type="text"
                                placeholder="Search metrics..."
                                className="pl-8 pr-4 py-2 bg-transparent border-b-2 border-ramos-neutral-medium text-ramos-black focus:border-ramos-black outline-none w-64 transition-all placeholder:text-gray-400 font-medium"
                            />
                        </div>

                        <div className="relative cursor-pointer">
                            <Bell className="w-6 h-6 text-ramos-black" />
                            <span className="absolute top-0 right-0 w-2.5 h-2.5 bg-ramos-accent-red rounded-full border-2 border-white"></span>
                        </div>
                    </div>
                </header>

                {/* Content Injection */}
                <div className="p-10 bg-ramos-neutral-light/30 min-h-[calc(100vh-96px)]">
                    {children}
                </div>
            </main>
        </div>
    );
}