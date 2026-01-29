'use client';

import { Button } from '@/components/ui/Button';
import { Lock, Unlock, ArrowRight, ExternalLink } from 'lucide-react';
import Link from 'next/link';
import { motion } from 'framer-motion';

interface DealCardProps {
    id: string;
    title: string;
    description: string;
    category: string;
    discountCode?: string; // Only present if unlocked/claimed
    isLocked: boolean;
    logo?: string;
}

const DealCard = ({ id, title, description, category, discountCode, isLocked, logo }: DealCardProps) => {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            whileHover={{ y: -5 }}
            className="bg-white dark:bg-gray-800 rounded-xl shadow-lg border border-gray-100 dark:border-gray-700 overflow-hidden flex flex-col h-full transition-all duration-300 hover:shadow-xl"
        >
            <div className="p-6 flex-1">
                <div className="flex justify-between items-start mb-4">
                    <div className="w-12 h-12 bg-gray-100 dark:bg-gray-700 rounded-lg flex items-center justify-center text-xl font-bold">
                        {logo && logo !== 'no-photo.jpg' ? (
                            <img src={logo} alt={title} className="w-8 h-8 object-contain" />
                        ) : (
                            title.charAt(0)
                        )}
                    </div>
                    <span className={`px-2 py-1 rounded-full text-xs font-semibold ${isLocked
                            ? 'bg-red-100 text-red-600 dark:bg-red-900/30 dark:text-red-400'
                            : 'bg-green-100 text-green-600 dark:bg-green-900/30 dark:text-green-400'
                        }`}>
                        {category}
                    </span>
                </div>

                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">{title}</h3>
                <p className="text-gray-600 dark:text-gray-400 text-sm line-clamp-3 mb-4">
                    {description}
                </p>

                {/* Status Indicator */}
                <div className="flex items-center gap-2 text-sm font-medium mb-4">
                    {isLocked ? (
                        <div className="flex items-center text-amber-600 dark:text-amber-500">
                            <Lock className="w-4 h-4 mr-1" />
                            Locked Deal
                        </div>
                    ) : (
                        <div className="flex items-center text-green-600 dark:text-green-500">
                            <Unlock className="w-4 h-4 mr-1" />
                            Unlocked
                        </div>
                    )}
                </div>
            </div>

            <div className="p-4 bg-gray-50 dark:bg-gray-900/50 border-t border-gray-100 dark:border-gray-700">
                <Link href={`/deals/${id}`} className="w-full">
                    <Button className="w-full" variant={isLocked ? "outline" : "default"}>
                        {isLocked ? (
                            <>View Details <ArrowRight className="w-4 h-4 ml-2" /></>
                        ) : (
                            <>Claim Now <ExternalLink className="w-4 h-4 ml-2" /></>
                        )}
                    </Button>
                </Link>
            </div>
        </motion.div>
    );
};

export default DealCard;
