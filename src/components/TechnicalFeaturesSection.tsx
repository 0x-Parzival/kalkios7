import React from 'react';
import { motion } from 'framer-motion';

interface Feature {
    icon: string;
    title: string;
    description: string;
    benefit: string;
    tooltip?: string;
}

const features: Feature[] = [
    {
        icon: '🔌',
        title: 'Offline Boot',
        description: 'KalkiOS boots without internet, caching packages locally.',
        benefit: 'No dependency on external servers.',
        tooltip: 'Offline-first design ensures system reliability without internet access.',
    },
    {
        icon: '🔐',
        title: 'Total Encryption',
        description: 'Full-disk encryption with secure boot.',
        benefit: 'Your data stays private, always.',
        tooltip: 'Military-grade encryption protects all your data.',
    },
    {
        icon: '📵',
        title: 'No Phoning Home',
        description: 'Zero telemetry, zero tracking, zero data collection.',
        benefit: 'Complete digital sovereignty.',
        tooltip: 'Your system never communicates without your explicit permission.',
    },
    {
        icon: '🔄',
        title: 'Reproducible Builds',
        description: 'Every build is verifiable and reproducible.',
        benefit: 'Trust through transparency.',
        tooltip: 'Verify that the binary matches the source code.',
    },
    {
        icon: '🤖',
        title: 'Local AI',
        description: 'Run AI models locally without cloud dependencies.',
        benefit: 'Privacy-first intelligence.',
        tooltip: 'Your AI, your hardware, your data.',
    },
    {
        icon: '⚙️',
        title: 'Declarative Config',
        description: 'NixOS-inspired configuration management.',
        benefit: 'Reproducible system states.',
        tooltip: 'Define your entire system in code.',
    },
];

const TechnicalFeaturesSection: React.FC = () => {
    return (
        <section className="py-20 bg-black">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="max-w-3xl mx-auto text-center mb-16">
                    <h2 className="text-4xl font-bold mb-4">Technical Features</h2>
                    <p className="text-xl text-gray-400">
                        Built on principles of security, privacy, and user sovereignty.
                    </p>
                </div>
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {features.map((feature, index) => (
                        <motion.div
                            key={index}
                            className="bg-gray-900/50 backdrop-blur-sm p-6 rounded-xl border border-gray-800 hover:border-purple-600 transition-all group"
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.3, delay: index * 0.1 }}
                            viewport={{ once: true }}
                            title={feature.tooltip}
                        >
                            <div className="text-4xl mb-3">{feature.icon}</div>
                            <h3 className="text-xl font-bold mb-2">{feature.title}</h3>
                            <p className="text-sm text-gray-400 mb-2">{feature.description}</p>
                            <p className="text-sm text-purple-400 font-semibold">{feature.benefit}</p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default TechnicalFeaturesSection;
