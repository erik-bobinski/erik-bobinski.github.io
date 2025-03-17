import React, { useState } from "react";
import "./ProjectsList.css";
import ProjectDropdown from "./ProjectDropdown/ProjectDropdown";

export default function ProjectsList({ open, setOpen }) {
    const projects = [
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
            media: "path to media for view window, or website preview",
        },
        {
            id: 2,
            title: "Project2",
            description:
                "A really long Description for Project2, i want to see how it deals with this",
            icons: {
                github: "../../assets/icons/github.svg",
                angular: "../../assets/icons/angular.svg",
                typescript: "../../assets/icons/typescript.svg",
            },
            media: "",
        },
    ];

    return (
        <section className="projects-list">
            <ProjectDropdown
                project={projects[0]}
                open={open}
                setOpen={setOpen}
            />
            <ProjectDropdown
                project={projects[1]}
                open={open}
                setOpen={setOpen}
            />
        </section>
    );
}
