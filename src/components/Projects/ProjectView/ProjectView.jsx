import React, { useState } from "react";
import "./ProjectView.css";
import { projects } from "../Projects";

function ProjectView({ open }) {
    // check which project is selected
    let project;
    for (let p of projects) {
        if (p.id == open) {
            project = p;
        }
    }

    const isYoutubeUrl = (url) => url.includes("youtube.com/embed");

    return (
        // show an youtube video embed, or an image for the project
        <div className="project-view">
            {project ? (
                isYoutubeUrl(project.media) ? (
                    <iframe
                        width="100%"
                        height="100%"
                        src={project.media}
                        title={project.title}
                        frameBorder="0"
                        allow="accelerometer; autoplay;
                    clipboard-write; encrypted-media; gyroscope;
                    picture-in-picture"
                        allowFullScreen
                    />
                ) : (
                    <img
                        src={project.media}
                        alt={project.title}
                        className="project-image"
                    />
                )
            ) : (
                "Select a project"
            )}
        </div>
    );
}

export default ProjectView;
