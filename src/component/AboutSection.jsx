export default function AboutSection() {
  return (
    <section id="about" className="bg-[#0d0d0d] text-zinc-300 py-24">
      <div className="max-w-6xl mx-auto px-6 md:px-10">
        <div className="grid gap-16 lg:grid-cols-[1.2fr_0.8fr] lg:items-start">
          <div className="space-y-6">
            <p className="text-sm uppercase tracking-[0.32em] text-lime-400">About</p>
            <h2 className="text-4xl font-semibold text-white sm:text-5xl">
              Design-led development with a storyteller's eye.
            </h2>
            <p className="max-w-3xl text-lg leading-8 text-zinc-400 sm:text-xl">
              I blend creative design with front-end development to build seamless digital experiences. My work is rooted in strong visual systems, clear structure, and polished execution.
            </p>
          </div>

          <div className="grid gap-4 rounded-[2rem] border border-white/10 bg-white/5 p-8 backdrop-blur-xl shadow-2xl shadow-black/20">
            <div>
              <p className="text-xs uppercase tracking-[0.3em] text-zinc-400">Role</p>
              <p className="mt-3 text-2xl font-semibold text-white">Graphic Designer</p>
            </div>
            <div>
              <p className="text-xs uppercase tracking-[0.3em] text-zinc-400">Experience</p>
              <p className="mt-3 text-2xl font-semibold text-white">6 months @ Kreativan Technology</p>
            </div>
            <div>
              <p className="text-xs uppercase tracking-[0.3em] text-zinc-400">Strengths</p>
              <ul className="mt-3 space-y-2 text-sm leading-6 text-zinc-300">
                <li>• Strategic visual systems</li>
                <li>• Brand identity and editorial design</li>
                <li>• Thoughtful visual storytelling</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-12 space-y-8 text-base leading-8 text-zinc-300 sm:text-lg">
          <p>
            Hi, I'm <span className="text-white font-medium">Rohit Kumar Verma</span>. I design compelling visual identities, editorial systems, and brand campaigns that feel premium, memorable, and confidently crafted.
          </p>

          <p>
            With six months of graphic design experience at <span className="text-white font-medium">Kreativan Technology</span>, I have contributed to brand refreshes, marketing collateral, and polished digital presentations.
          </p>

          <p>
            My process begins with strong concepting and evolves through visual systems, typography, and thoughtful composition. I focus on work that communicates clearly and elevates the brand in every interaction.
          </p>
        </div>

      </div>
    </section>
  );
}