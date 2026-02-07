import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Trash2 } from 'lucide-react';

const Messages = () => {
    const [messages, setMessages] = useState([]);

    const fetchMessages = async () => {
        try {
            const res = await axios.get('/api/admin_messages.php');
            setMessages(res.data);
        } catch (e) {
            console.error(e);
        }
    };

    useEffect(() => { fetchMessages(); }, []);

    const handleDelete = async (id) => {
        if (!window.confirm('Delete this message?')) return;
        try {
            await axios.delete(`/api/admin_messages.php?id=${id}`);
            fetchMessages();
        } catch (e) { console.error(e); }
    };

    return (
        <div>
            <h1 className="text-3xl font-bold mb-8">Messages</h1>

            <div className="space-y-4">
                {messages.length === 0 && <p className="text-gray-500">No messages yet.</p>}
                {messages.map(msg => (
                    <div key={msg.id} className="bg-gray-900 border border-white/10 p-6 rounded-lg">
                        <div className="flex justify-between items-start mb-4">
                            <div>
                                <h3 className="font-bold text-lg">{msg.name}</h3>
                                <p className="text-gray-400 text-sm">{msg.email}</p>
                                <p className="text-gray-600 text-xs mt-1">{new Date(msg.created_at).toLocaleString()}</p>
                            </div>
                            <button onClick={() => handleDelete(msg.id)} className="text-red-500 hover:bg-white/10 p-2 rounded"><Trash2 size={20} /></button>
                        </div>
                        <p className="text-gray-300 leading-relaxed bg-black/50 p-4 rounded border border-white/5">
                            {msg.message}
                        </p>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Messages;
