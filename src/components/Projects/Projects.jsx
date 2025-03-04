import React from 'react';
import './Projects.css';
import { useTheme } from '../../App';

export default function Projects() {
    const { isDarkMode } = useTheme();

    return (
        <section className={`projects-container ${isDarkMode ? 'dark' : 'light'}`}>
            <h2>What I've Done (Projects section)</h2>
        </section>
    )
}