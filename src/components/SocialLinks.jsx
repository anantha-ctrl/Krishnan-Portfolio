import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Twitter, Instagram, Youtube, Mail, Linkedin, Github } from 'lucide-react';
import axios from 'axios';

const SocialLinks = () => {
    const [links, setLinks] = useState([]);

    useEffect(() => {
        const fetchLinks = async () => {
            try {
                const res = await axios.get('/api/get_profile.php');
                const p = res.data;

                const allLinks = [
                    { icon: Linkedin, color: '#0077b5', url: p.social_linkedin, delay: 0 },
                    { icon: Github, color: '#ffffff', url: p.social_github, delay: 0.1 },
                    { icon: Twitter, color: '#1DA1F2', url: p.social_twitter, delay: 0.2 },
                    { icon: Instagram, color: '#E1306C', url: p.social_instagram, delay: 0.3 },
                    { icon: Youtube, color: '#FF0000', url: p.social_youtube, delay: 0.4 },
                    { icon: Mail, color: '#ffffff', url: p.social_email ? `mailto:${p.social_email}` : '', delay: 0.5 }
                ];

                setLinks(allLinks.filter(item => item.url && item.url.trim() !== ''));
            } catch (e) {
                console.error("Failed to load social links", e);
            }
        };
        fetchLinks();
    }, []);

    if (links.length === 0) return null;

    return (
        <div className="flex gap-4">
            {links.map((item, index) => (
                <motion.a
                    key={index}
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    initial={{ scale: 0, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ type: "spring", stiffness: 260, damping: 20, delay: 1.5 + item.delay }}
                    whileHover={{ scale: 1.2, rotate: 10, color: item.color }}
                    className="text-gray-400 p-2 hover:bg-white/5 rounded-full transition-colors"
                >
                    <item.icon size={20} />
                </motion.a>
            ))}
        </div>
    );
};

export default SocialLinks;
