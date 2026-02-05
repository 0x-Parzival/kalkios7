import React, { useState } from 'react';
import { motion } from 'framer-motion';

interface Screenshot {
    id: number;
    title: string;
    description: string;
    src: string;
    alt: string;
}

const screenshots: Screenshot[] = [
    {
        id: 1,
        title: 'Bootup Sequence',
        description: 'Experience KalkiOS booting up with its sleek interface and offline-first design.',
        src: '/screenshots/placeholder.png',
        alt: 'KalkiOS bootup sequence placeholder',
    },
    {
        id: 2,
        title: 'Terminal Interface',
        description: 'A powerful, customizable terminal built for privacy and control.',
        src: '/screenshots/placeholder.png',
        alt: 'KalkiOS terminal interface placeholder',
    },
    {
        id: 3,
        title: 'System Monitor',
        description: 'Monitor your system resources with transparency and precision.',
        src: '/screenshots/placeholder.png',
        alt: 'KalkiOS system monitor placeholder',
    },
    {
        id: 4,
        title: 'File Manager',
        description: 'Navigate your encrypted filesystem with ease.',
        src: '/screenshots/placeholder.png',
        alt: 'KalkiOS file manager placeholder',
    },
];

const ScreenshotsSection: React.FC = () => {
    const [currentSlide, setCurrentSlide] = useState(0);

    const nextSlide = () => {
        setCurrentSlide((prev) => (prev + 1) % screenshots.length);
    };

    const prevSlide = () => {
        setCurrentSlide((prev) => (prev - 1 + screenshots.length) % screenshots.length);
    };

    return (
        <section className="py-20 bg-gradient-to-b from-black to-purple-900/30">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="max-w-3xl mx-auto text-center mb-16">
                    <h2 className="text-4xl font-bold mb-4">Interface Preview</h2>
                    <p className="text-xl text-gray-400">
                        A glimpse into the KalkiOS experience.
                    </p>
                </div>

                <div className="max-w-4xl mx-auto">
                    <div className="relative">
                        <motion.div
                            key={currentSlide}
                            initial={{ opacity: 0, x: 100 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -100 }}
                            transition={{ duration: 0.5 }}
                            className="bg-gray-900/80 backdrop-blur-sm p-8 rounded-2xl border border-gray-800"
                        >
                            <div className="aspect-video bg-gradient-to-br from-purple-900/50 to-transparent rounded-xl border border-gray-700 flex items-center justify-center mb-6">
                                <div className="text-center">
                                    <div className="text-6xl mb-4">🖥️</div>
                                    <p className="text-gray-500">Screenshot Placeholder</p>
                                </div>
                            </div>
                            <h3 className="text-2xl font-bold mb-2">{screenshots[currentSlide].title}</h3>
                            <p className="text-gray-400">{screenshots[currentSlide].description}</p>
                        </motion.div>

                        {/* Navigation */}
                        <div className="flex justify-center gap-4 mt-8">
                            <button
                                onClick={prevSlide}
                                className="px-6 py-3 bg-purple-600 hover:bg-purple-700 rounded-lg font-bold transition-colors"
                            >
                                ← Previous
                            </button>
                            <div className="flex items-center gap-2">
                                {screenshots.map((_, index) => (
                                    <button
                                        key={index}
                                        onClick={() => setCurrentSlide(index)}
                                        className={`w-3 h-3 rounded-full transition-colors ${index === currentSlide ? 'bg-purple-600' : 'bg-gray-600'
                                            }`}
                                    />
                                ))}
                            </div>
                            <button
                                onClick={nextSlide}
                                className="px-6 py-3 bg-purple-600 hover:bg-purple-700 rounded-lg font-bold transition-colors"
                            >
                                Next →
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default ScreenshotsSection;
