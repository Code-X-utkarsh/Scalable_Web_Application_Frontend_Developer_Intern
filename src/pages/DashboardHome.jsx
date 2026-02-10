import React, { useState, useEffect } from 'react';
import { Plus, Trash2, ArrowUpRight, TrendingUp, Users, DollarSign, Edit2, X, Check } from 'lucide-react';

export default function DashboardHome() {
    const [goals, setGoals] = useState([]);
    const [text, setText] = useState('');
    const [editingId, setEditingId] = useState(null); // Track which item is being edited
    const [editText, setEditText] = useState('');     // Track text for the edit input
    const user = JSON.parse(localStorage.getItem('user'));

    // --- READ ---
    useEffect(() => {
        const fetchGoals = async () => {
            try {
                const res = await fetch('http://localhost:5000/api/goals', {
                    headers: { Authorization: `Bearer ${user.token}` },
                });
                const data = await res.json();
                if(res.ok) setGoals(data);
            } catch (error) { console.error(error); }
        };
        if(user) fetchGoals();
    }, []);

    // --- CREATE ---
    const addGoal = async (e) => {
        e.preventDefault();
        if (!text) return;
        try {
            const res = await fetch('http://localhost:5000/api/goals', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    Authorization: `Bearer ${user.token}`
                },
                body: JSON.stringify({ text }),
            });
            const newGoal = await res.json();
            setGoals([...goals, newGoal]);
            setText('');
        } catch (error) { console.error(error); }
    };

    // --- UPDATE (New Feature) ---
    const startEdit = (goal) => {
        setEditingId(goal._id);
        setEditText(goal.text);
    };

    const cancelEdit = () => {
        setEditingId(null);
        setEditText('');
    };

    const updateGoal = async (id) => {
        if(!editText) return;
        try {
            const res = await fetch(`http://localhost:5000/api/goals/${id}`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                    Authorization: `Bearer ${user.token}`
                },
                body: JSON.stringify({ text: editText }),
            });
            const updatedGoal = await res.json();

            // Update UI locally
            setGoals(goals.map(g => g._id === id ? updatedGoal : g));
            cancelEdit();
        } catch (error) { console.error(error); }
    };

    // --- DELETE ---
    const deleteGoal = async (id) => {
        try {
            await fetch(`http://localhost:5000/api/goals/${id}`, {
                method: 'DELETE',
                headers: { Authorization: `Bearer ${user.token}` },
            });
            setGoals(goals.filter((goal) => goal._id !== id));
        } catch (error) { console.error(error); }
    };

    return (
        <div className="space-y-10">

            {/* ... (Keep your Metrics Cards code exactly as is) ... */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <div className="bg-ramos-black text-ramos-white p-8 rounded-[32px] shadow-2xl relative overflow-hidden group hover:-translate-y-1 transition-transform duration-300">
                    <div className="flex justify-between items-start mb-8">
                        <div className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center">
                            <DollarSign size={24} />
                        </div>
                        <span className="bg-ramos-accent-green/20 text-ramos-accent-green px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1">
                    +24% <ArrowUpRight size={12} />
                </span>
                    </div>
                    <h3 className="text-gray-400 font-medium mb-1">Total Revenue</h3>
                    <p className="text-5xl font-black tracking-tighter text-ramos-accent-yellow">$124.5K</p>
                </div>
                <div className="bg-white p-8 rounded-[32px] shadow-sm border border-gray-100 hover:shadow-md transition-all duration-300">
                    <div className="flex justify-between items-start mb-8">
                        <div className="w-12 h-12 rounded-full bg-ramos-neutral-light flex items-center justify-center">
                            <Users size={24} className="text-ramos-black" />
                        </div>
                    </div>
                    <h3 className="text-ramos-neutral-text font-medium mb-1">Active Users</h3>
                    <p className="text-5xl font-black tracking-tighter text-ramos-black">8,432</p>
                </div>
                <div className="bg-ramos-accent-yellow p-8 rounded-[32px] shadow-lg hover:-translate-y-1 transition-transform duration-300">
                    <div className="flex justify-between items-start mb-8">
                        <div className="w-12 h-12 rounded-full bg-black/10 flex items-center justify-center">
                            <TrendingUp size={24} className="text-ramos-black" />
                        </div>
                    </div>
                    <h3 className="text-ramos-black/70 font-bold mb-1">Growth Rate</h3>
                    <p className="text-5xl font-black tracking-tighter text-ramos-black">+18.2%</p>
                </div>
            </div>

            <div className="grid grid-cols-12 gap-8">
                {/* ... (Keep your Analytics Chart code exactly as is) ... */}
                <div className="col-span-12 lg:col-span-8 bg-white p-8 rounded-[32px] border border-gray-100 shadow-sm min-h-[400px] flex flex-col">
                    <div className="flex justify-between items-center mb-8">
                        <h3 className="text-2xl font-bold tracking-tight">Revenue Analytics</h3>
                        <select className="bg-ramos-neutral-light px-4 py-2 rounded-xl font-bold text-sm outline-none">
                            <option>This Year</option>
                            <option>Last Year</option>
                        </select>
                    </div>
                    <div className="flex-1 flex items-end justify-between gap-4 px-4 pb-4">
                        {[40, 65, 45, 80, 55, 90, 70, 85, 60, 95, 75, 100].map((h, i) => (
                            <div key={i} className="w-full bg-ramos-neutral-light rounded-t-xl relative group hover:bg-ramos-black transition-colors duration-300" style={{ height: `${h}%` }}>
                                <div className="absolute -top-10 left-1/2 -translate-x-1/2 bg-ramos-black text-white text-xs font-bold px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity">
                                    ${h}k
                                </div>
                            </div>
                        ))}
                    </div>
                    <div className="flex justify-between text-xs font-bold text-gray-400 mt-4 px-2">
                        <span>Jan</span><span>Dec</span>
                    </div>
                </div>

                {/* RIGHT: Growth Targets (Updated with Edit) */}
                <div className="col-span-12 lg:col-span-4 bg-ramos-black text-white p-8 rounded-[32px] shadow-2xl flex flex-col">
                    <div className="mb-6">
                        <h3 className="text-2xl font-bold tracking-tight">Growth Targets</h3>
                        <p className="text-gray-400 text-sm mt-1">Set & track your key objectives.</p>
                    </div>

                    {/* Input Area */}
                    <form onSubmit={addGoal} className="flex gap-2 mb-6">
                        <input
                            type="text"
                            placeholder="New target..."
                            value={text}
                            onChange={(e) => setText(e.target.value)}
                            className="flex-1 bg-white/10 border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder:text-gray-500 focus:border-ramos-accent-yellow outline-none transition-colors"
                        />
                        <button type="submit" className="bg-ramos-accent-yellow text-black p-3 rounded-xl hover:bg-white transition-colors">
                            <Plus size={20} />
                        </button>
                    </form>

                    {/* Goal List */}
                    <div className="flex-1 overflow-y-auto space-y-3 custom-scrollbar pr-2">
                        {goals.length === 0 ? (
                            <div className="text-center text-gray-600 mt-10 text-sm">No active targets</div>
                        ) : (
                            goals.map((goal) => (
                                <div key={goal._id} className="group flex items-center justify-between p-4 bg-white/5 rounded-2xl border border-white/5 hover:border-ramos-accent-yellow/50 transition-all">

                                    {/* EDIT MODE */}
                                    {editingId === goal._id ? (
                                        <div className="flex items-center gap-2 w-full">
                                            <input
                                                type="text"
                                                value={editText}
                                                onChange={(e) => setEditText(e.target.value)}
                                                className="flex-1 bg-transparent border-b border-ramos-accent-yellow text-white outline-none pb-1"
                                                autoFocus
                                            />
                                            <button onClick={() => updateGoal(goal._id)} className="text-green-500 hover:text-green-400"><Check size={18} /></button>
                                            <button onClick={cancelEdit} className="text-red-500 hover:text-red-400"><X size={18} /></button>
                                        </div>
                                    ) : (
                                        /* VIEW MODE */
                                        <>
                                            <span className="font-medium text-sm truncate pr-4">{goal.text}</span>
                                            <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-all">
                                                <button
                                                    onClick={() => startEdit(goal)}
                                                    className="text-gray-500 hover:text-ramos-accent-yellow"
                                                >
                                                    <Edit2 size={16} />
                                                </button>
                                                <button
                                                    onClick={() => deleteGoal(goal._id)}
                                                    className="text-gray-500 hover:text-ramos-accent-red"
                                                >
                                                    <Trash2 size={16} />
                                                </button>
                                            </div>
                                        </>
                                    )}
                                </div>
                            ))
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}