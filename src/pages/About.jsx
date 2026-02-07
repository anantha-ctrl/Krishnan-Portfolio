import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { motion } from 'framer-motion';
import * as Icons from 'lucide-react';

const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
};

const About = () => {
    const [profile, setProfile] = useState(null);
    const [tools, setTools] = useState([]);

    useEffect(() => {
        // Fetch Profile Data
        axios.get('/api/get_profile.php')
            .then(res => setProfile(res.data))
            .catch(e => console.error(e));

        // Fetch Tools Data
        axios.get('/api/get_tools.php')
            .then(res => setTools(res.data))
            .catch(e => console.error(e));
    }, []);

    // Icon helper
    const IconPreview = ({ name, size = 32, className = "" }) => {
        const Icon = Icons[name] || Icons.HelpCircle;
        return <Icon size={size} className={className} />;
    };

    if (!profile) return <div className="min-h-screen bg-black flex items-center justify-center text-white">Loading...</div>;

    return (
        <div className="pt-32 pb-20 min-h-screen bg-black text-white">
            <div className="container max-w-6xl">

                {/* Intro Section with Photo */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center mb-20">
                    {/* Left: Text Content */}
                    <motion.div
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true }}
                        transition={{ staggerChildren: 0.1 }}
                        className="space-y-8"
                    >
                        <motion.h1 variants={itemVariants} className="text-5xl md:text-7xl font-bold font-heading">
                            Behind the <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-purple-600">Cut</span>
                        </motion.h1>

                        <motion.div variants={itemVariants} className="space-y-6 text-lg text-gray-300 font-light leading-relaxed">
                            {/* Handle potentially multiple paragraphs if we wanted, but text-area is usually one block with newlines */}
                            <p className="whitespace-pre-wrap">{profile.bio_text}</p>
                        </motion.div>

                        <motion.div variants={itemVariants} className="pt-4">
                            <a
                                href={profile.resume_url || '#'}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-3 px-8 py-4 bg-white text-black font-bold uppercase tracking-widest hover:bg-gray-200 transition-all rounded-full group"
                            >
                                <Icons.Download size={20} className="group-hover:translate-y-1 transition-transform" />
                                Download Resume
                            </a>
                        </motion.div>
                    </motion.div>

                    {/* Right: Photo */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9, rotate: -3 }}
                        whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, ease: "backOut" }}
                        className="relative"
                    >
                        {/* Decorative background elements */}
                        <div className="absolute inset-0 bg-gradient-to-tr from-red-600 to-purple-600 rounded-2xl transform rotate-6 scale-95 opacity-50 blur-lg -z-10"></div>

                        <div className="relative rounded-2xl overflow-hidden border border-white/10 aspect-[3/4] md:aspect-square bg-gray-900">
                            {/* Placeholder image - Replace with actual photo URL */}
                            {profile.profile_photo_url ? (
                                <img
                                    src={profile.profile_photo_url}
                                    alt="Krishnan K"
                                    className="w-full h-full object-cover transition-transform duration-700 hover:scale-110"
                                />
                            ) : (
                                <div className="w-full h-full flex items-center justify-center text-gray-700">No Image</div>
                            )}
                            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"></div>
                            <div className="absolute bottom-6 left-6">
                                <h3 className="text-2xl font-bold">Krishnan K</h3>
                                <p className="text-red-500 font-medium">Creative Director & Editor</p>
                            </div>
                        </div>
                    </motion.div>
                </div>

                {/* Stats Section */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="grid grid-cols-2 md:grid-cols-4 gap-8 border-y border-white/10 py-12 mb-20"
                >
                    <div className="text-center md:text-left">
                        <h3 className="text-4xl md:text-5xl font-bold text-white mb-2">{profile.years_experience}</h3>
                        <p className="text-xs uppercase tracking-widest text-gray-500">Years Experience</p>
                    </div>
                    <div className="text-center md:text-left">
                        <h3 className="text-4xl md:text-5xl font-bold text-white mb-2">{profile.projects_completed}</h3>
                        <p className="text-xs uppercase tracking-widest text-gray-500">Projects Completed</p>
                    </div>
                    <div className="text-center md:text-left">
                        <h3 className="text-4xl md:text-5xl font-bold text-white mb-2">{profile.views_generated}</h3>
                        <p className="text-xs uppercase tracking-widest text-gray-500">Views Generated</p>
                    </div>
                    <div className="text-center md:text-left">
                        <h3 className="text-4xl md:text-5xl font-bold text-white mb-2">{profile.client_satisfaction}</h3>
                        <p className="text-xs uppercase tracking-widest text-gray-500">Client Satisfaction</p>
                    </div>
                </motion.div>

                {/* Toolkit Section */}
                <motion.div
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    transition={{ staggerChildren: 0.1 }}
                >
                    <motion.h2 variants={itemVariants} className="text-3xl md:text-4xl font-bold mb-12 text-center">
                        My <span className="text-red-500">Arsenal</span>
                    </motion.h2>

                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
                        {tools.length > 0 ? tools.map((tool) => (
                            <motion.div
                                key={tool.id}
                                variants={itemVariants}
                                whileHover={{ y: -5, backgroundColor: "rgba(255,255,255,0.1)" }}
                                className="p-6 rounded-xl bg-white/5 border border-white/5 flex flex-col items-center justify-center gap-4 text-center transition-colors group cursor-default"
                            >
                                <IconPreview name={tool.icon} className={`${tool.color} transition-transform group-hover:scale-110 duration-300`} />
                                <span className="font-medium text-sm text-gray-300 group-hover:text-white">{tool.name}</span>
                            </motion.div>
                        )) : (
                            <p className="col-span-6 text-center text-gray-500">No tools configured.</p>
                        )}
                    </div>
                </motion.div>

            </div>
        </div>
    );
};

export default About;
