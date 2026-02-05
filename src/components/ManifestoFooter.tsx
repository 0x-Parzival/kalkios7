import React from 'react';

const ManifestoFooter: React.FC = () => {
    return (
        <footer className="py-20 bg-black">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="max-w-3xl mx-auto text-center mb-8">
                    <div className="text-gray-400 mb-8 space-y-2">
                        <p className="text-2xl sm:text-3xl font-bold text-white mb-4">
                            KalkiOS is not here to be sleek. It's here to be sovereign.
                        </p>
                        <p>
                            It doesn't fingerprint, beacon, or update behind your back.
                        </p>
                        <p>
                            It runs how it's supposed to:
                        </p>
                    </div>

                    <div className="space-y-2">
                        <p className="text-xl sm:text-2xl font-bold text-purple-400">
                            On your terms.
                        </p>
                    </div>
                </div>

                <div className="max-w-4xl mx-auto border-t border-gray-800 pt-8 mt-8">
                    <div className="grid md:grid-cols-3 gap-8 text-center md:text-left">
                        <div>
                            <h4 className="font-bold mb-3">Project</h4>
                            <ul className="space-y-2 text-sm text-gray-400">
                                <li>
                                    <a href="https://github.com/kalki-os/kalki-os" className="hover:text-purple-400 transition-colors">
                                        GitHub
                                    </a>
                                </li>
                                <li>
                                    <a href="#" className="hover:text-purple-400 transition-colors">
                                        Documentation
                                    </a>
                                </li>
                                <li>
                                    <a href="#" className="hover:text-purple-400 transition-colors">
                                        Roadmap
                                    </a>
                                </li>
                            </ul>
                        </div>

                        <div>
                            <h4 className="font-bold mb-3">Community</h4>
                            <ul className="space-y-2 text-sm text-gray-400">
                                <li>
                                    <a href="#" className="hover:text-purple-400 transition-colors">
                                        Discord
                                    </a>
                                </li>
                                <li>
                                    <a href="#" className="hover:text-purple-400 transition-colors">
                                        Forum
                                    </a>
                                </li>
                                <li>
                                    <a href="#" className="hover:text-purple-400 transition-colors">
                                        Contribute
                                    </a>
                                </li>
                            </ul>
                        </div>

                        <div>
                            <h4 className="font-bold mb-3">Resources</h4>
                            <ul className="space-y-2 text-sm text-gray-400">
                                <li>
                                    <a href="#" className="hover:text-purple-400 transition-colors">
                                        Security Guide
                                    </a>
                                </li>
                                <li>
                                    <a href="#" className="hover:text-purple-400 transition-colors">
                                        FAQ
                                    </a>
                                </li>
                                <li>
                                    <a href="#" className="hover:text-purple-400 transition-colors">
                                        License
                                    </a>
                                </li>
                            </ul>
                        </div>
                    </div>

                    <div className="text-center mt-12 text-sm text-gray-500">
                        <p>© 2026 KalkiOS. Open Source. No Compromise.</p>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default ManifestoFooter;
