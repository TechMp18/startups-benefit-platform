'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/Button';
import { useAuth } from '@/context/AuthContext';
import api from '@/lib/api';
import { useRouter } from 'next/navigation';

export default function AddDealPage() {
    const { user, loading: authLoading } = useAuth();
    const router = useRouter();
    const [formData, setFormData] = useState({
        title: '',
        description: '',
        category: 'Other',
        discountCode: '',
        link: '',
        conditions: '', // Comma separated
        value: '',
        isLocked: false,
        logo: 'https://via.placeholder.com/150'
    });
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        const { name, value, type } = e.target;
        // Handle checkbox separately if needed, but for now simple inputs
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleCheckbox = (e: React.ChangeEvent<HTMLInputElement>) => {
        setFormData(prev => ({ ...prev, isLocked: e.target.checked }));
    }

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setError('');
        setSuccess('');

        try {
            // Parse conditions string to array if implemented in backend, 
            // but current backend Model might just take strings or we didn't strictly type it array yet.
            // Looking at Model, conditions isn't explicitly defined in Schema I saw earlier? 
            // Wait, I saw Deal.js file content earlier. 
            // DealSchema had: title, description, discountCode, link, category, isLocked, logo, createdAt.
            // It DID NOT have 'conditions' or 'value'. 
            // So I will just send what the model expects.

            const payload = {
                ...formData
            };

            await api.post('/deals', payload);
            setSuccess('Deal created successfully!');
            setTimeout(() => router.push('/deals'), 1500);
        } catch (err: any) {
            setError(err.response?.data?.error || 'Failed to create deal');
        } finally {
            setLoading(false);
        }
    };

    if (authLoading) return <div>Loading...</div>;
    if (!user) {
        router.push('/login');
        return null;
    }

    return (
        <div className="min-h-screen bg-gray-50 dark:bg-black py-12">
            <div className="max-w-2xl mx-auto px-4">
                <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-8">Add New Deal</h1>

                <form onSubmit={handleSubmit} className="space-y-6 bg-white dark:bg-gray-800 p-8 rounded-xl shadow-lg">
                    {error && <div className="bg-red-50 text-red-500 p-3 rounded">{error}</div>}
                    {success && <div className="bg-green-50 text-green-500 p-3 rounded">{success}</div>}

                    <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Title</label>
                        <input name="title" required value={formData.title} onChange={handleChange} className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 dark:bg-gray-700 dark:border-gray-600 dark:text-white" />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Description</label>
                        <textarea name="description" required value={formData.description} onChange={handleChange} rows={3} className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 dark:bg-gray-700 dark:border-gray-600 dark:text-white" />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Category</label>
                            <select name="category" value={formData.category} onChange={handleChange} className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 dark:bg-gray-700 dark:border-gray-600 dark:text-white">
                                <option value="Other">Other</option>
                                <option value="Cloud">Cloud</option>
                                <option value="Marketing">Marketing</option>
                                <option value="Productivity">Productivity</option>
                                <option value="Analytics">Analytics</option>
                            </select>
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Logo URL</label>
                            <input name="logo" value={formData.logo} onChange={handleChange} className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 dark:bg-gray-700 dark:border-gray-600 dark:text-white" />
                        </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Discount Code</label>
                            <input name="discountCode" required value={formData.discountCode} onChange={handleChange} className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 dark:bg-gray-700 dark:border-gray-600 dark:text-white" />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Link</label>
                            <input name="link" required value={formData.link} onChange={handleChange} className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 dark:bg-gray-700 dark:border-gray-600 dark:text-white" />
                        </div>
                    </div>

                    <div className="flex items-center">
                        <input type="checkbox" name="isLocked" checked={formData.isLocked} onChange={handleCheckbox} className="h-4 w-4 text-indigo-600" />
                        <label className="ml-2 block text-sm text-gray-900 dark:text-white">Is Locked (Premium)?</label>
                    </div>

                    <Button type="submit" disabled={loading} className="w-full">
                        {loading ? 'Creating...' : 'Create Deal'}
                    </Button>
                </form>
            </div>
        </div>
    );
}
