import React, { useEffect, useRef } from 'react';
import { Terminal } from '@xterm/xterm';
import { FitAddon } from '@xterm/addon-fit';
import '@xterm/xterm/css/xterm.css';
import RotatingSlogan from './RotatingSlogan';

const HeroSection: React.FC = () => {
    const terminalRef = useRef<HTMLDivElement>(null);
    const xtermRef = useRef<Terminal | null>(null);

    useEffect(() => {
        if (terminalRef.current && !xtermRef.current) {
            const term = new Terminal({
                cursorBlink: true,
                theme: {
                    background: '#000000',
                    foreground: '#00ff00',
                },
                fontSize: 12,
                fontFamily: 'Courier New, monospace',
            });

            const fitAddon = new FitAddon();
            term.loadAddon(fitAddon);
            term.open(terminalRef.current);
            fitAddon.fit();

            // Simulate terminal output
            const lines = [
                '$ kalki-os init',
                'Initializing KalkiOS...',
                '[✓] Loading kernel modules',
                '[✓] Mounting encrypted partitions',
                '[✓] Starting local AI services',
                '[✓] System ready',
                '$ _',
            ];

            let lineIndex = 0;
            const interval = setInterval(() => {
                if (lineIndex < lines.length) {
                    term.writeln(lines[lineIndex]);
                    lineIndex++;
                } else {
                    clearInterval(interval);
                }
            }, 500);

            xtermRef.current = term;

            return () => {
                clearInterval(interval);
                term.dispose();
            };
        }
    }, []);

    return (
        <section className="py-20 bg-gradient-to-b from-black/80 to-purple-900/50 relative overflow-hidden">
            {/* Terminal Background */}
            <div className="absolute inset-0 opacity-20 z-0">
                <div ref={terminalRef} className="w-full h-full" />
            </div>

            {/* Content */}
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="max-w-4xl mx-auto text-center mb-16">
                    <h1 className="text-6xl sm:text-8xl font-bold mb-8 bg-gradient-to-r from-purple-400 to-pink-600 bg-clip-text text-transparent">
                        KalkiOS
                    </h1>
                    <div className="text-xl sm:text-2xl mb-8 text-gray-300 h-16">
                        <RotatingSlogan />
                    </div>
                    <p className="text-lg sm:text-xl mb-12 text-gray-400">
                        Built for AI, privacy, and digital sovereignty—without compromise.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <a
                            href="#download"
                            className="px-8 py-4 bg-purple-600 hover:bg-purple-700 text-white font-bold rounded-lg transition-colors"
                        >
                            Download Alpha
                        </a>
                        <a
                            href="https://github.com/kalki-os/kalki-os"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="px-8 py-4 border-2 border-purple-600 hover:bg-purple-600/20 text-white font-bold rounded-lg transition-colors"
                        >
                            View on GitHub
                        </a>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default HeroSection;
