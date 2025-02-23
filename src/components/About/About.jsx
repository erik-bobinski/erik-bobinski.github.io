import React from 'react';
import './About.css';
import { useTheme } from '../../App';

export default function About() {
    const { isDarkMode } = useTheme();

    return (
        <section className={`about-container ${isDarkMode ? 'dark' : 'light'}`}>
            <h2>What I do</h2>
            <p>I'm a Computer Engineer graduate from <a href="https://stevens.edu" target="_blank">Stevens Institute of Technology</a> c/o 2025. My primary area of interest is Software Engineering. I work on web developement and systems-level projects. On the side, I have a passion for modding video games in any way I can: Using open source tools to boot custom firmware onto gaming consoles, modifying game assets, even developing my own open source tools to streamline these processes, are all up my alley. Feel free to take a look at what I know and what I've done.</p>

            <h2 className="skills-title">What I Know</h2>
            {/* insert tech icons here */}
        </section>
    );
}