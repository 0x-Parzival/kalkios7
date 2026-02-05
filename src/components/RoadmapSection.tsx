import React from 'react';
import { motion } from 'framer-motion';

interface Milestone {
    id: number;
    title: string;
    date: string;
    description: string;
    status: 'completed' | 'current' | 'upcoming';
    icon: string;
    progress: number;
    githubLink: string;
    area: string;
}

const milestones: Milestone[] = [
    {
        id: 1,
        title: 'ISO Builder V2',
        date: 'Q1 2026',
        description: 'Enhanced build system with reproducible outputs',
        status: 'completed',
        icon: '✅',
        progress: 100,
        githubLink: 'https://github.com/kalki-os/kalki-os/milestone/1',
        area: 'Infrastructure',
    },
    {
        id: 2,
        title: 'Kernel Hardening',
        date: 'Q2 2026',
        description: 'Security enhancements and exploit mitigations',
        status: 'current',
        icon: '🔄',
        progress: 65,
        githubLink: 'https://github.com/kalki-os/kalki-os/milestone/2',
        area: 'Security',
    },
    {
        id: 3,
        title: 'Local AI Integration',
        date: 'Q3 2026',
        description: 'Privacy-first AI models running locally',
        status: 'upcoming',
        icon: '📅',
        progress: 0,
        githubLink: 'https://github.com/kalki-os/kalki-os/milestone/3',
        area: 'Features',
    },
    {
        id: 4,
        title: 'Desktop Environment',
        date: 'Q4 2026',
        description: 'Custom DE optimized for privacy and performance',
        status: 'upcoming',
        icon: '📅',
        progress: 0,
        githubLink: 'https://github.com/kalki-os/kalki-os/milestone/4',
        area: 'UI/UX',
    },
];

const RoadmapSection: React.FC = () => {
    return (
        <section className="py-20 bg-black">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="max-w-3xl mx-auto text-center mb-16">
                    <h2 className="text-4xl font-bold mb-4">Development Roadmap</h2>
                    <p className="text-xl text-gray-400">
                        Our journey towards digital sovereignty.
                    </p>
                </div>

                <div className="max-w-4xl mx-auto space-y-6">
                    {milestones.map((milestone, index) => (
                        <motion.div
                            key={milestone.id}
                            initial={{ opacity: 0, x: -50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            viewport={{ once: true }}
                            className={`bg-gray-900/50 backdrop-blur-sm p-6 rounded-xl border ${milestone.status === 'current'
                                    ? 'border-purple-600'
                                    : 'border-gray-800'
                                }`}
                        >
                            <div className="flex items-start gap-4">
                                <div className="text-3xl">{milestone.icon}</div>
                                <div className="flex-1">
                                    <div className="flex items-center justify-between mb-2">
                                        <h3 className="text-xl font-bold">{milestone.title}</h3>
                                        <span className="text-sm text-gray-500">{milestone.date}</span>
                                    </div>
                                    <p className="text-gray-400 mb-3">{milestone.description}</p>

                                    {/* Progress Bar */}
                                    {milestone.progress > 0 && (
                                        <div className="mb-3">
                                            <div className="flex justify-between text-sm mb-1">
                                                <span className="text-gray-500">Progress</span>
                                                <span className="text-purple-400">{milestone.progress}%</span>
                                            </div>
                                            <div className="w-full bg-gray-800 rounded-full h-2">
                                                <div
                                                    className="bg-purple-600 h-2 rounded-full transition-all"
                                                    style={{ width: `${milestone.progress}%` }}
                                                />
                                            </div>
                                        </div>
                                    )}

                                    <div className="flex items-center gap-4">
                                        <span className="text-xs px-3 py-1 bg-gray-800 rounded-full">
                                            {milestone.area}
                                        </span>
                                        <a
                                            href={milestone.githubLink}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="text-sm text-purple-400 hover:text-purple-300 transition-colors"
                                        >
                                            View on GitHub →
                                        </a>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default RoadmapSection;
