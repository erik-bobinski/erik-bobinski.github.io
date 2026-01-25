import "./Projects.css";
import { projects, type Project } from "./project-list";

export default function Projects() {
  return (
    <section id="projects" className="section">
      <div className="projects-grid">
        {projects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </section>
  );
}

interface ProjectCardProps {
  project: Project;
}

function ProjectCard({ project }: ProjectCardProps) {
  const isYoutubeUrl = (url: string) => url && url.includes("youtube.com/embed");

  return (
    <div className="project-card ascii-card">
      <div className="project-card-header">
        <h3 className="project-card-title">{project.title}</h3>
        <div className="project-card-links">
          {project.link && (
            <a
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              className="project-link"
            >
              [live]
            </a>
          )}
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="project-link"
            >
              [github]
            </a>
          )}
        </div>
      </div>

      <p className="project-card-description">{project.description}</p>

      {project.media && (
        <div className="project-card-media">
          {isYoutubeUrl(project.media) ? (
            <iframe
              src={project.media}
              title={project.title}
              frameBorder="0"
              allowFullScreen
            />
          ) : (
            <img src={project.media} alt={project.title} />
          )}
        </div>
      )}
    </div>
  );
}
