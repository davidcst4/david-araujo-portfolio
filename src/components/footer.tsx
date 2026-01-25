export function Footer() {
  return (
    <footer className="pt-12 border-t border-zinc-300/60 dark:border-zinc-900/50 flex flex-col sm:flex-row justify-between items-center gap-4 text-sm text-zinc-600 dark:text-zinc-600">
      <p>© {new Date().getFullYear()} All rights reserved.</p>
      <p className="font-light">
        Designed by{" "}
        <a
          className="text-zinc-950 dark:text-zinc-100 hover:text-zinc-800 dark:hover:text-zinc-300 transition-colors font-medium"
          href="https://github.com/davidcst4"
          target="_blank"
        >
          David Araujo
        </a>
        .
      </p>
    </footer>
  );
}
