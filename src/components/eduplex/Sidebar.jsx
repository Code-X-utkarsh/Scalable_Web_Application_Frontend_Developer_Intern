import React from 'react';
import { BarChart2, PieChart, TrendingUp, Users, Settings, LogOut, Layers } from 'lucide-react';

export default function EduSidebar({ onLogout }) {
    const menuItems = [
        { icon: BarChart2, label: 'Overview', active: true },
        { icon: TrendingUp, label: 'Real-time', active: false },
        { icon: Layers, label: 'Reports', active: false },
        { icon: Users, label: 'Customers', active: false },
        { icon: Settings, label: 'Settings', active: false },
    ];

    return (
        <aside className="w-[280px] bg-ramos-black h-screen flex flex-col p-8 text-white border-r border-white/10 font-ramos">
            {/* Logo Section */}
            <div className="flex items-center gap-2 mb-16">
                <div className="w-8 h-8 bg-ramos-white rounded-md transform rotate-45"></div>
                <span className="text-ramos-white font-bold text-xl tracking-tight">
          ramos<span className="font-light">analytics</span>
        </span>
            </div>

            {/* Navigation Menu */}
            <nav className="flex-1 space-y-6">
                {menuItems.map((item, index) => (
                    <div
                        key={index}
                        className={`group flex items-center gap-4 cursor-pointer transition-all duration-300 ${
                            item.active
                                ? 'text-ramos-accent-yellow translate-x-2'
                                : 'text-ramos-neutral-text hover:text-white hover:translate-x-2'
                        }`}
                    >
                        <item.icon size={22} strokeWidth={item.active ? 3 : 2} />
                        <span className={`text-lg ${item.active ? 'font-black' : 'font-medium'}`}>{item.label}</span>
                    </div>
                ))}
            </nav>

            {/* Bottom Section */}
            <div className="space-y-8 mt-auto">
                <button
                    onClick={onLogout}
                    className="flex items-center gap-4 text-ramos-neutral-text hover:text-ramos-accent-red transition-colors group"
                >
                    <LogOut size={20} className="group-hover:translate-x-1 transition-transform" />
                    <span className="font-medium">Sign Out</span>
                </button>

                {/* User Mini Profile */}
                <div className="pt-8 border-t border-white/10 flex items-center gap-3">
                    <div className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center font-bold text-sm">
                        UK
                    </div>
                    <div>
                        <p className="text-sm font-bold text-white">Utkarsh K.</p>
                        <p className="text-xs text-ramos-neutral-text">Admin Workspace</p>
                    </div>
                </div>
            </div>
        </aside>
    );
}