import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';
import { ArrowLeft } from 'lucide-react';

const ProjectDetails = () => {
    const { id } = useParams();
    const [project, setProject] = useState(null);

    useEffect(() => {
        // In a real app, use a specific endpoint ?id=X
        axios.get('/api/get_portfolio.php')
            .then(res => {
                if (Array.isArray(res.data)) {
                    const found = res.data.find(p => p.id == id);
                    setProject(found);
                }
            })
            .catch(err => console.error(err));
    }, [id]);

    if (!project) return <div className="min-h-screen bg-black text-white flex items-center justify-center">Loading...</div>;

    return (
        <div className="pt-32 pb-20 min-h-screen bg-black text-white">
            <div className="container">
                <Link to="/portfolio" className="inline-flex items-center gap-2 text-gray-500 hover:text-white mb-8 transition-colors">
                    <ArrowLeft size={20} /> Back to Work
                </Link>

                <div className="aspect-video w-full bg-gray-900 mb-12 rounded-xl overflow-hidden shadow-2xl shadow-red-900/10">
                    <iframe
                        src={`${project.video_url}?autoplay=0`}
                        className="w-full h-full"
                        title={project.title}
                        frameBorder="0"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                    ></iframe>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
                    <div className="md:col-span-2">
                        <h1 className="text-4xl md:text-5xl font-bold mb-4">{project.title}</h1>
                        <p className="text-xl text-gray-300 leading-relaxed font-light">{project.description}</p>
                    </div>

                    <div className="space-y-8 p-8 bg-white/5 rounded-2xl border border-white/10">
                        <div>
                            <h3 className="text-sm uppercase tracking-widest text-gray-500 mb-2">Client</h3>
                            <p className="text-lg font-medium">{project.client_name}</p>
                        </div>
                        <div>
                            <h3 className="text-sm uppercase tracking-widest text-gray-500 mb-2">Role</h3>
                            <p className="text-lg font-medium">{project.role}</p>
                        </div>
                        <div>
                            <h3 className="text-sm uppercase tracking-widest text-gray-500 mb-2">Category</h3>
                            <p className="text-lg font-medium">{project.category}</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ProjectDetails;
