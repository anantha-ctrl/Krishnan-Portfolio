import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Plus, Trash2, Edit2, X, Save } from 'lucide-react';

const ManagePortfolio = () => {
    const [items, setItems] = useState([]);
    const [editing, setEditing] = useState(null);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [formData, setFormData] = useState({
        title: '', description: '', category: 'Commercial', video_url: '', thumbnail_url: '', client_name: '', role: '', is_featured: false, sort_order: 0
    });

    const fetchItems = async () => {
        try {
            const res = await axios.get('/api/admin_portfolio.php');
            setItems(res.data);
        } catch (e) {
            console.error(e);
        }
    };

    useEffect(() => { fetchItems(); }, []);

    const handleDelete = async (id) => {
        if (!window.confirm('Delete this item?')) return;
        try {
            await axios.delete(`/api/admin_portfolio.php?id=${id}`);
            fetchItems();
        } catch (e) { console.error(e); }
    };

    const handleCreate = () => {
        setEditing(null);
        setFormData({
            title: '', description: '', category: 'Commercial', video_url: '', thumbnail_url: '', client_name: '', role: '', is_featured: false, sort_order: 0
        });
        setIsModalOpen(true);
    };

    const handleEdit = (item) => {
        setEditing(item);
        setFormData({
            ...item,
            is_featured: item.is_featured == 1
        });
        setIsModalOpen(true);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            if (editing) {
                await axios.put('/api/admin_portfolio.php', { ...formData, id: editing.id });
            } else {
                await axios.post('/api/admin_portfolio.php', formData);
            }
            setIsModalOpen(false);
            fetchItems();
        } catch (e) { console.error(e); }
    };

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: type === 'checkbox' ? checked : value
        }));
    };

    return (
        <div>
            <div className="flex justify-between items-center mb-8">
                <h1 className="text-3xl font-bold">Portfolio</h1>
                <button onClick={handleCreate} className="bg-white text-black px-4 py-2 rounded-lg font-bold flex items-center gap-2 hover:bg-gray-200">
                    <Plus size={20} /> Add Project
                </button>
            </div>

            <div className="grid grid-cols-1 gap-4">
                {items.map(item => (
                    <div key={item.id} className="bg-gray-900 border border-white/10 p-4 rounded-lg flex items-center gap-4">
                        <div className="w-24 h-16 bg-black rounded overflow-hidden flex-shrink-0">
                            {item.thumbnail_url ? <img src={item.thumbnail_url} className="w-full h-full object-cover" alt={item.title} /> : <div className="w-full h-full bg-gray-800" />}
                        </div>
                        <div className="flex-1">
                            <h3 className="font-bold text-lg">{item.title}</h3>
                            <p className="text-gray-400 text-sm">{item.category}</p>
                        </div>
                        <div className="flex gap-2">
                            <button onClick={() => handleEdit(item)} className="p-2 hover:bg-white/10 rounded text-blue-400"><Edit2 size={20} /></button>
                            <button onClick={() => handleDelete(item.id)} className="p-2 hover:bg-white/10 rounded text-red-500"><Trash2 size={20} /></button>
                        </div>
                    </div>
                ))}
            </div>

            {isModalOpen && (
                <div className="fixed inset-0 bg-black/80 flex items-center justify-center p-4 z-50">
                    <div className="bg-gray-900 border border-white/20 p-8 rounded-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
                        <div className="flex justify-between items-center mb-6">
                            <h2 className="text-2xl font-bold">{editing ? 'Edit Project' : 'New Project'}</h2>
                            <button onClick={() => setIsModalOpen(false)}><X size={24} /></button>
                        </div>

                        <form onSubmit={handleSubmit} className="space-y-4">
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm text-gray-400 mb-1">Title</label>
                                    <input required name="title" value={formData.title} onChange={handleChange} className="w-full bg-black border border-white/10 p-2 rounded text-white" />
                                </div>
                                <div>
                                    <label className="block text-sm text-gray-400 mb-1">Category</label>
                                    <input required name="category" value={formData.category} onChange={handleChange} className="w-full bg-black border border-white/10 p-2 rounded text-white" />
                                </div>
                            </div>

                            <div>
                                <label className="block text-sm text-gray-400 mb-1">Description</label>
                                <textarea name="description" value={formData.description} onChange={handleChange} rows="3" className="w-full bg-black border border-white/10 p-2 rounded text-white"></textarea>
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm text-gray-400 mb-1">Client</label>
                                    <input name="client_name" value={formData.client_name} onChange={handleChange} className="w-full bg-black border border-white/10 p-2 rounded text-white" />
                                </div>
                                <div>
                                    <label className="block text-sm text-gray-400 mb-1">Role</label>
                                    <input name="role" value={formData.role} onChange={handleChange} className="w-full bg-black border border-white/10 p-2 rounded text-white" />
                                </div>
                            </div>

                            <div>
                                <label className="block text-sm text-gray-400 mb-1">Video URL (Embed/File)</label>
                                <input required name="video_url" value={formData.video_url} onChange={handleChange} className="w-full bg-black border border-white/10 p-2 rounded text-white" />
                            </div>

                            <div>
                                <label className="block text-sm text-gray-400 mb-1">Thumbnail URL</label>
                                <input name="thumbnail_url" value={formData.thumbnail_url} onChange={handleChange} className="w-full bg-black border border-white/10 p-2 rounded text-white" />
                            </div>

                            <div className="flex gap-4 items-center">
                                <label className="flex items-center gap-2 cursor-pointer">
                                    <input type="checkbox" name="is_featured" checked={formData.is_featured} onChange={handleChange} />
                                    <span className="text-sm">Featured?</span>
                                </label>
                                <label className="flex items-center gap-2">
                                    <span className="text-sm">Sort Order:</span>
                                    <input type="number" name="sort_order" value={formData.sort_order} onChange={handleChange} className="w-16 bg-black border border-white/10 p-1 rounded text-white" />
                                </label>
                            </div>

                            <button type="submit" className="w-full bg-white text-black font-bold py-3 rounded mt-4 hover:bg-gray-200">
                                <Save size={18} className="inline mr-2" /> Save Project
                            </button>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default ManagePortfolio;
