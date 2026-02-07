import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { motion } from 'framer-motion';
import { Scissors, Palette, Zap, Film } from 'lucide-react';

const iconMap = {
    'scissors': Scissors,
    'palette': Palette,
    'zap': Zap,
    'film': Film
};

const Services = () => {
    const [services, setServices] = useState([]);

    useEffect(() => {
        axios.get('/api/get_services.php')
            .then(res => setServices(res.data))
            .catch(err => console.error(err));
    }, []);

    return (
        <div className="pt-32 pb-20 min-h-screen bg-black text-white">
            <div className="container">
                <h1 className="text-5xl md:text-7xl font-bold mb-16 text-center">Services</h1>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {services.map((service, index) => {
                        const Icon = iconMap[service.icon] || Film;
                        return (
                            <motion.div
                                key={service.id}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ delay: index * 0.1 }}
                                className="p-8 border border-white/10 rounded-2xl bg-white/5 hover:bg-white/10 transition-colors"
                            >
                                <div className="mb-6 text-red-500">
                                    <Icon size={48} />
                                </div>
                                <h3 className="text-2xl font-bold mb-4">{service.title}</h3>
                                <p className="text-gray-400 leading-relaxed">{service.description}</p>
                            </motion.div>
                        );
                    })}
                </div>
            </div>
        </div>
    );
};

export default Services;
