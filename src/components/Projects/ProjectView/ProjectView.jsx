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
        <div className="project-view">
            {project ? (
                // display respective project media
                isYoutubeUrl(project.media) ? (
                    <iframe
                        className="project-media"
                        width="100%"
                        height="100%"
                        src={project.media}
                        title={project.title}
                        frameBorder="0"
                        allowFullScreen
                    />
                ) : (
                    <img
                        className="project-media"
                        src={project.media}
                        alt={project.title}
                    />
                )
            ) : (
                // no project media playing - placeholder frame
                <div className="view-placeholder">
                    Select a project to see a demo here 😉
                </div>
            )}
        </div>
    );
}

export default ProjectView;
