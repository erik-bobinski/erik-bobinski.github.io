import React, { useState, useEffect } from 'react';
import './Intro.css';
import Navbar from '../Navbar/Navbar';
import { useTheme } from '../../App';

export default function Intro() {
    // for app-wide theme
    const { isDarkMode } = useTheme()

    // parameters for animated text
    const [text, setText] = useState('');
    const [isDeleting, setIsDeleting] = useState(false);
    const [loopNum, setLoopNum] = useState(0);
    const [typingSpeed, setTypingSpeed] = useState(150);
    const [showCursor, setShowCursor] = useState(true);
    const words = ["Software Engineer", "Videogame Modder"];
    const deletingSpeed = 50;
    const pauseTime = 1000;

    // blinking cursor
    useEffect(() => {
        const cursorInterval = setInterval(() => {
            setShowCursor(prev => !prev);
        }, 500);

        return () => clearInterval(cursorInterval);
    }, []);

    // animated typing
    useEffect(() => {
        const handleTyping = () => {
            const i = loopNum % words.length;
            const fullText = words[i];

            setText(isDeleting ? fullText.substring(0, text.length - 1) : fullText.substring(0, text.length + 1));

            setTypingSpeed(isDeleting ? deletingSpeed : 150);

            if (!isDeleting && text == fullText) {
                setTimeout(() => setIsDeleting(true), pauseTime);
            } else if (isDeleting && text === '') {
                setIsDeleting(false);
                setLoopNum(loopNum + 1);
            }
        };

        const timer = setTimeout(handleTyping, typingSpeed);
        return () => clearTimeout(timer);
    }, [text, isDeleting, loopNum]);

    return (
        <div className={`intro-container ${isDarkMode ? '' : 'light-mode'}`}>
            <div className="background dark-bg"></div>
            <div className="background light-bg"></div>
            <Navbar />

            <div className="intro-content">
                <div className={`intro-text ${isDarkMode ? '' : 'light'}`}>
                    <b>Hey, It's Erik Bobinski, I'm a</b>
                    <span className="animated-text">{text}{showCursor ? '|' : ''}</span>
                </div>

                <img className="erik-img" src="src/assets/images/erik.jpg" />
            </div>
        </div>
    );
}