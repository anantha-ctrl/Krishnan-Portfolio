import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const Portfolio = () => {
    const [items, setItems] = useState([]);
    const [filter, setFilter] = useState('All');
    const [categories, setCategories] = useState(['All']);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        setLoading(true);
        axios.get('/api/get_portfolio.php')
            .then(res => {
                if (Array.isArray(res.data)) {
                    setItems(res.data);
                    const cats = ['All', ...new Set(res.data.map(item => item.category))];
                    setCategories(cats);
                }
            })
            .catch(err => console.error(err))
            .finally(() => setLoading(false));
    }, []);

    const filteredItems = filter === 'All' ? items : items.filter(item => item.category === filter);

    return (
        <div className="pt-32 pb-20 min-h-screen bg-black">
            <div className="container">
                <h1 className="text-5xl md:text-7xl font-bold mb-12 text-center">Selected Work</h1>

                {/* Filter */}
                <div className="flex flex-wrap justify-center gap-4 mb-16">
                    {categories.map(cat => (
                        <button
                            key={cat}
                            onClick={() => setFilter(cat)}
                            className={`px-6 py-2 rounded-full border transition-all ${filter === cat ? 'bg-white text-black border-white' : 'bg-transparent text-gray-400 border-gray-700 hover:border-white hover:text-white'}`}
                        >
                            {cat}
                        </button>
                    ))}
                </div>

                {loading ? (
                    <div className="flex justify-center py-20">
                        <div className="w-12 h-12 border-4 border-white/20 border-t-red-500 rounded-full animate-spin"></div>
                    </div>
                ) : (
                    /* Grid */
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                        {filteredItems.map((item) => (
                            <motion.div
                                layout
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                exit={{ opacity: 0 }}
                                key={item.id}
                                className="group cursor-pointer"
                            >
                                <Link to={`/project/${item.id}`}>
                                    <div className="relative aspect-video bg-gray-900 rounded-lg overflow-hidden mb-4 border border-white/5">
                                        {/* Embed iframe if video_url is valid, or just generic placeholder */}
                                        {/* For portfolio grid, usually we show thumbnail. Since we might not have thumbnails, allow iframe but with pointer-events-none or similar for preview? Or just img.
                                        For this demo, if thumbnail_url is empty, we just show a placeholder pattern.
                                    */}
                                        {item.thumbnail_url ? (
                                            <img src={item.thumbnail_url} alt={item.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                                        ) : (
                                            <div className="w-full h-full flex items-center justify-center bg-gray-800">
                                                <span className="text-gray-500 text-sm">Preview</span>
                                            </div>
                                        )}
                                        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                                            <span className="text-white uppercase tracking-widest text-sm border border-white px-4 py-2">View Project</span>
                                        </div>
                                    </div>
                                    <h3 className="text-2xl font-bold group-hover:text-red-500 transition-colors">{item.title}</h3>
                                    <p className="text-gray-400">{item.category}</p>
                                </Link>
                            </motion.div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};

export default Portfolio;
