import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import LandingPage from './pages/LandingPage';
import DashboardLayout from './layouts/DashboardLayout';
import DashboardHome from './pages/DashboardHome';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';

function App() {
    return (
        <Router>
            <Routes>
                <Route path="/" element={<LandingPage />} />
                <Route path="/login" element={<LoginPage />} />

                {/* 2. Add the Route */}
                <Route path="/register" element={<RegisterPage />} />

                <Route path="/dashboard" element={
                    <DashboardLayout>
                        <DashboardHome />
                    </DashboardLayout>
                } />
            </Routes>
        </Router>
    );
}

export default App;