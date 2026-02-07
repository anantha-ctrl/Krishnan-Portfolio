import React, { useEffect, useState } from 'react';
import SocialLinks from '../components/SocialLinks';
import { motion } from 'framer-motion';
import { ArrowRight, Play } from 'lucide-react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import TextReveal from '../components/TextReveal';

gsap.registerPlugin(ScrollTrigger);

const Home = () => {
    const [featured, setFeatured] = useState([]);

    useEffect(() => {
        // Fetch featured portfolio items
        // In production, use standard fetch or axios to the PHP endpoint
        axios.get('/api/get_portfolio.php')
            .then(res => {
                if (Array.isArray(res.data)) {
                    setFeatured(res.data.filter(item => item.is_featured == 1).slice(0, 3));
                }
            })
            .catch(err => console.error(err));
    }, []);

    return (
        <div className="min-h-screen bg-black text-white">
            {/* Hero Section */}
            <section className="relative h-screen w-full flex items-center justify-center overflow-hidden">
                {/* Video Background Placeholder */}
                <div className="absolute inset-0 z-0 opacity-40">
                    {/* User should replace this with their actual showreel */}
                    <video
                        autoPlay
                        loop
                        muted
                        playsInline
                        className="w-full h-full object-cover"
                        src="https://assets.mixkit.co/videos/preview/mixkit-set-of-plateaus-seen-from-the-heights-in-a-sunset-26070-large.mp4"
                    />
                </div>

                <div className="absolute inset-0 z-0 bg-gradient-to-t from-black via-transparent to-black/30" />

                <div className="relative z-10 container text-center">
                    <motion.h1
                        initial={{ opacity: 0, y: 50 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 1, ease: 'easeOut' }}
                        className="text-6xl md:text-8xl font-bold mb-6 tracking-tighter"
                    >
                        NOT JUST AN EDITOR. <br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-purple-600">
                            A STORYTELLER.
                        </span>
                    </motion.h1>

                    <motion.p
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.5, duration: 1 }}
                        className="text-xl md:text-2xl text-gray-300 max-w-2xl mx-auto mb-10 font-light"
                    >
                        Crafting cinematic experiences through cuts, color, and motion.
                    </motion.p>


                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.8 }}
                        className="flex flex-col items-center gap-8"
                    >
                        <Link to="/portfolio" className="inline-flex items-center gap-2 px-8 py-4 bg-white text-black font-bold uppercase tracking-widest hover:bg-gray-200 transition-colors rounded-full">
                            View Work <ArrowRight size={20} />
                        </Link>

                        <SocialLinks />
                    </motion.div>
                </div>
            </section>

            {/* Featured Work Section */}
            <section className="py-32 bg-black">
                <div className="container">
                    <div className="flex justify-between items-end mb-16">
                        <TextReveal>
                            <h2 className="text-4xl md:text-5xl font-bold">Featured Projects</h2>
                        </TextReveal>
                        <Link to="/portfolio" className="hidden md:flex items-center gap-2 text-gray-400 hover:text-white transition-colors">
                            View All <ArrowRight size={16} />
                        </Link>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {featured.length > 0 ? featured.map((item, index) => (
                            <motion.div
                                key={item.id}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                                className="group cursor-pointer"
                            >
                                <div className="relative aspect-video overflow-hidden rounded-lg mb-4 bg-gray-900 border border-white/10">
                                    {/* Thumbnail or Video Preview */}
                                    {item.thumbnail_url ? (
                                        <img src={item.thumbnail_url} alt={item.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                                    ) : (
                                        <div className="w-full h-full flex items-center justify-center text-gray-700 group-hover:bg-gray-800 transition-colors">
                                            <Play size={48} />
                                        </div>
                                    )}
                                    <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                                        <span className="px-6 py-2 border border-white text-white uppercase tracking-widest text-sm hover:bg-white hover:text-black transition-colors">Watch</span>
                                    </div>
                                </div>
                                <h3 className="text-2xl font-bold mb-1 group-hover:text-red-500 transition-colors">{item.title}</h3>
                                <p className="text-gray-400 text-sm">{item.category} • {item.client_name}</p>
                            </motion.div>
                        )) : (
                            <p className="text-gray-500 col-span-3 text-center">Loading featured works...</p>
                        )}
                    </div>

                    <div className="mt-12 md:hidden text-center">
                        <Link to="/portfolio" className="inline-flex items-center gap-2 text-white border-b border-white pb-1">
                            View All Projects <ArrowRight size={16} />
                        </Link>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Home;
