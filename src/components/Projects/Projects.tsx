import { projects, type Project } from "./project-list";

export default function Projects() {
  return (
    <section id="projects" className="mb-12">
      <div className="flex flex-col gap-6">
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
    <div className="ascii-card p-5">
      <div className="flex md:flex-row md:justify-between md:items-start flex-col flex-wrap gap-2 mb-3">
        <h3 className="text-lg font-bold m-0">{project.title}</h3>
        <div className="flex gap-3 md:mt-0 mt-2">
          {project.link && (
            <a
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-muted transition-colors duration-200 hover:text-accent"
            >
              [live]
            </a>
          )}
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-muted transition-colors duration-200 hover:text-accent"
            >
              [github]
            </a>
          )}
        </div>
      </div>

      <p className="text-sm leading-relaxed text-muted mb-4">{project.description}</p>

      {project.media && (
        <div className="mt-4 border border-border overflow-hidden">
          {isYoutubeUrl(project.media) ? (
            <iframe
              src={project.media}
              title={project.title}
              frameBorder="0"
              allowFullScreen
              className="w-full aspect-video block"
            />
          ) : (
            <img src={project.media} alt={project.title} className="w-full h-auto block" />
          )}
        </div>
      )}
    </div>
  );
}
