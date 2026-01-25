import { createFileRoute } from "@tanstack/react-router";
import Projects from "../components/Projects/Projects";

export const Route = createFileRoute("/projects")({
  component: ProjectsPage,
});

function ProjectsPage() {
  return (
    <>
      <h1>Projects</h1>
      <hr />
      <Projects />
    </>
  );
}
