import React, { useState } from "react";
import "./Projects.css";
import { useTheme } from "../../App";
import ProjectsList from "./ProjectsList/ProjectsList";
import ProjectView from "./ProjectView/ProjectView";

export default function Projects() {
    const { isDarkMode } = useTheme();

    // one project can be open at a time
    const [open, setOpen] = useState("");
    const toggleDropdown = () => {
        setOpen(!open);
    };

    return (
        <section className={`projects-container ${isDarkMode ? "" : "light"}`}>
            <h2>What I've Done (Projects section)</h2>
            <section className="showcase-container">
                <ProjectsList
                    className="projects-list"
                    open={open}
                    setOpen={setOpen}
                />
                <ProjectView className="project-view" />
            </section>
        </section>
    );
}
