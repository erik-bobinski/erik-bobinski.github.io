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
                <h3 className="project-title">{project.title}</h3>
                <span className="arrow">{open === project.id ? "▼" : "▲"}</span>
            </div>
            {open === project.id && (
                <div className="project-content">
                    <div className="icons">
                        {Object.entries(project.icons).map(([key, value]) => {
                            if (key !== "github" && key !== "githubWhite") {
                                return (
                                    <img
                                        key={key}
                                        src={value}
                                        title={key}
                                        alt={key}
                                    />
                                );
                            }
                            return null;
                        })}
                        {project.icons.github && (
                            <a
                                href={project.githubUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                            >
                                <img
                                    className="github-icon"
                                    src={
                                        isDarkMode
                                            ? project.icons.githubWhite
                                            : project.icons.github
                                    }
                                    alt="GitHub"
                                />
                            </a>
                        )}
                    </div>
                    <p>{project.description}</p>
                </div>
            )}
        </div>
    );
}
