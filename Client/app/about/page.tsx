import Link from 'next/link';
import { Button } from '@/components/ui/Button';
import { CheckCircle2, Search, Lock, UserPlus } from 'lucide-react';

export default function AboutPage() {
    const steps = [
        {
            icon: <UserPlus className="w-12 h-12 text-indigo-600 mb-4" />,
            title: "1. Create an Account",
            description: "Sign up for free to access our exclusive startup deals. Verification takes less than 24 hours."
        },
        {
            icon: <Search className="w-12 h-12 text-indigo-600 mb-4" />,
            title: "2. Browse Deals",
            description: "Explore hundreds of discounts on top SaaS tools like AWS, HubSpot, and Notion."
        },
        {
            icon: <Lock className="w-12 h-12 text-indigo-600 mb-4" />,
            title: "3. Verify & Claim",
            description: "Unlock premium deals once your startup status is verified. Get instant access codes."
        },
        {
            icon: <CheckCircle2 className="w-12 h-12 text-indigo-600 mb-4" />,
            title: "4. Grow Faster",
            description: "Use your savings to extend your runway and scale your business efficiently."
        }
    ];

    return (
        <div className="min-h-screen bg-gray-50 dark:bg-black py-24">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

                {/* Header */}
                <div className="text-center max-w-3xl mx-auto mb-20">
                    <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 dark:text-white mb-6">
                        How <span className="text-indigo-600">StartupDeals</span> Works
                    </h1>
                    <p className="text-xl text-gray-600 dark:text-gray-300">
                        We partner with leading tech companies to bring you the best tools at the lowest prices. Here is how you can start saving today.
                    </p>
                </div>

                {/* Steps Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-20">
                    {steps.map((step, index) => (
                        <div key={index} className="bg-white dark:bg-gray-800 p-8 rounded-2xl shadow-lg border border-gray-100 dark:border-gray-700 text-center hover:transform hover:-translate-y-1 transition-transform duration-300">
                            <div className="flex justify-center">
                                {step.icon}
                            </div>
                            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">{step.title}</h3>
                            <p className="text-gray-600 dark:text-gray-400">
                                {step.description}
                            </p>
                        </div>
                    ))}
                </div>

                {/* FAQ / Value Prop */}
                <div className="bg-indigo-600 rounded-3xl p-12 text-center text-white">
                    <h2 className="text-3xl font-bold mb-6">Ready to start saving?</h2>
                    <p className="text-lg text-indigo-100 mb-8 max-w-2xl mx-auto">
                        Join thousands of founders who are building their startups with the best tools in the industry.
                    </p>
                    <div className="flex justify-center gap-4">
                        <Link href="/register">
                            <Button size="lg" className="bg-white text-indigo-600 hover:bg-gray-100 border-none">
                                Get Started Now
                            </Button>
                        </Link>
                        <Link href="/deals">
                            <Button variant="outline" size="lg" className="text-white border-white hover:bg-white/10 dark:text-white">
                                Browse All Deals
                            </Button>
                        </Link>
                    </div>
                </div>

            </div>
        </div>
    );
}
