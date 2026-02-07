import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { LayoutDashboard, Film, Mail, ArrowRight, TrendingUp, Clock, Activity } from 'lucide-react';

const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: {
            staggerChildren: 0.1,
            delayChildren: 0.2
        }
    }
};

const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1, transition: { type: 'spring', stiffness: 120 } }
};

const Dashboard = () => {
    const [data, setData] = useState({
        projects: [],
        messages: [],
        counts: { projects: 0, messages: 0 }
    });
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const [pRes, mRes] = await Promise.all([
                    axios.get('/api/admin_portfolio.php'),
                    axios.get('/api/admin_messages.php')
                ]);

                const projects = Array.isArray(pRes.data) ? pRes.data : [];
                const messages = Array.isArray(mRes.data) ? mRes.data : [];

                setData({
                    projects: projects.slice(0, 3), // Get latest 3
                    messages: messages.slice(0, 3), // Get latest 3
                    counts: {
                        projects: projects.length,
                        messages: messages.length
                    }
                });
            } catch (e) {
                console.error(e);
            } finally {
                setLoading(false);
            }
        };
        fetchData();
    }, []);

    if (loading) {
        return <div className="flex justify-center p-20"><div className="w-8 h-8 border-2 border-red-500 rounded-full animate-spin"></div></div>;
    }

    return (
        <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="space-y-8"
        >
            <motion.div variants={itemVariants}>
                <h1 className="text-4xl font-bold font-heading mb-2">
                    Welcome back, <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-purple-500">Admin</span>
                </h1>
                <p className="text-gray-400">Here's what's happening with your portfolio today.</p>
            </motion.div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <motion.div variants={itemVariants} className="col-span-1 md:col-span-2 p-1 rounded-2xl bg-gradient-to-r from-red-500/20 to-purple-500/20">
                    <div className="h-full bg-black/80 backdrop-blur-xl p-6 rounded-xl border border-white/5 flex items-center justify-between">
                        <div>
                            <p className="text-gray-400 text-sm uppercase tracking-wider mb-1">Total Views</p>
                            <h3 className="text-3xl font-bold">12.5K</h3>
                            <p className="text-green-500 text-xs flex items-center gap-1 mt-2">
                                <TrendingUp size={12} /> +14% from last month
                            </p>
                        </div>
                        <div className="p-4 bg-white/5 rounded-full">
                            <Activity size={24} className="text-red-500" />
                        </div>
                    </div>
                </motion.div>

                <Link to="/admin/portfolio" className="block">
                    <motion.div
                        variants={itemVariants}
                        whileHover={{ y: -5 }}
                        className="h-full p-6 bg-gray-900 rounded-2xl border border-white/5 hover:border-red-500/50 transition-colors group"
                    >
                        <div className="flex justify-between items-start mb-4">
                            <div className="p-3 bg-blue-500/10 rounded-lg text-blue-500">
                                <Film size={24} />
                            </div>
                            <span className="text-blue-500 text-xs px-2 py-1 bg-blue-500/10 rounded-full">Active</span>
                        </div>
                        <h3 className="text-2xl font-bold mb-1">{data.counts.projects}</h3>
                        <p className="text-gray-400 text-sm">Portfolio Items</p>
                        <div className="mt-4 flex items-center gap-2 text-xs text-gray-500 group-hover:text-white transition-colors">
                            Manage Projects <ArrowRight size={12} />
                        </div>
                    </motion.div>
                </Link>

                <Link to="/admin/messages" className="block">
                    <motion.div
                        variants={itemVariants}
                        whileHover={{ y: -5 }}
                        className="h-full p-6 bg-gray-900 rounded-2xl border border-white/5 hover:border-green-500/50 transition-colors group"
                    >
                        <div className="flex justify-between items-start mb-4">
                            <div className="p-3 bg-green-500/10 rounded-lg text-green-500">
                                <Mail size={24} />
                            </div>
                            {data.counts.messages > 0 && (
                                <span className="text-green-500 text-xs px-2 py-1 bg-green-500/10 rounded-full">New</span>
                            )}
                        </div>
                        <h3 className="text-2xl font-bold mb-1">{data.counts.messages}</h3>
                        <p className="text-gray-400 text-sm">Total Messages</p>
                        <div className="mt-4 flex items-center gap-2 text-xs text-gray-500 group-hover:text-white transition-colors">
                            View Inbox <ArrowRight size={12} />
                        </div>
                    </motion.div>
                </Link>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Recent Projects */}
                <motion.div variants={itemVariants} className="bg-gray-900 rounded-2xl border border-white/5 p-6">
                    <div className="flex justify-between items-center mb-6">
                        <h3 className="font-bold flex items-center gap-2">
                            <Clock size={16} className="text-purple-500" /> Recent Uploads
                        </h3>
                        <Link to="/admin/portfolio" className="text-xs text-gray-400 hover:text-white transition-colors">View All</Link>
                    </div>

                    <div className="space-y-4">
                        {data.projects.length > 0 ? data.projects.map(project => (
                            <div key={project.id} className="flex items-center gap-4 p-3 hover:bg-white/5 rounded-xl transition-colors">
                                <div className="w-16 h-10 bg-black rounded overflow-hidden flex-shrink-0">
                                    {project.thumbnail_url ? (
                                        <img src={project.thumbnail_url} alt="" className="w-full h-full object-cover" />
                                    ) : (
                                        <div className="w-full h-full flex items-center justify-center text-gray-700 pointer-events-none">
                                            <Film size={12} />
                                        </div>
                                    )}
                                </div>
                                <div className="flex-1 min-w-0">
                                    <h4 className="font-medium text-sm truncate">{project.title}</h4>
                                    <p className="text-xs text-gray-500 truncate">{project.category}</p>
                                </div>
                                <div className={`w-2 h-2 rounded-full ${project.is_featured == 1 ? 'bg-red-500' : 'bg-gray-700'}`}></div>
                            </div>
                        )) : (
                            <p className="text-gray-500 text-sm text-center py-4">No projects yet.</p>
                        )}
                    </div>
                </motion.div>

                {/* Latest Messages */}
                <motion.div variants={itemVariants} className="bg-gray-900 rounded-2xl border border-white/5 p-6">
                    <div className="flex justify-between items-center mb-6">
                        <h3 className="font-bold flex items-center gap-2">
                            <Mail size={16} className="text-green-500" /> Latest Messages
                        </h3>
                        <Link to="/admin/messages" className="text-xs text-gray-400 hover:text-white transition-colors">View All</Link>
                    </div>

                    <div className="space-y-4">
                        {data.messages.length > 0 ? data.messages.map(msg => (
                            <div key={msg.id} className="flex items-start gap-4 p-3 hover:bg-white/5 rounded-xl transition-colors">
                                <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-blue-500 to-cyan-500 flex items-center justify-center text-xs font-bold flex-shrink-0">
                                    {msg.name.charAt(0)}
                                </div>
                                <div className="flex-1 min-w-0">
                                    <div className="flex justify-between items-baseline">
                                        <h4 className="font-medium text-sm truncate">{msg.name}</h4>
                                        <span className="text-[10px] text-gray-600">{new Date(msg.created_at).toLocaleDateString()}</span>
                                    </div>
                                    <p className="text-xs text-gray-400 line-clamp-2 mt-1">{msg.message}</p>
                                </div>
                            </div>
                        )) : (
                            <p className="text-gray-500 text-sm text-center py-4">No messages yet.</p>
                        )}
                    </div>
                </motion.div>
            </div>
        </motion.div>
    );
};

export default Dashboard;
