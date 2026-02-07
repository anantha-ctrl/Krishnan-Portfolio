import React from 'react';
import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { LayoutDashboard, Film, Mail, LogOut, ExternalLink, Briefcase, User } from 'lucide-react';

const AdminLayout = () => {
    const { logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = async () => {
        await logout();
        navigate('/admin/login');
    };

    return (
        <div className="min-h-screen bg-black text-white flex">
            {/* Sidebar */}
            <aside className="w-64 border-r border-white/10 p-6 flex flex-col fixed h-full bg-black z-10">
                <h2 className="text-xl font-bold font-heading mb-10 tracking-widest text-center">KRISHNAN K</h2>

                <nav className="flex-1 space-y-2">
                    <NavLink
                        to="/admin/dashboard"
                        end
                        className={({ isActive }) => `flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${isActive ? 'bg-white text-black' : 'text-gray-400 hover:text-white hover:bg-white/5'}`}
                    >
                        <LayoutDashboard size={20} /> Dashboard
                    </NavLink>
                    <NavLink
                        to="/admin/portfolio"
                        className={({ isActive }) => `flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${isActive ? 'bg-white text-black font-bold' : 'text-gray-400 hover:bg-white/5 hover:text-white'}`}
                    >
                        <Briefcase size={20} /> Portfolio
                    </NavLink>
                    <NavLink
                        to="/admin/profile"
                        className={({ isActive }) => `flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${isActive ? 'bg-white text-black font-bold' : 'text-gray-400 hover:bg-white/5 hover:text-white'}`}
                    >
                        <User size={20} /> Profile & Tools
                    </NavLink>
                    <NavLink
                        to="/admin/messages"
                        className={({ isActive }) => `flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${isActive ? 'bg-white text-black' : 'text-gray-400 hover:text-white hover:bg-white/5'}`}
                    >
                        <Mail size={20} /> Messages
                    </NavLink>
                </nav>

                <div className="pt-6 border-t border-white/10 space-y-2">
                    <a href="/" target="_blank" className="flex items-center gap-3 px-4 py-3 rounded-lg text-gray-400 hover:text-white hover:bg-white/5">
                        <ExternalLink size={20} /> View Site
                    </a>
                    <button onClick={handleLogout} className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-red-500 hover:bg-red-500/10 transition-colors">
                        <LogOut size={20} /> Logout
                    </button>
                </div>
            </aside>

            {/* Main Content */}
            <main className="flex-1 ml-64 p-8">
                <Outlet />
            </main>
        </div>
    );
};

export default AdminLayout;
