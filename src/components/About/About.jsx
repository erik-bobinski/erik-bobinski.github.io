import React from 'react';
import './About.css';
import { useTheme } from '../../App';

export default function About() {
    const { isDarkMode } = useTheme();

    return (
        <section className={`about-container ${isDarkMode ? 'dark' : 'light'}`}>
            <h2>This is the about section</h2>
        </section>
    );
}