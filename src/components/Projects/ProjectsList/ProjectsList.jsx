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
        // <section className="projects-list">
        //     <ProjectDropdown
        //         // valRandomizer
        //         project={projects[0]}
        //         open={open}
        //         setOpen={setOpen}
        //     />
        //     <ProjectDropdown
        //         // ultimate-reslotter
        //         project={projects[1]}
        //         open={open}
        //         setOpen={setOpen}
        //     />
        //     <ProjectDropdown
        //         // gif skeletonizer
        //         project={projects[2]}
        //         open={open}
        //         setOpen={setOpen}
        //     />
        //     <ProjectDropdown
        //         // lateral leap
        //         project={projects[3]}
        //         open={open}
        //         setOpen={setOpen}
        //     />
        //     <ProjectDropdown
        //         // lateral leap
        //         project={projects[4]}
        //         open={open}
        //         setOpen={setOpen}
        //     />
        // </section>
    );
}
