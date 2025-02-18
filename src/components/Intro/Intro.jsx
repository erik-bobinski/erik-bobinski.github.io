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
            <div className="intro-content">
                <div className="setup-text">
                    <strong>Hey, I'm Erik Bobinski</strong>
                    <strong>I'm a </strong>
                </div>
                <a href="https://git.io/typing-svg">
                    <img className="text-anim" src="https://readme-typing-svg.demolab.com?font=poppins&weight=700&size=34&duration=2000&pause=1000&width=435&lines=Software+Engineer;Videogame+Modder"
                        alt="Typing SVG" />
                </a>
                <img className="erik-img" src="src/assets/erik.jpg" />
            </div>
        </div>
    );
}