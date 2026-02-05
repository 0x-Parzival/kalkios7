import React, { useState, useEffect, useRef } from 'react';

interface RotatingSloganProps {
    className?: string;
}

const RotatingSlogan: React.FC<RotatingSloganProps> = ({ className = '' }) => {
    const [currentIndex, setCurrentIndex] = useState(0);
    const [typedText, setTypedText] = useState('');
    const [isTyping, setIsTyping] = useState(true);
    const typingInterval = useRef<number | null>(null);

    const slogans = [
        {
            text: "Sovereign Code. Sovereign Mind.",
            font: "font-bold",
            style: "text-center"
        },
        {
            text: "Your Data. Your Rules.",
            font: "font-bold",
            style: "text-center"
        },
        {
            text: "No Phoning Home. No Compromise.",
            font: "font-bold",
            style: "text-center"
        },
    ];

    useEffect(() => {
        const currentSlogan = slogans[currentIndex].text;

        if (isTyping) {
            if (typedText.length < currentSlogan.length) {
                typingInterval.current = setTimeout(() => {
                    setTypedText(currentSlogan.slice(0, typedText.length + 1));
                }, 100);
            } else {
                setTimeout(() => setIsTyping(false), 2000);
            }
        } else {
            if (typedText.length > 0) {
                typingInterval.current = setTimeout(() => {
                    setTypedText(typedText.slice(0, -1));
                }, 50);
            } else {
                setCurrentIndex((currentIndex + 1) % slogans.length);
                setIsTyping(true);
            }
        }

        return () => {
            if (typingInterval.current) clearTimeout(typingInterval.current);
        };
    }, [typedText, isTyping, currentIndex]);

    return (
        <div className={`${slogans[currentIndex].font} ${slogans[currentIndex].style} ${className}`}>
            {typedText}
            <span className="animate-pulse">|</span>
        </div>
    );
};

export default RotatingSlogan;
