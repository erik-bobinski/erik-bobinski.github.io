import React, { useState } from "react";
import { useTheme } from "../../../../App";
import "./ProjectDropdown.css";

export default function ProjectDropdown({ project, open, setOpen }) {
    const toggleDropdown = () => {
        if (project.id === open) setOpen("");
        else setOpen(project.id);
    };

    const { isDarkMode } = useTheme();

    return (
        <div className="project-dropdown">
            <div className="project-header" onClick={toggleDropdown}>
                <h3>{project.title}</h3>
                <span>{open === project.id ? "▼" : "▲"}</span>
            </div>
            {open === project.id && (
                <div className="project-content">
                    <div className="icons">
                        <img
                            src={
                                isDarkMode
                                    ? project.icons.githubWhite
                                    : project.icons.github
                            }
                        />
                    </div>
                    <p>{project.description}</p>
                </div>
            )}
        </div>
    );
}
