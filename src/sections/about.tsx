import { Icon } from "@iconify-icon/react";

export function About() {
  const tags = ["React", "TypeScript", "TailwindCSS", "Node.js", "Python"];
  const iconTags = [
    "devicon:react",
    "devicon:typescript",
    "devicon:tailwindcss",
    "devicon:nodejs",
    "devicon:python",
  ];

  return (
    <section id="about" className="animate-fade-in space-y-8">
      <div className="flex flex-col sm:flex-row gap-8 items-start sm:items-center">
        <div className="relative group">
          <div className="w-24 h-24 sm:w-24 sm:h-24 rounded-full overflow-hidden border border-zinc-300 dark:border-zinc-800 group-hover:border-zinc-500 dark:group-hover:border-zinc-600 transition-colors bg-zinc-200 dark:bg-zinc-900">
            <div className="w-full h-full bg-linear-to-tr from-zinc-400 to-zinc-200 dark:from-zinc-700 dark:to-zinc-900 flex items-center justify-center text-zinc-500">
              <img src="https://github.com/davidcst4.png" alt="David Araujo" />
            </div>
          </div>
          <div className="absolute -bottom-1 -right-1 bg-zinc-100 dark:bg-zinc-950 rounded-full p-1 border border-zinc-300 dark:border-zinc-800">
            <div className="size-3 bg-red-500/80 rounded-full animate-pulse" />
          </div>
        </div>
      </div>
      <div className="space-y-3">
        <h1 className="text-3xl sm:text-4xl font-medium tracking-tighter text-zinc-950 dark:text-zinc-100">
          David Araujo
        </h1>
        <p className="text-base sm:text-lg leading-relaxed text-zinc-700 dark:text-zinc-400 font-light max-w-lg">
          <span className="font-medium text-zinc-950 dark:text-zinc-100">
            Desenvolvedor Full Stack
          </span>{" "}
          &{" "}
          <span className="font-medium text-zinc-950 dark:text-zinc-100">
            Técnico em Suporte
          </span>{" "}
          com foco em construir interfaces intuitivas e acessíveis. Criando
          interfaces minimalistas e modernas com foco na experiência do usuário.
        </p>
        <div className="flex items-center gap-2 text-zinc-600">
          <Icon icon="solar:map-point-linear" width={14} stroke-width={1.5} />
          <span>Brasília, BR</span>
        </div>
      </div>

      <div className="flex flex-wrap gap-2">
        {tags.map((tag, index) => (
          <span
            key={tag}
            className="px-3 py-1 rounded-full border border-zinc-300 dark:border-zinc-800 bg-zinc-300/40 dark:bg-zinc-900/50 text-xs text-zinc-800 dark:text-zinc-300 flex items-center gap-2"
          >
            <Icon icon={iconTags[index]} width={14} stroke-width={1.5} />
            {tag}
          </span>
        ))}
      </div>
    </section>
  );
}
