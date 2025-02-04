import React, { useState } from 'react';
import './Intro.css';
import Navbar from '../Navbar/Navbar';

export default function Intro() {
    const [isDarkBg, setIsDarkBg] = useState(true);

    const toggleBackground = () => {
        setIsDarkBg(!isDarkBg);
    }

    return (
        <div className={`intro-container ${isDarkBg ? 'dark-bg' : 'light-bg'}`}>
            <Navbar toggleBackground={toggleBackground} />
        </div>
    );
}