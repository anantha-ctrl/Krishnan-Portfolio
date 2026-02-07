import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Save, Plus, Trash2, Edit2, X } from 'lucide-react';
import * as Icons from 'lucide-react';

const ManageProfile = () => {
    // Profile Settings State
    const [settings, setSettings] = useState({
        profile_photo_url: '',
        resume_url: '',
        bio_text: '',
        years_experience: '',
        projects_completed: '',
        views_generated: '',
        client_satisfaction: '',
        social_linkedin: '',
        social_github: '',
        social_email: '',
        social_instagram: '',
        social_twitter: '',
        social_youtube: ''
    });
    const [settingsLoading, setSettingsLoading] = useState(false);

    // Tools State
    const [tools, setTools] = useState([]);
    const [editingTool, setEditingTool] = useState(null);
    const [isToolModalOpen, setIsToolModalOpen] = useState(false);
    const [toolForm, setToolForm] = useState({ name: '', icon: 'Scissors', color: 'text-white' });

    // Fetch Data
    useEffect(() => {
        fetchSettings();
        fetchTools();
    }, []);

    const fetchSettings = async () => {
        try {
            const res = await axios.get('/api/admin_profile.php');
            setSettings(prev => ({ ...prev, ...res.data }));
        } catch (e) { console.error(e); }
    };

    const fetchTools = async () => {
        try {
            const res = await axios.get('/api/admin_tools.php');
            setTools(res.data);
        } catch (e) { console.error(e); }
    };

    // Settings Handlers
    const handleSettingChange = (e) => {
        setSettings({ ...settings, [e.target.name]: e.target.value });
    };

    const handlePhotoUpload = async (e) => {
        const file = e.target.files[0];
        if (!file) return;

        const formData = new FormData();
        formData.append('file', file);

        try {
            const res = await axios.post('/api/upload.php', formData, {
                headers: { 'Content-Type': 'multipart/form-data' }
            });
            if (res.data.success) {
                setSettings(prev => ({ ...prev, profile_photo_url: res.data.url }));
                alert('Image uploaded! Click Save Changes to commit.');
            }
        } catch (err) {
            console.error(err);
            alert('Upload failed: ' + (err.response?.data?.error || err.message));
        }
    };

    const handleResumeUpload = async (e) => {
        const file = e.target.files[0];
        if (!file) return;

        const formData = new FormData();
        formData.append('file', file);

        try {
            const res = await axios.post('/api/upload.php', formData, {
                headers: { 'Content-Type': 'multipart/form-data' }
            });
            if (res.data.success) {
                setSettings(prev => ({ ...prev, resume_url: res.data.url }));
                alert('Resume uploaded! Click Save Changes to commit.');
            }
        } catch (err) {
            console.error(err);
            alert('Upload failed: ' + (err.response?.data?.error || err.message));
        }
    };

    const saveSettings = async (e) => {
        e.preventDefault();
        setSettingsLoading(true);
        try {
            await axios.post('/api/admin_profile.php', settings);
            alert('Profile settings saved!');
        } catch (e) {
            console.error(e);
            alert('Failed to save settings');
        } finally {
            setSettingsLoading(false);
        }
    };

    // Tools Handlers
    const handleToolSubmit = async (e) => {
        e.preventDefault();
        try {
            if (editingTool) {
                await axios.put('/api/admin_tools.php', { ...toolForm, id: editingTool.id });
            } else {
                await axios.post('/api/admin_tools.php', toolForm);
            }
            setIsToolModalOpen(false);
            fetchTools();
        } catch (e) { console.error(e); }
    };

    const deleteTool = async (id) => {
        if (!window.confirm('Delete this tool?')) return;
        try {
            await axios.delete(`/api/admin_tools.php?id=${id}`);
            fetchTools();
        } catch (e) { console.error(e); }
    };

    const openToolModal = (tool = null) => {
        if (tool) {
            setEditingTool(tool);
            setToolForm(tool);
        } else {
            setEditingTool(null);
            setToolForm({ name: '', icon: 'Scissors', color: 'text-white' });
        }
        setIsToolModalOpen(true);
    };

    // Icon Preview Helper
    const IconPreview = ({ name, size = 20, className = "" }) => {
        const Icon = Icons[name] || Icons.HelpCircle;
        return <Icon size={size} className={className} />;
    };

    return (
        <div className="space-y-12 pb-20">
            {/* Section 1: Profile Settings */}
            <div className="bg-gray-900 border border-white/10 p-8 rounded-2xl">
                <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
                    <Edit2 size={24} className="text-blue-500" /> General Profile
                </h2>
                <form onSubmit={saveSettings} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                            <label className="block text-gray-400 text-sm mb-1">Profile Photo (Upload or URL)</label>
                            <div className="flex gap-2">
                                <input
                                    type="text"
                                    name="profile_photo_url"
                                    value={settings.profile_photo_url}
                                    onChange={handleSettingChange}
                                    placeholder="https://..."
                                    className="w-full bg-black border border-white/10 rounded px-4 py-2 text-white"
                                />
                                <div className="relative overflow-hidden">
                                    <button type="button" className="bg-white/10 hover:bg-white/20 text-white px-4 py-2 rounded h-full whitespace-nowrap transition-colors">
                                        Upload
                                    </button>
                                    <input
                                        type="file"
                                        accept="image/*"
                                        onChange={handlePhotoUpload}
                                        className="absolute inset-0 opacity-0 cursor-pointer"
                                    />
                                </div>
                            </div>
                        </div>
                        <div>
                            <label className="block text-gray-400 text-sm mb-1">Resume (Upload or URL)</label>
                            <div className="flex gap-2">
                                <input
                                    type="text"
                                    name="resume_url"
                                    value={settings.resume_url}
                                    onChange={handleSettingChange}
                                    placeholder="/resume.pdf"
                                    className="w-full bg-black border border-white/10 rounded px-4 py-2 text-white"
                                />
                                <div className="relative overflow-hidden">
                                    <button type="button" className="bg-white/10 hover:bg-white/20 text-white px-4 py-2 rounded h-full whitespace-nowrap transition-colors">
                                        Upload
                                    </button>
                                    <input
                                        type="file"
                                        accept=".pdf"
                                        onChange={handleResumeUpload}
                                        className="absolute inset-0 opacity-0 cursor-pointer"
                                    />
                                </div>
                            </div>
                        </div>
                    </div>

                    <div>
                        <label className="block text-gray-400 text-sm mb-1">Bio Text</label>
                        <textarea
                            name="bio_text"
                            value={settings.bio_text}
                            onChange={handleSettingChange}
                            rows="4"
                            className="w-full bg-black border border-white/10 rounded px-4 py-2 text-white"
                        ></textarea>
                    </div>

                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                        <div>
                            <label className="block text-gray-400 text-xs mb-1">Years Exp</label>
                            <input type="text" name="years_experience" value={settings.years_experience} onChange={handleSettingChange} className="w-full bg-black border border-white/10 rounded px-3 py-2 text-white" />
                        </div>
                        <div>
                            <label className="block text-gray-400 text-xs mb-1">Projects</label>
                            <input type="text" name="projects_completed" value={settings.projects_completed} onChange={handleSettingChange} className="w-full bg-black border border-white/10 rounded px-3 py-2 text-white" />
                        </div>
                        <div>
                            <label className="block text-gray-400 text-xs mb-1">Views</label>
                            <input type="text" name="views_generated" value={settings.views_generated} onChange={handleSettingChange} className="w-full bg-black border border-white/10 rounded px-3 py-2 text-white" />
                        </div>
                        <div>
                            <label className="block text-gray-400 text-xs mb-1">Satisfaction</label>
                            <input type="text" name="client_satisfaction" value={settings.client_satisfaction} onChange={handleSettingChange} className="w-full bg-black border border-white/10 rounded px-3 py-2 text-white" />
                        </div>
                    </div>

                    <div className="border-t border-white/10 pt-6 mt-6">
                        <h3 className="text-gray-400 font-bold mb-4 uppercase text-xs tracking-widest">Social Links</h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div>
                                <label className="block text-gray-400 text-xs mb-1">LinkedIn URL</label>
                                <div className="flex items-center bg-black border border-white/10 rounded px-3 py-2">
                                    <Icons.Linkedin size={16} className="text-gray-500 mr-2" />
                                    <input type="text" name="social_linkedin" value={settings.social_linkedin || ''} onChange={handleSettingChange} className="bg-transparent border-none text-white w-full focus:outline-none text-sm" placeholder="https://linkedin.com/in/..." />
                                </div>
                            </div>
                            <div>
                                <label className="block text-gray-400 text-xs mb-1">GitHub URL</label>
                                <div className="flex items-center bg-black border border-white/10 rounded px-3 py-2">
                                    <Icons.Github size={16} className="text-gray-500 mr-2" />
                                    <input type="text" name="social_github" value={settings.social_github || ''} onChange={handleSettingChange} className="bg-transparent border-none text-white w-full focus:outline-none text-sm" placeholder="https://github.com/..." />
                                </div>
                            </div>
                            <div>
                                <label className="block text-gray-400 text-xs mb-1">Email Address</label>
                                <div className="flex items-center bg-black border border-white/10 rounded px-3 py-2">
                                    <Icons.Mail size={16} className="text-gray-500 mr-2" />
                                    <input type="text" name="social_email" value={settings.social_email || ''} onChange={handleSettingChange} className="bg-transparent border-none text-white w-full focus:outline-none text-sm" placeholder="you@example.com" />
                                </div>
                            </div>
                            <div>
                                <label className="block text-gray-400 text-xs mb-1">Instagram URL</label>
                                <div className="flex items-center bg-black border border-white/10 rounded px-3 py-2">
                                    <Icons.Instagram size={16} className="text-gray-500 mr-2" />
                                    <input type="text" name="social_instagram" value={settings.social_instagram || ''} onChange={handleSettingChange} className="bg-transparent border-none text-white w-full focus:outline-none text-sm" />
                                </div>
                            </div>
                            <div>
                                <label className="block text-gray-400 text-xs mb-1">Twitter/X URL</label>
                                <div className="flex items-center bg-black border border-white/10 rounded px-3 py-2">
                                    <Icons.Twitter size={16} className="text-gray-500 mr-2" />
                                    <input type="text" name="social_twitter" value={settings.social_twitter || ''} onChange={handleSettingChange} className="bg-transparent border-none text-white w-full focus:outline-none text-sm" />
                                </div>
                            </div>
                            <div>
                                <label className="block text-gray-400 text-xs mb-1">YouTube URL</label>
                                <div className="flex items-center bg-black border border-white/10 rounded px-3 py-2">
                                    <Icons.Youtube size={16} className="text-gray-500 mr-2" />
                                    <input type="text" name="social_youtube" value={settings.social_youtube || ''} onChange={handleSettingChange} className="bg-transparent border-none text-white w-full focus:outline-none text-sm" />
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="flex justify-end">
                        <button type="submit" disabled={settingsLoading} className="bg-white text-black font-bold px-6 py-3 rounded hover:bg-gray-200 flex items-center gap-2">
                            {settingsLoading ? 'Saving...' : <><Save size={18} /> Save Changes</>}
                        </button>
                    </div>
                </form>
            </div>

            {/* Section 2: Tech Tools */}
            <div className="bg-gray-900 border border-white/10 p-8 rounded-2xl">
                <div className="flex justify-between items-center mb-6">
                    <h2 className="text-2xl font-bold flex items-center gap-2">
                        <Icons.Cpu size={24} className="text-red-500" /> Tech Arsenal
                    </h2>
                    <button onClick={() => openToolModal()} className="bg-white/10 hover:bg-white/20 text-white px-4 py-2 rounded flex items-center gap-2 transitions-colors">
                        <Plus size={18} /> Add Tool
                    </button>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
                    {tools.map(tool => (
                        <div key={tool.id} className="bg-black border border-white/10 p-4 rounded-xl flex flex-col items-center gap-3 group relative">
                            <div className="absolute top-2 right-2 flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                                <button onClick={() => openToolModal(tool)} className="p-1 hover:text-blue-400"><Edit2 size={14} /></button>
                                <button onClick={() => deleteTool(tool.id)} className="p-1 hover:text-red-500"><Trash2 size={14} /></button>
                            </div>
                            <div className={`${tool.color}`}>
                                <IconPreview name={tool.icon} size={32} />
                            </div>
                            <span className="text-sm font-medium text-center">{tool.name}</span>
                        </div>
                    ))}
                </div>
            </div>

            {/* Tool Modal */}
            {isToolModalOpen && (
                <div className="fixed inset-0 bg-black/80 flex items-center justify-center p-4 z-50">
                    <div className="bg-gray-900 border border-white/20 p-8 rounded-2xl w-full max-w-md">
                        <div className="flex justify-between items-center mb-6">
                            <h2 className="text-xl font-bold">{editingTool ? 'Edit Tool' : 'Add Tool'}</h2>
                            <button onClick={() => setIsToolModalOpen(false)}><X size={24} /></button>
                        </div>
                        <form onSubmit={handleToolSubmit} className="space-y-4">
                            <div>
                                <label className="block text-gray-400 text-sm mb-1">Tool Name</label>
                                <input required value={toolForm.name} onChange={(e) => setToolForm({ ...toolForm, name: e.target.value })} className="w-full bg-black border border-white/10 rounded p-2 text-white" />
                            </div>
                            <div>
                                <label className="block text-gray-400 text-sm mb-1">Lucide Icon Name</label>
                                <input required value={toolForm.icon} onChange={(e) => setToolForm({ ...toolForm, icon: e.target.value })} className="w-full bg-black border border-white/10 rounded p-2 text-white" />
                                <p className="text-xs text-gray-500 mt-1">Example: Scissors, Layers, Film, Cpu, Monitor</p>
                            </div>
                            <div>
                                <label className="block text-gray-400 text-sm mb-1">Color Class (Tailwind)</label>
                                <input required value={toolForm.color} onChange={(e) => setToolForm({ ...toolForm, color: e.target.value })} className="w-full bg-black border border-white/10 rounded p-2 text-white" />
                                <div className={`mt-2 p-2 rounded text-center ${toolForm.color} border border-white/10`}>Preview Color</div>
                            </div>
                            <button type="submit" className="w-full bg-white text-black font-bold py-3 rounded mt-2 hover:bg-gray-200">
                                Save Tool
                            </button>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default ManageProfile;
