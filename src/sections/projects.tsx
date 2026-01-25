import { Icon } from "@iconify-icon/react";
import { ProjectCard } from "../components/project-card";

export function Projects() {
  const projects = [
    {
      title: "Project Name",
      description: "Project description",
      language: "Language",
    },
    {
      title: "Project Name",
      description: "Project description",
      language: "Language",
    },
  ];

  return (
    <section id="projects" className="animate-fade-in delay-200 space-y-6">
      <div className="flex items-center gap-3 mb-6">
        <Icon
          icon="solar:folder-bold"
          width="18"
          stroke-width="1.5"
          className="text-zinc-700 dark:text-zinc-400"
        />
        <h2 className="text-sm font-medium text-zinc-950 dark:text-zinc-100 uppercase tracking-widest">
          Projects
        </h2>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {projects.map((project) => (
          <ProjectCard
            key={project.title}
            title={project.title}
            description={project.description}
            language={project.language}
          />
        ))}
      </div>
    </section>
  );
}
