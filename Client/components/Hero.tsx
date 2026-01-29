'use client';

import { motion } from 'framer-motion';
import { Button } from '@/components/ui/Button';
import Link from 'next/link';
import { ArrowRight, CheckCircle2 } from 'lucide-react';

const Hero = () => {
    return (
        <section className="relative overflow-hidden bg-white dark:bg-dark pt-16 pb-32 space-y-24">
            {/* Background Gradients */}
            <div className="absolute top-0 left-0 -translate-x-[50%] -translate-y-[50%] w-[500px] h-[500px] rounded-full bg-indigo-500/20 blur-3xl" />
            <div className="absolute bottom-0 right-0 translate-x-[50%] translate-y-[50%] w-[500px] h-[500px] rounded-full bg-pink-500/20 blur-3xl" />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

                    {/* Left Content */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5 }}
                        className="space-y-8"
                    >
                        <div className="inline-flex items-center space-x-2 bg-indigo-50 dark:bg-indigo-900/30 px-3 py-1 rounded-full border border-indigo-100 dark:border-indigo-800">
                            <span className="bg-indigo-600 text-white text-xs font-bold px-2 py-0.5 rounded-full">NEW</span>
                            <span className="text-sm text-indigo-700 dark:text-indigo-300 font-medium">Platform for Founders</span>
                        </div>

                        <h1 className="text-5xl md:text-6xl font-extrabold tracking-tight text-gray-900 dark:text-white leading-tight">
                            Unlock Exclusive <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-pink-500">SaaS Deals</span> for Your Startup.
                        </h1>

                        <p className="text-lg text-gray-600 dark:text-gray-300 max-w-xl leading-relaxed">
                            Stop paying full price for tools. Get access to over $100k in savings on AWS, HubSpot, Notion, and more. Verified deals for verified founders.
                        </p>

                        <div className="flex flex-col sm:flex-row gap-4">
                            <Link href="/deals">
                                <Button size="lg" className="w-full sm:w-auto h-12 text-base shadow-xl shadow-indigo-500/20">
                                    Explore Deals <ArrowRight className="ml-2 w-4 h-4" />
                                </Button>
                            </Link>
                            <Link href="/register">
                                <Button variant="outline" size="lg" className="w-full sm:w-auto h-12 text-base">
                                    Join for Free
                                </Button>
                            </Link>
                        </div>

                        <div className="pt-8 border-t border-gray-100 dark:border-gray-800 flex items-center gap-6 text-sm text-gray-500 dark:text-gray-400">
                            <div className="flex items-center gap-2">
                                <CheckCircle2 className="w-4 h-4 text-green-500" />
                                <span>Verified Partners</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <CheckCircle2 className="w-4 h-4 text-green-500" />
                                <span>Instant Access</span>
                            </div>
                        </div>
                    </motion.div>

                    {/* Right Visual (3D-ish Card Stack) */}
                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.7, delay: 0.2 }}
                        className="relative hidden lg:block"
                    >
                        <div className="relative w-full h-[500px] perspective-1000">
                            {/* Abstract Cards */}
                            <motion.div
                                animate={{ y: [0, -20, 0] }}
                                transition={{ repeat: Infinity, duration: 6, ease: "easeInOut" }}
                                className="absolute top-10 right-10 w-72 h-80 bg-white dark:bg-slate-800 rounded-2xl shadow-2xl border border-gray-100 dark:border-gray-700 p-6 z-20"
                            >
                                <div className="w-12 h-12 bg-orange-100 rounded-lg mb-4 flex items-center justify-center text-2xl">☁️</div>
                                <div className="h-4 w-32 bg-gray-100 dark:bg-gray-700 rounded mb-2"></div>
                                <div className="h-3 w-48 bg-gray-50 dark:bg-gray-800 rounded"></div>
                                <div className="mt-8 p-4 bg-orange-50 dark:bg-orange-900/20 rounded-xl">
                                    <p className="text-orange-600 dark:text-orange-400 font-bold">$5,000 Credits</p>
                                </div>
                            </motion.div>

                            <motion.div
                                animate={{ y: [0, 20, 0] }}
                                transition={{ repeat: Infinity, duration: 7, ease: "easeInOut", delay: 1 }}
                                className="absolute top-32 right-48 w-72 h-80 bg-white dark:bg-slate-800 rounded-2xl shadow-2xl border border-gray-100 dark:border-gray-700 p-6 z-10 opacity-90 scale-95"
                            >
                                <div className="w-12 h-12 bg-blue-100 rounded-lg mb-4 flex items-center justify-center text-2xl">📊</div>
                                <div className="h-4 w-32 bg-gray-100 dark:bg-gray-700 rounded mb-2"></div>
                                <div className="h-3 w-48 bg-gray-50 dark:bg-gray-800 rounded"></div>
                                <div className="mt-8 p-4 bg-blue-50 dark:bg-blue-900/20 rounded-xl">
                                    <p className="text-blue-600 dark:text-blue-400 font-bold">50% OFF</p>
                                </div>
                            </motion.div>
                        </div>
                    </motion.div>

                </div>
            </div>
        </section>
    );
};

export default Hero;
