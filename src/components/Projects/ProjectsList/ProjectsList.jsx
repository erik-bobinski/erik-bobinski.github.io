import React, { useState } from "react";
import "./ProjectsList.css";
import ProjectDropdown from "./ProjectDropdown/ProjectDropdown";
import { projects } from "../Projects";

export default function ProjectsList({ open, setOpen }) {
    return (
        <section className="projects-list">
            {projects.map((project) => (
                <ProjectDropdown
                    key={project.id}
                    project={project}
                    open={open}
                    setOpen={setOpen}
                />
            ))}
        </section>
    );
}
