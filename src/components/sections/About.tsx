import { portfolioConfig } from "@/data/portfolio"
import { FadeIn } from "@/components/animations/FadeIn"
import { GraduationCap, Code, Compass, Cpu, CheckCircle2 } from "lucide-react"

export function About() {
  const { about } = portfolioConfig

  return (
    <section
      id="about"
      aria-label="About Me Section"
      className="relative py-24 sm:py-32 overflow-hidden border-t border-purple-500/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header: Matching Reference Image (Title + 01) */}
        <FadeIn direction="up">
          <div className="flex items-center justify-between pb-8 border-b border-purple-500/15">
            <div>
              <p className="text-xs font-mono font-semibold text-purple-400 uppercase tracking-widest mb-1">
                Background & Overview
              </p>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-heading font-extrabold text-white tracking-tight">
                {about.title}
              </h2>
            </div>
            <div className="text-4xl sm:text-6xl md:text-7xl font-display font-black text-purple-600/30 select-none">
              {about.sectionNumber}
            </div>
          </div>
        </FadeIn>

        {/* Content Grid */}
        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Column: Greeting and Narrative */}
          <div className="lg:col-span-7 space-y-6">
            <FadeIn direction="up" delay={0.1}>
              <div className="space-y-2">
                <span className="text-sm sm:text-base font-mono uppercase tracking-widest text-zinc-400">
                  {about.greeting.split("VINIT TALA")[0]}
                </span>
                <h3 className="text-2xl sm:text-3xl md:text-4xl font-heading font-black text-purple-400 glow-purple">
                  VINIT TALA
                </h3>
                <p className="text-xs sm:text-sm font-mono tracking-widest text-zinc-400 uppercase">
                  {about.subtitle}
                </p>
              </div>
            </FadeIn>

            <FadeIn direction="up" delay={0.2}>
              <div className="space-y-4 text-zinc-300 text-base leading-relaxed">
                {about.bioParagraphs.map((para, index) => (
                  <p key={index}>{para}</p>
                ))}
              </div>
            </FadeIn>

            {/* Quick Principles */}
            <FadeIn direction="up" delay={0.3}>
              <div className="pt-4 grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="flex items-center gap-2.5 p-3 rounded-xl bg-purple-950/20 border border-purple-500/15 text-sm text-zinc-200">
                  <CheckCircle2 className="h-4 w-4 text-purple-400 shrink-0" />
                  <span>Component-driven architecture</span>
                </div>
                <div className="flex items-center gap-2.5 p-3 rounded-xl bg-purple-950/20 border border-purple-500/15 text-sm text-zinc-200">
                  <CheckCircle2 className="h-4 w-4 text-purple-400 shrink-0" />
                  <span>Pixel-perfect responsive design</span>
                </div>
                <div className="flex items-center gap-2.5 p-3 rounded-xl bg-purple-950/20 border border-purple-500/15 text-sm text-zinc-200">
                  <CheckCircle2 className="h-4 w-4 text-purple-400 shrink-0" />
                  <span>Strong TypeScript typing</span>
                </div>
                <div className="flex items-center gap-2.5 p-3 rounded-xl bg-purple-950/20 border border-purple-500/15 text-sm text-zinc-200">
                  <CheckCircle2 className="h-4 w-4 text-purple-400 shrink-0" />
                  <span>Accessible & semantic markup</span>
                </div>
              </div>
            </FadeIn>
          </div>

          {/* Right Column: Code/Profile Accent Card */}
          <div className="lg:col-span-5">
            <FadeIn direction="left" delay={0.2}>
              <div className="rounded-2xl border border-purple-500/25 bg-[#0f0924]/80 p-6 backdrop-blur-xl shadow-2xl relative overflow-hidden">
                <div className="flex items-center justify-between pb-4 border-b border-purple-500/15">
                  <div className="flex items-center gap-2">
                    <span className="h-3 w-3 rounded-full bg-red-500/80 inline-block" />
                    <span className="h-3 w-3 rounded-full bg-yellow-500/80 inline-block" />
                    <span className="h-3 w-3 rounded-full bg-green-500/80 inline-block" />
                  </div>
                  <span className="text-[11px] font-mono text-zinc-400">developer-profile.ts</span>
                </div>

                <div className="mt-4 font-mono text-xs text-zinc-300 space-y-2 leading-relaxed">
                  <p>
                    <span className="text-purple-400">const</span>{" "}
                    <span className="text-indigo-300">developer</span> = &#123;
                  </p>
                  <p className="pl-4">
                    <span className="text-zinc-400">name:</span>{" "}
                    <span className="text-emerald-300">"Vinit Tala"</span>,
                  </p>
                  <p className="pl-4">
                    <span className="text-zinc-400">degree:</span>{" "}
                    <span className="text-emerald-300">"Master of Computer Applications (MCA)"</span>,
                  </p>
                  <p className="pl-4">
                    <span className="text-zinc-400">role:</span>{" "}
                    <span className="text-emerald-300">"Frontend Developer"</span>,
                  </p>
                  <p className="pl-4">
                    <span className="text-zinc-400">coreStack:</span> [
                    <span className="text-emerald-300">"React"</span>,{" "}
                    <span className="text-emerald-300">"TypeScript"</span>,{" "}
                    <span className="text-emerald-300">"Tailwind CSS"</span>],
                  </p>
                  <p className="pl-4">
                    <span className="text-zinc-400">openToWork:</span>{" "}
                    <span className="text-amber-400">true</span>,
                  </p>
                  <p className="pl-4">
                    <span className="text-zinc-400">passion:</span>{" "}
                    <span className="text-emerald-300">"Crafting engaging interactive UI"</span>
                  </p>
                  <p>&#125;;</p>
                </div>

                <div className="mt-6 pt-5 border-t border-purple-500/15 flex items-center justify-between text-xs text-purple-300">
                  <span className="flex items-center gap-1.5 font-mono">
                    <GraduationCap className="h-4 w-4" />
                    MCA Student
                  </span>
                  <span className="font-mono text-zinc-400">Ready to build</span>
                </div>
              </div>
            </FadeIn>
          </div>
        </div>

        {/* Highlights Bar matching Reference Image Stat Card */}
        <FadeIn direction="up" delay={0.4}>
          <div className="mt-12 rounded-2xl border border-purple-500/20 bg-[#0e0922]/70 p-6 sm:p-8 backdrop-blur-xl shadow-xl">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center divide-y sm:divide-y-0 sm:divide-x divide-purple-500/15">
              {about.highlights.map((item, index) => (
                <div key={index} className="pt-4 sm:pt-0 sm:px-4 flex flex-col items-center">
                  <div className="h-8 w-8 mb-2 flex items-center justify-center rounded-lg bg-purple-600/20 text-purple-300">
                    {index === 0 && <GraduationCap className="h-4 w-4" />}
                    {index === 1 && <Code className="h-4 w-4" />}
                    {index === 2 && <Cpu className="h-4 w-4" />}
                    {index === 3 && <Compass className="h-4 w-4" />}
                  </div>
                  <span className="text-xl sm:text-2xl font-display font-extrabold text-white">
                    {item.value}
                  </span>
                  <span className="text-xs font-semibold text-purple-300 mt-0.5">
                    {item.label}
                  </span>
                  <span className="text-[11px] text-zinc-400 mt-1 max-w-[160px]">
                    {item.sublabel}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  )
}
