import { Icon } from "@iconify-icon/react";
import { useTheme } from "../context/theme";

export function Header() {
  const { theme, toggleTheme } = useTheme();
  return (
    <nav className="fixed top-0 w-full z-50 backdrop-blur-md border-b border-zinc-300/60 dark:border-zinc-900/50 bg-zinc-100/90 dark:bg-zinc-950/70">
      <div className="max-w-2xl mx-auto px-6 h-14 flex items-center justify-between">
        <span className="font-medium text-xl tracking-tight text-zinc-950 dark:text-zinc-100 hover:text-zinc-800 dark:hover:text-zinc-300 transition-colors uppercase">
          David Araujo
        </span>
        <button
          type="button"
          onClick={toggleTheme}
          aria-label={
            theme === "dark" ? "Ativar tema claro" : "Ativar tema escuro"
          }
          className="p-2 flex items-center rounded-lg text-zinc-700 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-zinc-100 hover:bg-zinc-300 dark:hover:bg-zinc-800 transition-colors"
        >
          {theme === "dark" ? (
            <Icon icon="solar:sun-2-linear" width="24" stroke-width="1.5" />
          ) : (
            <Icon icon="solar:moon-linear" width="24" stroke-width="1.5" />
          )}
        </button>
      </div>
    </nav>
  );
}
