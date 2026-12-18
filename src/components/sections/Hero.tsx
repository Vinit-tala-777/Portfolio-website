import * as React from "react"
import { ArrowDown, Mail, Code2, Sparkles, Terminal } from "lucide-react"
import { Button } from "@/components/ui/button"
import { portfolioConfig } from "@/data/portfolio"
import { FadeIn } from "@/components/animations/FadeIn"

export function Hero() {
  const { hero } = portfolioConfig

  const handleScrollTo = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault()
    const target = document.querySelector(href)
    if (target) {
      target.scrollIntoView({ behavior: "smooth" })
    }
  }

  return (
    <section
      id="home"
      aria-label="Hero Section"
      className="relative min-h-[92vh] flex items-center justify-center pt-6 pb-16 lg:pb-24 overflow-hidden"
    >
      {/* Background radial violet glow centered behind portrait */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-1/2 -translate-y-1/2 w-[700px] h-[700px] rounded-full blur-[160px] opacity-35 -z-10"
        style={{
          background: "radial-gradient(circle, #7e22ce 0%, #3b0764 60%, transparent 100%)",
        }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          {/* Left Column: Bold Graphic Headline matching user's reference */}
          <div className="lg:col-span-7 flex flex-col items-start space-y-4 text-left z-10">

            {/* Giant Title Block matching reference design */}
            <FadeIn direction="up" delay={0.2}>
              <div className="space-y-0 select-none">
                {/* Main Name: VINIT TALA (Replaced 'PORTFOLIO') */}
                <h1 className="text-5xl sm:text-7xl md:text-8xl lg:text-[6.8rem] font-heading font-black text-white tracking-tighter leading-[0.92] uppercase">
                  {hero.heading}
                </h1>

                {/* 2026 Display Typography with Electric Violet Gradient */}
                <div className="text-6xl sm:text-8xl md:text-9xl lg:text-[8.5rem] font-heading font-black tracking-tighter leading-[0.88] bg-clip-text text-transparent bg-gradient-to-r from-purple-400 via-violet-500 to-indigo-500 filter drop-shadow-[0_12px_45px_rgba(168,85,247,0.4)] -mt-1 sm:-mt-2">
                  {hero.year || "2026"}
                </div>
              </div>
            </FadeIn>

            {/* Signature & Subtitle matching the graphic cover */}
            <FadeIn direction="up" delay={0.3}>
              <div className="space-y-2 pt-1">
                {/* Handwritten cursive signature */}
                <p className="font-signature text-3xl sm:text-4xl text-white tracking-wide rotate-[-2deg] drop-shadow-md">
                  {hero.signature || "Vinit Tala"}
                </p>

                {/* Violet accent dash */}
                <div className="h-1 w-12 rounded-full bg-gradient-to-r from-purple-500 to-indigo-500" />

                {/* Tracked uppercase subtitle */}
                <p className="text-xs sm:text-sm font-mono tracking-[0.22em] text-zinc-300 font-semibold uppercase">
                  {hero.tagline || "FRONTEND DEVELOPER | MCA STUDENT"}
                </p>
              </div>
            </FadeIn>

            {/* Concise Bio Sentence */}
            <FadeIn direction="up" delay={0.35}>
              <p className="text-sm sm:text-base text-zinc-400 max-w-xl leading-relaxed pt-1">
                {hero.description}
              </p>
            </FadeIn>

            {/* CTAs */}
            <FadeIn direction="up" delay={0.4}>
              <div className="flex flex-wrap items-center gap-4 pt-2">
                <Button
                  size="lg"
                  variant="glow"
                  asChild
                  className="group font-semibold text-xs sm:text-sm tracking-wide"
                >
                  <a
                    href={hero.primaryCtaHref}
                    onClick={(e) => handleScrollTo(e, hero.primaryCtaHref)}
                  >
                    <span>{hero.primaryCtaText}</span>
                    <ArrowDown className="h-4 w-4 transition-transform group-hover:translate-y-1" />
                  </a>
                </Button>

                <Button
                  size="lg"
                  variant="secondary"
                  asChild
                  className="font-medium text-xs sm:text-sm tracking-wide"
                >
                  <a
                    href={hero.secondaryCtaHref}
                    onClick={(e) => handleScrollTo(e, hero.secondaryCtaHref)}
                  >
                    <Mail className="h-4 w-4 text-purple-400" />
                    <span>{hero.secondaryCtaText}</span>
                  </a>
                </Button>
              </div>
            </FadeIn>

            {/* Key Stack Footnote */}
            <FadeIn direction="up" delay={0.45}>
              <div className="pt-4 border-t border-purple-500/15 w-full flex flex-wrap items-center gap-3 text-xs text-zinc-400">
                <div className="flex items-center gap-1.5">
                  <Terminal className="h-3.5 w-3.5 text-purple-400" />
                  <span className="font-mono text-zinc-300">MCA Student</span>
                </div>
                <span className="text-zinc-600">•</span>
                <div className="flex items-center gap-1.5">
                  <Code2 className="h-3.5 w-3.5 text-purple-400" />
                  <span className="font-mono text-zinc-300">React + TypeScript</span>
                </div>
                <span className="text-zinc-600">•</span>
                <div className="flex items-center gap-1.5">
                  <Sparkles className="h-3.5 w-3.5 text-purple-400" />
                  <span className="font-mono text-zinc-300">Modern Frontend</span>
                </div>
              </div>
            </FadeIn>
          </div>

          {/* Right Column: Exact Portrait with Glowing Violet Aura */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end relative">
            <FadeIn direction="left" delay={0.25} duration={0.8} className="relative w-full max-w-md sm:max-w-lg">
              {/* Outer Glowing Atmosphere */}
              <div
                aria-hidden="true"
                className="absolute inset-0 rounded-full bg-gradient-to-br from-purple-600/30 via-violet-600/20 to-transparent blur-3xl opacity-75 -z-10"
              />

              {/* Portrait Container */}
              <div className="relative w-full aspect-[452/576] max-h-[580px] overflow-hidden rounded-3xl group">
                <img
                  src={hero.heroImage}
                  alt={hero.heroImageAlt}
                  className="w-full h-full object-contain object-bottom drop-shadow-[0_15px_35px_rgba(126,34,206,0.35)] transition-transform duration-700 ease-out group-hover:scale-[1.02]"
                  loading="eager"
                />

                {/* Subtle bottom fade gradient to seamlessly blend into page */}
                <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#080511] via-[#080511]/40 to-transparent pointer-events-none" />

                {/* Floating Status Pill */}
                <div className="absolute bottom-4 right-4 rounded-xl border border-purple-400/30 bg-[#0e0922]/90 px-3.5 py-2 backdrop-blur-md shadow-xl flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
                  <span className="text-xs font-mono font-medium text-white">Open to Opportunities</span>
                </div>
              </div>
            </FadeIn>
          </div>
        </div>
      </div>
    </section>
  )
}
