import { Icon } from "@iconify-icon/react";

export function About() {
  return (
    <>
      {" "}
      <section id="about" className="animate-fade-in space-y-8">
        <div className="flex flex-col sm:flex-row gap-8 items-start sm:items-center">
          <div className="relative group">
            <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-full overflow-hidden border border-zinc-800 group-hover:border-zinc-600 transition-colors bg-zinc-900">
              <div className="w-full h-full bg-linear-to-tr from-zinc-700 to-zinc-900 flex items-center justify-center text-zinc-500">
                <img
                  src="https://github.com/davidcst4.png"
                  alt="Foto de David Araujo"
                />
              </div>
            </div>
            <div className="absolute -bottom-1 -right-1 bg-zinc-950 rounded-full p-1 border border-zinc-800">
              <div className="size-3 bg-red-500/80 rounded-full animate-pulse" />
            </div>
          </div>
        </div>
        <div className="space-y-3">
          <h1 className="text-3xl sm:text-4xl font-medium tracking-tighter text-zinc-100">
            David Araujo
          </h1>
          <p className="text-base sm:text-lg leading-relaxed text-zinc-400 font-light max-w-lg">
            <span className="font-medium text-zinc-100">
              Full Stack Developer
            </span>{" "}
            & <span className="font-medium text-zinc-100">Help Desk IT</span>{" "}
            focused on building intuitive and accessible user interfaces.
            Crafting minimalist and modern interfaces with a focus on user
            experience.
          </p>
          <div className="flex items-center gap-2 text-zinc-500">
            <Icon icon="solar:map-point-linear" width={14} stroke-width={1.5} />
            <span>Brasilia, BR</span>
          </div>
        </div>

        <div className="flex flex-wrap gap-2">
          <span className="px-3 py-1 rounded-full border border-zinc-800 bg-zinc-900/50 text-xs text-zinc-300">
            React
          </span>
          <span className="px-3 py-1 rounded-full border border-zinc-800 bg-zinc-900/50 text-xs text-zinc-300">
            TypeScript
          </span>
          <span className="px-3 py-1 rounded-full border border-zinc-800 bg-zinc-900/50 text-xs text-zinc-300">
            TailwindCSS
          </span>
          <span className="px-3 py-1 rounded-full border border-zinc-800 bg-zinc-900/50 text-xs text-zinc-300">
            Node.js
          </span>
          <span className="px-3 py-1 rounded-full border border-zinc-800 bg-zinc-900/50 text-xs text-zinc-300">
            Python
          </span>
        </div>
      </section>
    </>
  );
}
