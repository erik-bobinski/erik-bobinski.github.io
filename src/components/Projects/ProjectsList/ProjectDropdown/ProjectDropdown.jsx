import React, { useState } from 'react';
import './ProjectDropdown.css';

export default function ProjectDropdown({ project, open, setOpen }) {
    const toggleDropdown = () => {
        if (project.id === open)
            setOpen('');
        else setOpen(project.id)
    };

    return (
        <div className="project-dropdown">
            <div className="project-header" onClick={toggleDropdown}>
                <h3>{project.title}</h3>
                <span>{open === project.id ? '▼' : '▲'}</span>
            </div>
            {open === project.id && (
                <div className="project-content">
                    <p>{project.description}</p>
                </div>
            )}
        </div>
    )
}