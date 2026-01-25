export function Header() {
  return (
    <>
      <nav className="fixed top-0 w-full z-50 backdrop-blur-md border-b border-zinc-900/50 bg-zinc-950/70">
        <div className="max-w-2xl mx-auto px-6 h-14 flex items-center justify-between">
          <span className="font-medium text-lg tracking-tight text-zinc-100 hover:text-zinc-300 transition-colors uppercase">
            David Araujo
          </span>
        </div>
      </nav>
    </>
  );
}
