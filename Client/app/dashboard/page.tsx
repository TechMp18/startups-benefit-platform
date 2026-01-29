'use client';

import { Button } from '@/components/ui/Button';
import Link from 'next/link';
import { User, Copy, Check } from 'lucide-react';
import { useState } from 'react';
import { useAuth } from '@/context/AuthContext';

// Mock User & Claims (Keep for now, will replace next)
const MOCK_USER = {
    name: "Alex Founder",
    email: "alex@startup.io",
    company: "NextBigThing AI",
    joined: "Jan 2024"
};

const MOCK_CLAIMS = [
    {
        id: '2',
        title: "HubSpot for Startups",
        code: "HUBSPOT30",
        link: "https://www.hubspot.com/startups",
        status: "Active",
        date: "2 days ago"
    },
    {
        id: '1',
        title: "AWS Activate",
        code: "STARTUP2024",
        link: "https://aws.amazon.com/activate/",
        status: "Pending Verification",
        date: "1 week ago"
    }
];

export default function DashboardPage() {
    const { user, logout } = useAuth();
    const [copiedId, setCopiedId] = useState<string | null>(null);

    const copyToClipboard = (code: string, id: string) => {
        navigator.clipboard.writeText(code);
        setCopiedId(id);
        setTimeout(() => setCopiedId(null), 2000);
    };

    return (
        <div className="min-h-screen bg-gray-50 dark:bg-black py-12">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

                <div className="flex flex-col md:flex-row gap-8">

                    {/* Sidebar / Profile Card */}
                    <div className="w-full md:w-1/3 space-y-6">
                        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg border border-gray-100 dark:border-gray-700 p-6">
                            <div className="flex items-center gap-4 mb-6">
                                <div className="w-16 h-16 bg-indigo-100 dark:bg-indigo-900/50 rounded-full flex items-center justify-center text-indigo-600 dark:text-indigo-400">
                                    <User className="w-8 h-8" />
                                </div>
                                <div>
                                    <h2 className="text-xl font-bold text-gray-900 dark:text-white">{user?.name || MOCK_USER.name}</h2>
                                    <p className="text-sm text-gray-500">{user?.email || MOCK_USER.email}</p>
                                    {user?.isVerified ? (
                                        <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-green-100 text-green-800 mt-1">
                                            Verified
                                        </span>
                                    ) : (
                                        <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-yellow-100 text-yellow-800 mt-1">
                                            Unverified
                                        </span>
                                    )}
                                </div>
                            </div>

                            <div className="space-y-4 pt-6 border-t border-gray-100 dark:border-gray-700">
                                <div className="flex justify-between">
                                    <span className="text-gray-500 dark:text-gray-400">Company</span>
                                    <span className="font-medium text-gray-900 dark:text-white">{MOCK_USER.company}</span>
                                </div>
                                <div className="flex justify-between">
                                    <span className="text-gray-500 dark:text-gray-400">Member Since</span>
                                    <span className="font-medium text-gray-900 dark:text-white">{MOCK_USER.joined}</span>
                                </div>
                            </div>

                            <div className="mt-8 space-y-3">
                                <Link href="/admin/add-deal">
                                    <Button variant="default" className="w-full">
                                        Add New Deal
                                    </Button>
                                </Link>
                                <Button variant="outline" onClick={logout} className="w-full text-red-500 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-900/10">
                                    Sign Out
                                </Button>
                            </div>
                        </div>
                    </div>

                    {/* Main Content / claims */}
                    <div className="w-full md:w-2/3">
                        <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">My Claimed Deals</h1>

                        <div className="space-y-4">
                            {MOCK_CLAIMS.length > 0 ? (
                                MOCK_CLAIMS.map((claim) => (
                                    <div key={claim.id} className="bg-white dark:bg-gray-800 rounded-xl shadow border border-gray-100 dark:border-gray-700 p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                                        <div>
                                            <h3 className="font-bold text-lg text-gray-900 dark:text-white">{claim.title}</h3>
                                            <div className="flex items-center gap-2 mt-1">
                                                <span className={`text-xs px-2 py-0.5 rounded-full ${claim.status === 'Active' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'
                                                    }`}>
                                                    {claim.status}
                                                </span>
                                                <span className="text-sm text-gray-500">• Claimed {claim.date}</span>
                                            </div>
                                        </div>

                                        <div className="flex items-center gap-3 w-full sm:w-auto bg-gray-50 dark:bg-gray-900 p-2 rounded-lg border border-gray-200 dark:border-gray-700">
                                            <code className="text-sm font-mono font-bold text-indigo-600 dark:text-indigo-400 px-2">
                                                {claim.code}
                                            </code>
                                            <button
                                                onClick={() => copyToClipboard(claim.code, claim.id)}
                                                className="p-1.5 hover:bg-gray-200 dark:hover:bg-gray-700 rounded-md transition-colors"
                                                title="Copy Code"
                                            >
                                                {copiedId === claim.id ? <Check className="w-4 h-4 text-green-500" /> : <Copy className="w-4 h-4 text-gray-500" />}
                                            </button>
                                        </div>
                                    </div>
                                ))
                            ) : (
                                <div className="text-center py-12 bg-white dark:bg-gray-800 rounded-xl border border-dashed border-gray-300 dark:border-gray-700">
                                    <p className="text-gray-500 mb-4">You haven't claimed any deals yet.</p>
                                    <Link href="/deals">
                                        <Button>Browse Deals</Button>
                                    </Link>
                                </div>
                            )}
                        </div>
                    </div>

                </div>
            </div>
        </div>
    );
}
