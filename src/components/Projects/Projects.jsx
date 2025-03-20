import React, { useState } from "react";
import "./Projects.css";
import { useTheme } from "../../App";
import ProjectsList from "./ProjectsList/ProjectsList";
import ProjectView from "./ProjectView/ProjectView";

export const projects = [
    {
        id: 1,
        title: "valRandomizer",
        description: "Description for valRandomizer",
        icons: {
            github: "/src/assets/icons/github.svg",
            githubWhite: "src/assets/icons/githubWhite.png",
            angular: "../../assets/icons/angular.svg",
            typescript: "../../assets/icons/typescript.svg",
        },
        media: "https://www.youtube.com/embed/TdFNGlYvRRo?si=dDreRYjeIJjmWF58",
    },
    {
        id: 2,
        title: "ultimate-reslotter",
        description: `
            A CLI video game modding tool written in Rust, to be used in conjunction with the custom firmware, 'Atmosphere', 
            for the Nintendo Switch Console. The tool is designed to be performant in parsing system directories for video game 
            files, then altering them to achieve compatibility with custom firmware. See the provided GitHub repository for more 
            information on its purpose and implementation.
            `,
        icons: {
            github: "src/assets/icons/github.svg",
            rust: "src/assets/icons/rust.svg",
        },
        media: "",
    },
];

export default function Projects() {
    const { isDarkMode } = useTheme();

    // one project can be open at a time
    const [open, setOpen] = useState("");
    const toggleDropdown = () => {
        setOpen(!open);
    };

    return (
        <section className={`projects-container ${isDarkMode ? "" : "light"}`}>
            <h2>What I've Done</h2>
            <section className="showcase-container">
                <ProjectsList
                    className="projects-list"
                    open={open}
                    setOpen={setOpen}
                />
                <ProjectView className="project-view" open={open} />
            </section>
        </section>
    );
}
