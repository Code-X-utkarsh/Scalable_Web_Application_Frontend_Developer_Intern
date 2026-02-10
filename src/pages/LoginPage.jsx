import React, { useState } from 'react';
import { ArrowRight, Zap } from 'lucide-react';
import { useNavigate, Link } from 'react-router-dom';

export default function LoginPage() {
    const [formData, setFormData] = useState({ email: '', password: '' });
    const [error, setError] = useState('');
    const navigate = useNavigate();

    const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');

        try {
            const response = await fetch('http://localhost:5000/api/auth/login', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData),
            });

            const data = await response.json();

            if (response.ok) {
                localStorage.setItem('user', JSON.stringify(data));
                navigate('/dashboard');
            } else {
                setError(data.message || 'Login failed');
            }
        } catch (err) {
            setError('Something went wrong. Is the server running?');
        }
    };

    return (
        <div className="min-h-screen bg-ramos-neutral-light flex items-center justify-center font-ramos p-6">
            <div className="bg-white p-10 rounded-[32px] shadow-2xl w-full max-w-md">

                <div className="flex justify-center mb-8">
                    <div className="w-12 h-12 bg-ramos-black text-ramos-accent-yellow rounded-full flex items-center justify-center">
                        <Zap size={24} fill="currentColor" />
                    </div>
                </div>

                <h1 className="text-3xl font-black text-center mb-2">Welcome Back</h1>
                <p className="text-center text-ramos-neutral-text mb-8">Enter your credentials to access the dashboard.</p>

                {error && (
                    <div className="bg-red-50 text-red-500 p-3 rounded-lg text-sm mb-6 text-center">
                        {error}
                    </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                        <label className="block text-sm font-bold mb-2 ml-1">Email</label>
                        <input
                            type="email"
                            name="email"
                            value={formData.email}
                            onChange={handleChange}
                            className="w-full px-6 py-3 rounded-xl bg-ramos-neutral-light border-2 border-transparent focus:border-ramos-black outline-none transition-colors"
                            placeholder="name@example.com"
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-bold mb-2 ml-1">Password</label>
                        <input
                            type="password"
                            name="password"
                            value={formData.password}
                            onChange={handleChange}
                            className="w-full px-6 py-3 rounded-xl bg-ramos-neutral-light border-2 border-transparent focus:border-ramos-black outline-none transition-colors"
                            placeholder="••••••••"
                        />
                    </div>

                    <button type="submit" className="w-full bg-ramos-black text-white font-bold py-4 rounded-xl flex items-center justify-center gap-2 hover:opacity-90 transition-opacity mt-4">
                        Sign In <ArrowRight size={20} />
                    </button>
                </form>

                <div className="mt-6 text-center text-sm text-ramos-neutral-text">
                    Don't have an account?
                    <Link to="/register" className="text-ramos-black font-bold hover:underline ml-1">
                        Create Account
                    </Link>
                </div>
            </div>
        </div>
    );
}