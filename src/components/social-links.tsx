import { Icon } from "@iconify-icon/react";

export function SocialLinks() {
  return (
    <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-40 animate-fade-in delay-300">
      <div className="flex items-center gap-1 p-1.5 rounded-full border border-zinc-300 dark:border-zinc-800 bg-zinc-200/90 dark:bg-zinc-900/80 backdrop-blur-md shadow-lg shadow-zinc-500/25 dark:shadow-zinc-950/50">
        <a
          className="p-2 text-zinc-700 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-zinc-100 hover:bg-zinc-300 dark:hover:bg-zinc-800 rounded-full transition-all group flex items-center"
          href="https://github.com/davidcst4"
          target="_blank"
        >
          <Icon icon="mdi:github" width="32" stroke-width="1.5" />
          <span className="absolute -top-10 left-1/2 -translate-x-1/2 bg-zinc-800 text-zinc-200 px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
            Github
          </span>
        </a>
        <a
          href="https://www.linkedin.com/in/davidcsta/"
          target="_blank"
          className="p-2 text-zinc-700 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-zinc-100 hover:bg-zinc-300 dark:hover:bg-zinc-800 rounded-full transition-all group flex items-center"
        >
          <Icon icon="mdi:linkedin" width="32" stroke-width="1.5" />
          <span className="absolute -top-10 left-1/2 -translate-x-1/2 bg-zinc-800 text-zinc-200 px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
            Linkedin
          </span>
        </a>
        <a
          href="mailto:davidcst.araujo@gmail.com"
          className="p-2 text-zinc-700 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-zinc-100 hover:bg-zinc-300 dark:hover:bg-zinc-800 rounded-full transition-all group flex items-center"
        >
          <Icon icon="mdi:email" width="32" stroke-width="1.5" />
          <span className="absolute -top-10 left-1/2 -translate-x-1/2 bg-zinc-800 text-zinc-200 px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
            Email
          </span>
        </a>
        <div className="w-px h-4 bg-zinc-300 dark:bg-zinc-800 mx-1" />

        <a
          href="#"
          className="p-2 text-zinc-700 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-zinc-100 hover:bg-zinc-300 dark:hover:bg-zinc-800 rounded-full transition-all group flex items-center"
          aria-label="Resume"
        >
          <Icon icon="solar:file-text-linear" width="32" stroke-width="1.5" />
          <span className="absolute -top-10 left-1/2 -translate-x-1/2 bg-zinc-800 text-zinc-200 px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
            Download CV
          </span>
        </a>
      </div>
    </div>
  );
}
