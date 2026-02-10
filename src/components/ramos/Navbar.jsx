import React from 'react';
import { Link } from 'react-router-dom';

export default function RamosNavbar() {
    return (
        <nav className="fixed top-0 w-full h-[72px] bg-ramos-black px-12 flex items-center justify-between z-50">
            {/* Logo: Abstract geometric + wordmark */}
            <div className="flex items-center gap-2">
                <div className="w-8 h-8 bg-ramos-white rounded-md transform rotate-45"></div>
                <span className="text-ramos-white font-ramos font-bold text-xl tracking-tight">
          ramos<span className="font-light">-analytics</span>
        </span>
            </div>

            {/* Menu Items */}
            <div className="hidden md:flex gap-10 text-ramos-white font-ramos text-sm font-medium">
                <a href="#" className="hover:text-ramos-neutral-medium transition-colors">Platform</a>
                <a href="#" className="hover:text-ramos-neutral-medium transition-colors">Solutions</a>
                <a href="#" className="hover:text-ramos-neutral-medium transition-colors">Pricing</a>
            </div>

            {/* CTA Button */}
            <Link
                to="/login"
                className="bg-ramos-white text-ramos-black px-6 py-2.5 rounded-full font-ramos font-medium text-sm hover:scale-105 transition-transform"
            >
                Sign In
            </Link>
        </nav>
    );
}