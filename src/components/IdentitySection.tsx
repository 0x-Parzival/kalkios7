import React from 'react';
import { motion } from 'framer-motion';

const coreValues = [
    {
        icon: '🔒',
        title: 'Sovereignty',
        description: 'Your data, your rules. No telemetry, no tracking, no compromise.',
    },
    {
        icon: '🧠',
        title: 'Local Intelligence',
        description: 'Run AI locally, without cloud dependencies. Privacy-first by design.',
    },
    {
        icon: '📖',
        title: 'Source Access',
        description: 'Every line of code is yours to inspect, modify, and improve.',
    },
];

const IdentitySection: React.FC = () => {
    return (
        <section className="py-20 bg-gradient-to-b from-black/80 to-purple-900/50">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="max-w-3xl mx-auto text-center mb-16">
                    <h2 className="text-4xl font-bold mb-4">Why KalkiOS?</h2>
                    <p className="text-xl text-gray-400">
                        In a world where GrapheneOS and NixOS lead the charge for digital autonomy,
                        KalkiOS stands as the next evolution—where privacy meets AI, and sovereignty meets simplicity.
                    </p>
                </div>
                <div className="grid md:grid-cols-3 gap-8">
                    {coreValues.map((value, index) => (
                        <motion.div
                            key={index}
                            className="bg-gray-900/80 backdrop-blur-sm p-8 rounded-2xl border border-gray-800 hover:border-purple-600 transition-colors"
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: index * 0.2 }}
                            viewport={{ once: true }}
                        >
                            <div className="text-5xl mb-4">{value.icon}</div>
                            <h3 className="text-2xl font-bold mb-4">{value.title}</h3>
                            <p className="text-gray-400">{value.description}</p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default IdentitySection;
