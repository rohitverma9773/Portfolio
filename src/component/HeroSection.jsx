import { ArrowUpRight, Sparkles } from "lucide-react";

export default function Hero() {
  return (
    <section id="hero" className="relative min-h-screen overflow-hidden bg-[#050505] text-white">

      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(74,222,128,0.16),transparent_28%),radial-gradient(circle_at_bottom_right,_rgba(148,163,184,0.12),transparent_18%),linear-gradient(180deg,#050505_0%,#020202_100%)]" />
      <div className="absolute inset-0 opacity-20 bg-[linear-gradient(90deg,rgba(255,255,255,0.06)_1px,transparent_1px),linear-gradient(rgba(255,255,255,0.06)_1px,transparent_1px)] bg-[size:60px_60px]" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 py-20 sm:px-10">
        <div className="grid gap-16 lg:grid-cols-[1.7fr_1fr] lg:items-end">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-3 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-[11px] uppercase tracking-[0.32em] text-zinc-300">
              <span className="h-2 w-2 rounded-full bg-lime-400" />
              2026 Graphic Design Portfolio
            </span>

            <div className="mt-8 space-y-6">
              <div>
                <p className="text-sm uppercase tracking-[0.4em] text-lime-400">Editorial, Branding & Art Direction</p>
                <h1 className="mt-6 text-6xl font-serif font-semibold tracking-[-0.04em] leading-[0.9] text-white sm:text-7xl lg:text-[6.5rem]">
                  Rohit Kumar Verma
                </h1>
              </div>

              <p className="max-w-2xl text-xl leading-8 text-zinc-300 sm:text-2xl">
                I create bold brand identities, editorial layouts, and visual campaigns for clients who want refined, memorable design with emotional impact.
              </p>

              <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
                <a href="#work" className="inline-flex items-center justify-center rounded-full bg-lime-400 px-8 py-4 text-sm font-semibold text-black transition hover:bg-lime-300">
                  View Portfolio
                  <ArrowUpRight className="ml-3 h-4 w-4" />
                </a>
                <a href="#contact" className="inline-flex items-center justify-center rounded-full border border-white/15 bg-white/5 px-8 py-4 text-sm font-semibold text-white transition hover:border-lime-400 hover:text-lime-400">
                  Start a Project
                </a>
              </div>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-[2rem] border border-white/10 bg-white/5 p-6 backdrop-blur-xl">
              <p className="text-xs uppercase tracking-[0.3em] text-zinc-400">Specialty</p>
              <p className="mt-4 text-3xl font-semibold text-white">Brand Systems</p>
              <p className="mt-3 text-sm leading-6 text-zinc-300">Identity, typography, and motion that elevate premium brands.</p>
            </div>
            <div className="rounded-[2rem] border border-white/10 bg-white/5 p-6 backdrop-blur-xl">
              <p className="text-xs uppercase tracking-[0.3em] text-zinc-400">Experience</p>
              <p className="mt-4 text-3xl font-semibold text-white">Luxury & Tech</p>
              <p className="mt-3 text-sm leading-6 text-zinc-300">Thoughtful digital solutions for modern, high-end audiences.</p>
            </div>
            <div className="rounded-[2rem] border border-white/10 bg-white/5 p-6 backdrop-blur-xl sm:col-span-2">
              <div className="flex items-center gap-3">
                <div className="rounded-2xl bg-lime-400/15 p-3 text-lime-300">
                  <Sparkles className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-xs uppercase tracking-[0.3em] text-zinc-400">Approach</p>
                  <p className="mt-2 text-3xl font-semibold text-white">Strategic Storytelling</p>
                </div>
              </div>
              <p className="mt-4 text-sm leading-6 text-zinc-300">Design systems built with discipline, purpose, and a focus on lasting impact.</p>
            </div>
          </div>
        </div>

        <div className="mt-16 grid gap-4 rounded-[2rem] border border-white/10 bg-white/5 p-8 text-zinc-300 shadow-2xl shadow-black/20 backdrop-blur-xl sm:grid-cols-3">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-zinc-400">Projects</p>
            <p className="mt-4 text-4xl font-semibold text-white">42+</p>
          </div>
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-zinc-400">Clients</p>
            <p className="mt-4 text-4xl font-semibold text-white">18</p>
          </div>
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-zinc-400">Industries</p>
            <p className="mt-4 text-4xl font-semibold text-white">Lifestyle</p>
          </div>
        </div>
      </div>
    </section>
  );
}