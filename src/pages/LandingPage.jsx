import React from 'react';
import RamosNavbar from '../components/ramos/Navbar';
import RamosFooter from '../components/ramos/Footer';
import { BarChart2, TrendingUp, Zap, ArrowRight, Layers, Link as LinkIcon, MoreHorizontal, Bell, Search } from 'lucide-react';
// 1. Import Lottie
import Lottie from "lottie-react";

// 2. We will use a remote JSON for the animation to make it work instantly
// You can replace this with a local import later, e.g., import animationData from '../assets/graph.json'
const graphAnimationUrl = "https://lottie.host/56d0d4cd-6861-4560-b6f7-b24968370139/5s87s06d8W.json";

export default function LandingPage() {

    // Helper to fetch Lottie data from URL (Standard pattern for remote Lotties)
    const [animationData, setAnimationData] = React.useState(null);

    React.useEffect(() => {
        fetch(graphAnimationUrl)
            .then((res) => res.json())
            .then((data) => setAnimationData(data));
    }, []);

    return (
        <div className="min-h-screen bg-white font-ramos pt-[72px] overflow-x-hidden">
            <RamosNavbar />

            {/* Hero Section */}
            <section className="relative w-full flex flex-col items-center pt-24 pb-32 bg-grid-pattern">

                {/* Floating Elements (Keep existing) */}
                <div className="absolute left-[10%] top-32 w-28 h-28 bg-ramos-accent-yellow rounded-full flex items-center justify-center animate-float shadow-xl z-10 hidden md:flex">
                    <Zap className="text-ramos-black w-12 h-12" />
                </div>
                <div className="absolute right-[10%] bottom-40 w-36 h-36 bg-ramos-accent-red rounded-full flex items-center justify-center animate-float-delayed shadow-xl z-10 hidden md:flex">
                    <TrendingUp className="text-ramos-white w-14 h-14" />
                </div>

                {/* Text Content (Keep existing) */}
                <div className="z-20 text-center max-w-5xl px-6 animate-fade-up">
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-ramos-neutral-light border border-ramos-neutral-medium mb-8">
                        <span className="w-2 h-2 bg-ramos-accent-green rounded-full animate-pulse"></span>
                        <span className="text-xs font-semibold text-ramos-neutral-text uppercase tracking-widest">v2.0 Now Available</span>
                    </div>

                    <h1 className="text-[60px] md:text-[100px] leading-[0.9] text-ramos-black mb-8 tracking-tighter">
                        <span className="font-light block">Analytics that</span>
                        <span className="font-black block">drives growth.</span>
                    </h1>

                    <p className="text-xl md:text-2xl text-ramos-neutral-text max-w-2xl mx-auto mb-12 font-light leading-relaxed">
                        A minimalist approach to data. We emphasize insights over clutter with bold typography and strategic color accents.
                    </p>

                    <div className="flex flex-col md:flex-row gap-6 justify-center items-center mb-20">
                        <button className="bg-ramos-black text-ramos-white px-10 py-5 rounded-full font-semibold text-lg hover:scale-105 transition-transform flex items-center gap-2 group">
                            Get Started
                            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                        </button>
                        <button className="bg-white border-2 border-ramos-neutral-medium text-ramos-black px-10 py-5 rounded-full font-semibold text-lg hover:bg-ramos-neutral-light transition-colors">
                            View Live Demo
                        </button>
                    </div>
                </div>

                {/* --- REPLACED: RICH DASHBOARD PREVIEW --- */}
                <div className="relative w-full max-w-6xl px-4 mt-[-40px] z-0 animate-fade-up opacity-0 [animation-delay:0.5s] [animation-fill-mode:forwards]">
                    <div className="bg-ramos-black rounded-t-[32px] p-4 pb-0 md:p-6 md:pb-0 shadow-2xl mx-auto transform translate-y-10 border-t border-l border-r border-white/10 overflow-hidden">

                        {/* Mock Window Controls */}
                        <div className="flex gap-2 mb-4 px-2 opacity-50">
                            <div className="w-3 h-3 rounded-full bg-red-500"></div>
                            <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                            <div className="w-3 h-3 rounded-full bg-green-500"></div>
                        </div>

                        {/* Main Interface Container */}
                        <div className="bg-[#0F0F0F] w-full h-[500px] rounded-t-[20px] border border-white/5 flex overflow-hidden">

                            {/* 1. Mini Sidebar */}
                            <div className="w-16 border-r border-white/5 flex flex-col items-center py-6 gap-6">
                                <div className="w-8 h-8 bg-ramos-accent-red rounded-lg flex items-center justify-center font-bold text-white text-xs">R</div>
                                <div className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center text-gray-500"><Layers size={18} /></div>
                                <div className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center text-white"><BarChart2 size={18} /></div>
                                <div className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center text-gray-500"><Zap size={18} /></div>
                            </div>

                            {/* 2. Main Content */}
                            <div className="flex-1 p-6 md:p-8 overflow-hidden">

                                {/* Header */}
                                <div className="flex justify-between items-center mb-8">
                                    <div>
                                        <h3 className="text-white text-2xl font-ramos font-medium">Overview</h3>
                                        <p className="text-gray-500 text-xs">Updated just now</p>
                                    </div>
                                    <div className="flex gap-4">
                                        <div className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center text-gray-400"><Search size={14} /></div>
                                        <div className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center text-gray-400"><Bell size={14} /></div>
                                        <div className="w-8 h-8 rounded-full bg-ramos-accent-yellow flex items-center justify-center text-black font-bold text-xs">UK</div>
                                    </div>
                                </div>

                                {/* Top Stats Row */}
                                <div className="grid grid-cols-3 gap-4 mb-8">
                                    <div className="bg-white/5 p-4 rounded-xl border border-white/5">
                                        <p className="text-gray-400 text-xs mb-1">Total Revenue</p>
                                        <p className="text-white text-xl font-bold font-ramos">$124,500</p>
                                        <p className="text-ramos-accent-green text-[10px] flex items-center gap-1 mt-1">+12.5% <TrendingUp size={10} /></p>
                                    </div>
                                    <div className="bg-white/5 p-4 rounded-xl border border-white/5">
                                        <p className="text-gray-400 text-xs mb-1">Active Users</p>
                                        <p className="text-white text-xl font-bold font-ramos">8,432</p>
                                        <p className="text-ramos-accent-green text-[10px] flex items-center gap-1 mt-1">+4.2% <TrendingUp size={10} /></p>
                                    </div>
                                    <div className="bg-ramos-accent-yellow p-4 rounded-xl border border-white/5">
                                        <p className="text-black/60 text-xs mb-1">Growth</p>
                                        <p className="text-black text-xl font-bold font-ramos">+18.2%</p>
                                        <p className="text-black text-[10px] mt-1 opacity-70">Target exceeded</p>
                                    </div>
                                </div>

                                {/* Main Chart Area (Layout Split) */}
                                <div className="grid grid-cols-3 gap-6 h-full">

                                    {/* Left: LOTTIE GRAPH */}
                                    <div className="col-span-2 bg-white/5 rounded-2xl border border-white/5 p-4 relative overflow-hidden">
                                        <div className="flex justify-between items-center mb-4">
                                            <h4 className="text-white text-sm font-medium">Revenue Trend</h4>
                                            <MoreHorizontal className="text-gray-500" size={16} />
                                        </div>
                                        {/* The Animation Container */}
                                        <div className="h-[200px] w-full flex items-center justify-center opacity-80">
                                            {animationData ? (
                                                <Lottie animationData={animationData} loop={true} />
                                            ) : (
                                                <div className="text-gray-600 text-xs">Loading Animation...</div>
                                            )}
                                        </div>
                                    </div>

                                    {/* Right: Dummy List */}
                                    <div className="col-span-1 bg-white/5 rounded-2xl border border-white/5 p-4">
                                        <h4 className="text-white text-sm font-medium mb-4">Recent Sales</h4>
                                        <div className="space-y-3">
                                            {[1,2,3].map((i) => (
                                                <div key={i} className="flex items-center gap-3">
                                                    <div className="w-8 h-8 rounded-full bg-white/10"></div>
                                                    <div className="flex-1">
                                                        <div className="h-2 w-12 bg-white/20 rounded mb-1"></div>
                                                        <div className="h-1.5 w-8 bg-white/10 rounded"></div>
                                                    </div>
                                                    <div className="text-ramos-accent-green text-xs font-bold">+$450</div>
                                                </div>
                                            ))}
                                        </div>
                                    </div>

                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* ... (Rest of Bento Grid and Sections remain unchanged) ... */}

            {/* (Keep Bento Grid) */}
            <section className="px-6 py-32 bg-white relative z-20">
                {/* ... copy your existing bento grid code here if you deleted it, or keep it if you are just replacing the hero part ... */}
                {/* For safety, I'll include the Bento Grid placeholder so you don't lose it if you copy-paste the whole file */}
                <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
                    <div className="bg-ramos-black text-ramos-white p-10 rounded-[32px] shadow-2xl hover:-translate-y-2 transition-transform duration-300">
                        <div className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center mb-6">
                            <Layers className="text-ramos-accent-yellow" />
                        </div>
                        <h3 className="text-2xl font-medium mb-2">Total Revenue</h3>
                        <div className="text-6xl font-black text-ramos-accent-yellow mb-4 tracking-tight">$4.2M</div>
                        <div className="flex items-center gap-2 text-ramos-accent-green font-medium">
                            <TrendingUp size={20} />
                            <span>+12.5% vs last month</span>
                        </div>
                    </div>
                    <div className="bg-ramos-neutral-light text-ramos-black p-10 rounded-[32px] hover:-translate-y-2 transition-transform duration-300">
                        <div className="w-12 h-12 bg-black/5 rounded-full flex items-center justify-center mb-6">
                            <Zap className="text-ramos-black" />
                        </div>
                        <h3 className="text-2xl font-medium mb-2">Active Users</h3>
                        <div className="text-6xl font-black tracking-tight">84.3K</div>
                        <p className="text-ramos-neutral-text mt-6 text-lg">Daily active users are increasing steadily across all regions.</p>
                    </div>
                    <div className="bg-white border-2 border-ramos-neutral-light p-10 rounded-[32px] hover:-translate-y-2 transition-transform duration-300 flex flex-col items-center justify-center text-center">
                        <div className="mb-6 relative">
                            <div className="absolute inset-0 bg-ramos-accent-red blur-2xl opacity-20 rounded-full"></div>
                            <BarChart2 size={80} className="relative z-10 text-ramos-accent-red" />
                        </div>
                        <h3 className="text-2xl font-bold mb-2">Real-time Data</h3>
                        <p className="text-ramos-neutral-text">Live updates every second.</p>
                    </div>
                </div>
            </section>

            {/* Get Started & Footer Components (Keep existing) */}
            <section className="py-24 px-6 bg-white text-center relative z-20">
                <div className="w-24 h-24 bg-ramos-accent-red rounded-[30px] flex items-center justify-center mx-auto mb-10 shadow-xl shadow-ramos-accent-red/20 hover:scale-110 transition-transform">
                    <LinkIcon className="text-white w-10 h-10" strokeWidth={2.5} />
                </div>
                <h2 className="text-[50px] md:text-[80px] font-ramos font-light tracking-tighter mb-6 text-ramos-black">
                    Get Started
                </h2>
                <p className="text-lg md:text-xl text-ramos-neutral-text max-w-lg mx-auto mb-12 font-light leading-relaxed">
                    Turn information into advantage! Start using Ramos today. Sign up for a free trial.
                </p>
                <div className="flex flex-col sm:flex-row justify-center gap-4">
                    <button className="bg-ramos-neutral-light text-ramos-black px-10 py-5 rounded-full font-semibold text-sm hover:bg-ramos-neutral-medium transition-colors">
                        Request a demo
                    </button>
                    <button className="bg-ramos-accent-red text-white px-10 py-5 rounded-full font-semibold text-sm hover:opacity-90 transition-opacity shadow-lg shadow-ramos-accent-red/30">
                        Start for free
                    </button>
                </div>
            </section>

            <RamosFooter />

        </div>
    );
}