import React, { useState } from 'react';
import './Projects.css';
import { useTheme } from '../../App';
import ProjectsList from './ProjectsList/ProjectsList';

export default function Projects() {
    const { isDarkMode } = useTheme();

    // one project can be open at a time
    const [open, setOpen] = useState('');
    const toggleDropdown = () => {
        setIsOpen(!isOpen);
    };

    return (
        <section className={`projects-container ${isDarkMode ? '' : 'light'}`}>
            <h2>What I've Done (Projects section)</h2>
            <ProjectsList isOpen={open} setOpen={setOpen} />
        </section>
    )
}