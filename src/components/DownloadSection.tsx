import React from 'react';
import { motion } from 'framer-motion';

const downloadOptions = [
    {
        id: 'windows',
        name: 'Windows',
        version: 'Windows 10/11 x64',
        size: '2.4 GB',
        icon: '🪟',
        extension: '.exe'
    },
    {
        id: 'macos',
        name: 'macOS',
        version: 'macOS 12+',
        size: '3.1 GB',
        icon: '🍎',
        extension: '.dmg'
    },
    {
        id: 'linux',
        name: 'Linux',
        version: 'ISO Image',
        size: '2.8 GB',
        icon: '🐧',
        extension: '.iso'
    },
    {
        id: 'source',
        name: 'Source Code',
        version: 'GitHub',
        size: 'N/A',
        icon: '📦',
        extension: '.tar.gz'
    },
];

const DownloadSection: React.FC = () => {
    return (
        <section id="download" className="py-20 bg-gradient-to-b from-black to-purple-900/30">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="max-w-3xl mx-auto text-center mb-16">
                    <h2 className="text-4xl font-bold mb-4">Download KalkiOS</h2>
                    <p className="text-xl text-gray-400">
                        Choose your platform and start your journey to digital sovereignty.
                    </p>
                </div>

                <div className="max-w-5xl mx-auto grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {downloadOptions.map((option, index) => (
                        <motion.div
                            key={option.id}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            viewport={{ once: true }}
                            className="bg-gray-900/80 backdrop-blur-sm p-6 rounded-xl border border-gray-800 hover:border-purple-600 transition-all text-center group"
                        >
                            <div className="text-5xl mb-4">{option.icon}</div>
                            <h3 className="text-xl font-bold mb-2">{option.name}</h3>
                            <p className="text-sm text-gray-400 mb-1">{option.version}</p>
                            <p className="text-sm text-gray-500 mb-4">{option.size}</p>
                            <button className="w-full px-4 py-3 bg-purple-600 hover:bg-purple-700 rounded-lg font-bold transition-colors group-hover:scale-105 transform">
                                Download {option.extension}
                            </button>
                        </motion.div>
                    ))}
                </div>

                <div className="max-w-3xl mx-auto mt-12 text-center">
                    <p className="text-gray-500 text-sm">
                        ⚠️ Alpha Release: KalkiOS is in active development. Expect bugs and breaking changes.
                    </p>
                    <p className="text-gray-500 text-sm mt-2">
                        Verify checksums before installation. See our{' '}
                        <a href="#" className="text-purple-400 hover:text-purple-300">
                            security guide
                        </a>{' '}
                        for details.
                    </p>
                </div>
            </div>
        </section>
    );
};

export default DownloadSection;
