import React, { useState } from "react";
import "./ProjectsList.css";
import ProjectDropdown from "./ProjectDropdown/ProjectDropdown";
import { projects } from "../Projects";

export default function ProjectsList({ open, setOpen }) {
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
