import React, { useState, useEffect } from 'react';
import axios from 'axios';
import * as Icons from 'lucide-react';

const Footer = () => {
    const [socials, setSocials] = useState({});

    useEffect(() => {
        axios.get('/api/get_profile.php')
            .then(res => setSocials(res.data))
            .catch(e => console.error(e));
    }, []);

    return (
        <footer className="bg-black border-t border-white/10 py-16">
            <div className="container flex flex-col md:flex-row justify-between items-center gap-8">
                <div className="text-center md:text-left">
                    <h2 className="text-2xl font-bold font-heading mb-2">KRISHNAN K</h2>
                    <p className="text-gray-500 max-w-xs">
                        Visual storytelling for brands, creators, and visionaries.
                    </p>
                </div>

                <div className="flex gap-6">
                    {socials.social_linkedin && (
                        <a href={socials.social_linkedin} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white transition-colors"><Icons.Linkedin size={24} /></a>
                    )}
                    {socials.social_github && (
                        <a href={socials.social_github} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white transition-colors"><Icons.Github size={24} /></a>
                    )}
                    {socials.social_email && (
                        <a href={`mailto:${socials.social_email}`} className="text-gray-400 hover:text-white transition-colors"><Icons.Mail size={24} /></a>
                    )}
                    {socials.social_twitter && (
                        <a href={socials.social_twitter} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white transition-colors"><Icons.Twitter size={24} /></a>
                    )}
                    {socials.social_instagram && (
                        <a href={socials.social_instagram} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white transition-colors"><Icons.Instagram size={24} /></a>
                    )}
                    {socials.social_youtube && (
                        <a href={socials.social_youtube} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white transition-colors"><Icons.Youtube size={24} /></a>
                    )}
                </div>
            </div>
            <div className="container mt-12 pt-8 border-t border-white/5 text-center text-gray-600 text-sm">
                &copy; {new Date().getFullYear()} Krishnan Portfolio.All rights reserved. Designed and Developed by <a href="https://anantha-kumar-g.netlify.app/"> Anantha Kumar G</a>.
            </div>
        </footer>
    );
};

export default Footer;
