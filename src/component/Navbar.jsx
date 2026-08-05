export default function Navbar() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 bg-[#050505]/95 border-b border-white/10 shadow-[0_10px_40px_rgba(0,0,0,0.35)] backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 md:px-10">
        <a href="#hero" className="flex items-center gap-3 text-white">
          <span className="flex h-10 w-10 items-center justify-center rounded-full border border-lime-400 bg-lime-400/10 text-sm font-semibold text-lime-300 shadow-[0_0_20px_rgba(132,204,22,0.35)]">
            R
          </span>
          <div>
            <p className="text-sm uppercase tracking-[0.35em] text-zinc-400">Rohit Kumar Verma</p>
            <p className="text-xs uppercase tracking-[0.4em] text-lime-400">Graphic Designer</p>
          </div>
        </a>

        <nav className="hidden items-center gap-8 md:flex">
          {[
            { href: "#hero", label: "Home" },
            { href: "#about", label: "About" },
            { href: "#content", label: "Work" },
            { href: "#contact", label: "Contact" },
          ].map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="group relative text-sm uppercase tracking-[0.35em] text-zinc-400 transition hover:text-white"
            >
              {item.label}
              <span className="absolute inset-x-0 -bottom-1 mx-auto h-0.5 w-8 scale-x-0 rounded-full bg-lime-400 transition duration-300 group-hover:scale-x-100" />
            </a>
          ))}
        </nav>

        <a
          href="#contact"
          className="hidden rounded-full border border-lime-400 bg-lime-400/10 px-5 py-2 text-sm font-semibold uppercase tracking-[0.35em] text-lime-300 transition hover:bg-lime-400 hover:text-black md:inline-flex"
        >
          Hire Me
        </a>
      </div>
    </header>
  );
}
