import { useState } from "react";
import "./Projects.css";
import { useTheme } from "../../App";
import ProjectsList from "./ProjectsList/ProjectsList";
import ProjectView from "./ProjectView/ProjectView";

export default function Projects() {
  const { isDarkMode } = useTheme();

  // one project can be open at a time
  const [open, setOpen] = useState("");

  return (
    <section className={`projects-container ${isDarkMode ? "" : "light"}`}>
      <h2 id="projects">What I&apos;ve Done</h2>
      <section className="showcase-container">
        <ProjectsList className="projects-list" open={open} setOpen={setOpen} />
        <ProjectView className="project-view" open={open} />
      </section>
    </section>
  );
}
