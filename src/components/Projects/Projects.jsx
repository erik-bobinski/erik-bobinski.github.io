import React, { useState } from "react";
import "./Projects.css";
import { useTheme } from "../../App";
import ProjectsList from "./ProjectsList/ProjectsList";
import ProjectView from "./ProjectView/ProjectView";

export const projects = [
    {
        id: 1,
        title: "valRandomizer",
        description: `valRandomizer is a full-stack web project based on the video game Valorant. 
        Use the front-end, developed in Angular and inspired by the visual design of Valorant in-game, 
        to choose a character to play in-game that is randomly generated. You can then get a randomly 
        generated challenged made possible by the back-end written in TypeScript with Express, 
        which makes a call to the OpenAI API to generate the challenge associated with the respective character.`,
        icons: {
            github: "/src/assets/icons/github.svg",
            githubWhite: "src/assets/icons/githubWhite.png",
            angular: "src/assets/icons/angular.svg",
            typescript: "src/assets/icons/typescript.svg",
        },
        media: "https://www.youtube.com/embed/TdFNGlYvRRo?si=dDreRYjeIJjmWF58",
        githubUrl: "https://github.com/erik-bobinski/valRandomizer",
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
            githubWhite: "src/assets/icons/githubWhite.png",
            rust: "src/assets/icons/rust.svg",
        },
        media: "",
        githubUrl: "https://github.com/erik-bobinski/ultimate-reslotter",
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
            <h2 id="projects">What I've Done</h2>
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
