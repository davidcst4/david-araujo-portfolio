import { Icon } from "@iconify-icon/react";
// import { ProjectCard } from "../components/project-card";
// import { projects } from "../data/projects";

export function Projects() {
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
          Projetos
        </h2>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {/* {projects.map((project) => (
          <ProjectCard
            key={project.title}
            title={project.title}
            link={project.link}
            description={project.description}
            language={project.language}
          />
        ))} */}

        <p>Em desenvolvimento...</p>
      </div>
    </section>
  );
}
