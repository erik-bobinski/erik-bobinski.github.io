import React, { useState } from 'react';
import './ProjectsList.css';
import ProjectDropdown from './ProjectDropdown/ProjectDropdown';

export default function ProjectsList({ open, setOpen }) {
    const projects = [
        {
            id: 1,
            title: "valRandomizer",
            description: "Description for valRandomizer",
            icons: {
                "github": "../../assets/icons/github.svg",
                "angular": "../../assets/icons/angular.svg",
                "typescript": "../../assets/icons/typescript.svg"
            }
        }
    ]

    return (
        <section className='projectslist-container'>
            <ProjectDropdown project={projects[0]} open={open} setOpen={setOpen} />
        </section>
    )
}
