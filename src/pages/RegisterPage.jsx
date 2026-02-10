import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { ArrowRight, Zap } from 'lucide-react';

export default function RegisterPage() {
    const [formData, setFormData] = useState({ name: '', email: '', password: '' });
    const [error, setError] = useState('');
    const navigate = useNavigate();

    const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');

        try {
            const response = await fetch('http://localhost:5000/api/auth/register', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData),
            });

            const data = await response.json();

            if (response.ok) {
                // Automatically log the user in after registration
                localStorage.setItem('user', JSON.stringify(data));
                navigate('/dashboard');
            } else {
                setError(data.message || 'Registration failed');
            }
        } catch (err) {
            setError('Something went wrong. Is the server running?');
        }
    };

    return (
        <div className="min-h-screen bg-ramos-neutral-light flex items-center justify-center font-ramos p-6">
            <div className="bg-white p-10 rounded-[32px] shadow-2xl w-full max-w-md">

                <div className="flex justify-center mb-8">
                    <div className="w-12 h-12 bg-ramos-black text-ramos-accent-green rounded-full flex items-center justify-center">
                        <Zap size={24} fill="currentColor" />
                    </div>
                </div>

                <h1 className="text-3xl font-black text-center mb-2">Create Account</h1>
                <p className="text-center text-ramos-neutral-text mb-8">Join us to start tracking your analytics.</p>

                {error && (
                    <div className="bg-red-50 text-red-500 p-3 rounded-lg text-sm mb-6 text-center">
                        {error}
                    </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                        <label className="block text-sm font-bold mb-2 ml-1">Full Name</label>
                        <input
                            type="text"
                            name="name"
                            value={formData.name}
                            onChange={handleChange}
                            required
                            className="w-full px-6 py-3 rounded-xl bg-ramos-neutral-light border-2 border-transparent focus:border-ramos-black outline-none transition-colors"
                            placeholder="John Doe"
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-bold mb-2 ml-1">Email</label>
                        <input
                            type="email"
                            name="email"
                            value={formData.email}
                            onChange={handleChange}
                            required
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
                            required
                            className="w-full px-6 py-3 rounded-xl bg-ramos-neutral-light border-2 border-transparent focus:border-ramos-black outline-none transition-colors"
                            placeholder="••••••••"
                        />
                    </div>

                    <button type="submit" className="w-full bg-ramos-black text-white font-bold py-4 rounded-xl flex items-center justify-center gap-2 hover:opacity-90 transition-opacity mt-4">
                        Sign Up <ArrowRight size={20} />
                    </button>
                </form>

                <div className="mt-6 text-center text-sm text-ramos-neutral-text">
                    Already have an account? <Link to="/login" className="text-ramos-black font-bold hover:underline">Sign In</Link>
                </div>
            </div>
        </div>
    );
}