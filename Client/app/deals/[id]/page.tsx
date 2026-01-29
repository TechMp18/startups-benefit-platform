'use client';

import { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import { Button } from '@/components/ui/Button';
import { Lock, Unlock, ArrowLeft } from 'lucide-react';
import Link from 'next/link';
import api from '@/lib/api';

interface Deal {
    _id: string;
    title: string;
    description: string;
    category: string;
    isLocked: boolean;
    logo: string;
    conditions: string[];
    value: string;
    link?: string;
    discountCode?: string;
}

export default function DealDetailsPage() {
    const { id } = useParams();
    const [deal, setDeal] = useState<Deal | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchDeal = async () => {
            try {
                // Note: In real app, we would secure this route or handle errors if deal is locked
                const res = await api.get(`/deals/${id}`);
                setDeal(res.data.data);
            } catch (err) {
                console.error("Failed to fetch deal", err);
            } finally {
                setLoading(false);
            }
        };
        fetchDeal();
    }, [id]);

    if (loading) return <div className="min-h-screen flex items-center justify-center">Loading...</div>;

    if (!deal) {
        return (
            <div className="min-h-screen flex items-center justify-center text-gray-500">
                Deal not found.
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-50 dark:bg-black py-12">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">

                <Link href="/deals" className="inline-flex items-center text-gray-500 hover:text-indigo-600 mb-8 transition-colors">
                    <ArrowLeft className="w-4 h-4 mr-2" /> Back to Deals
                </Link>

                <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl border border-gray-100 dark:border-gray-700 overflow-hidden">
                    <div className="h-48 bg-gray-100 dark:bg-gray-900 flex items-center justify-center p-8">
                        {deal.logo && <img src={deal.logo} alt={deal.title} className="max-h-full max-w-full object-contain" />}
                    </div>

                    <div className="p-8">
                        <div className="flex justify-between items-start mb-6">
                            <div>
                                <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">{deal.title}</h1>
                                <span className="inline-block px-3 py-1 rounded-full text-sm font-semibold bg-indigo-100 text-indigo-700 dark:bg-indigo-900/30 dark:text-indigo-300">
                                    {deal.category}
                                </span>
                            </div>
                            <div>
                                {deal.isLocked ? (
                                    <div className="flex items-center text-amber-600 bg-amber-50 px-3 py-1 rounded-lg border border-amber-100">
                                        <Lock className="w-4 h-4 mr-2" />
                                        Locked
                                    </div>
                                ) : (
                                    <div className="flex items-center text-green-600 bg-green-50 px-3 py-1 rounded-lg border border-green-100">
                                        <Unlock className="w-4 h-4 mr-2" />
                                        Public
                                    </div>
                                )}
                            </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                            <div className="md:col-span-2 space-y-6">
                                <section>
                                    <h2 className="text-lg font-semibold text-gray-900 dark:text-gray-200 mb-2">Description</h2>
                                    <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                                        {deal.description}
                                    </p>
                                </section>

                                <section>
                                    <h2 className="text-lg font-semibold text-gray-900 dark:text-gray-200 mb-2">Conditions</h2>
                                    <ul className="list-disc pl-5 text-gray-600 dark:text-gray-400 space-y-1">
                                        {deal.conditions?.map((c, i) => (
                                            <li key={i}>{c}</li>
                                        ))}
                                    </ul>
                                </section>
                            </div>

                            <div className="space-y-6">
                                <div className="bg-gray-50 dark:bg-gray-900 p-6 rounded-xl border border-gray-200 dark:border-gray-700">
                                    <div className="mb-4">
                                        <p className="text-sm text-gray-500">Estimated Value</p>
                                        <p className="text-2xl font-bold text-gray-900 dark:text-white">{deal.value}</p>
                                    </div>

                                    <Button size="lg" className="w-full shadow-lg shadow-indigo-500/20" disabled={deal.isLocked}>
                                        {deal.isLocked ? 'Verify to Claim' : 'Claim Deal'}
                                    </Button>

                                    {deal.isLocked && (
                                        <p className="text-xs text-center text-gray-500 mt-2">
                                            Requires confirmed startup status.
                                        </p>
                                    )}
                                </div>
                            </div>
                        </div>

                    </div>
                </div>

            </div>
        </div>
    );
}
