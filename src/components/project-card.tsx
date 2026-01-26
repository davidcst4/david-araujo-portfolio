import { Icon } from "@iconify-icon/react";

interface ProjectCardProps {
  title: string;
  link: string;
  description: string;
  language: string[];
}

export function ProjectCard({
  title,
  link,
  description,
  language,
}: ProjectCardProps) {
  return (
    <a
      href={link}
      target="_blank"
      className="group relative block p-5 rounded-xl border border-zinc-300 dark:border-zinc-800 bg-zinc-300/40 dark:bg-zinc-900/20 hover:bg-zinc-300/60 dark:hover:bg-zinc-900/40 hover:border-zinc-400 dark:hover:border-zinc-700 transition-all duration-300"
    >
      <div className="flex justify-between items-start mb-4">
        <div className="p-2 rounded-md bg-zinc-200 dark:bg-zinc-900 border border-zinc-300 dark:border-zinc-800 text-zinc-800 dark:text-zinc-300 flex items-center">
          <Icon icon="solar:folder-bold" width="20" stroke-width="1.5" />
        </div>
        <Icon
          icon="solar:arrow-right-up-linear"
          width="18"
          stroke-width="1.5"
          className="text-zinc-500 dark:text-zinc-600 group-hover:text-zinc-800 dark:group-hover:text-zinc-300 transition-colors"
        />
      </div>
      <h3 className="text-zinc-900 dark:text-zinc-200 font-medium tracking-tight mb-2">
        {title}
      </h3>
      <p className="text-xs text-zinc-600 dark:text-zinc-500 leading-relaxed mb-4">
        {description}
      </p>
      <div className="flex items-center gap-2">
        {language.map((lang, index) => (
          <Icon
            key={index}
            icon={`devicon:${lang}`}
            width="18"
            stroke-width="1.5"
          />
        ))}
      </div>
    </a>
  );
}
