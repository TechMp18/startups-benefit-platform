'use client';

import Link from 'next/link';
import { Button } from './ui/Button';
import { motion } from 'framer-motion';

const Navbar = () => {
    return (
        <nav className="border-b border-gray-200 dark:border-gray-800 bg-white dark:bg-dark/80 backdrop-blur-md sticky top-0 z-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between h-16 items-center">
                    {/* Logo */}
                    <Link href="/" className="flex items-center gap-2">
                        <motion.div
                            initial={{ rotate: 0 }}
                            whileHover={{ rotate: 15 }}
                            className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center text-white font-bold"
                        >
                            S
                        </motion.div>
                        <span className="font-bold text-xl tracking-tight text-gray-900 dark:text-white">StartupDeals</span>
                    </Link>

                    {/* Links */}
                    <div className="hidden md:flex items-center space-x-8">
                        <Link href="/deals" className="text-gray-600 hover:text-indigo-600 dark:text-gray-300 dark:hover:text-white transition-colors">
                            Browse Deals
                        </Link>
                        <Link href="/about" className="text-gray-600 hover:text-indigo-600 dark:text-gray-300 dark:hover:text-white transition-colors">
                            How it works
                        </Link>
                    </div>

                    {/* Auth Buttons */}
                    <div className="flex items-center gap-4">
                        <Link href="/login">
                            <Button variant="ghost">Log in</Button>
                        </Link>
                        <Link href="/register">
                            <Button>Get Access</Button>
                        </Link>
                    </div>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
