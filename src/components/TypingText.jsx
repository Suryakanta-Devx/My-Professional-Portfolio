import React, { useState, useEffect } from 'react';

const TypingText = () => {
    const words = ["Creator", "Developer", "Innovator", "Tech Enthusiast"];
    const [wordIndex, setWordIndex] = useState(0);
    const [currentText, setCurrentText] = useState('');
    const [isDeleting, setIsDeleting] = useState(false);

    useEffect(() => {
        let timer;
        const currentWord = words[wordIndex];

        if (isDeleting) {
            timer = setTimeout(() => {
                setCurrentText(prev => prev.substring(0, prev.length - 1));
            }, 80);
        } else {
            timer = setTimeout(() => {
                setCurrentText(prev => currentWord.substring(0, prev.length + 1));
            }, 150);
        }

        if (!isDeleting && currentText === currentWord) {
            timer = setTimeout(() => setIsDeleting(true), 2000);
        } else if (isDeleting && currentText === '') {
            setIsDeleting(false);
            setWordIndex(prev => (prev + 1) % words.length);
        }

        return () => clearTimeout(timer);
    }, [currentText, isDeleting, wordIndex, words]);

    return <span className="highlight typing-text">{currentText}</span>;
};

export default TypingText;
