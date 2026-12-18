import * as React from "react"
import { skills, SkillItem } from "@/data/skills"
import { SpotlightCard } from "@/components/ui/SpotlightCard"
import { Badge } from "@/components/ui/badge"
import { FadeIn } from "@/components/animations/FadeIn"
import {
  Code2,
  FileCode,
  Palette,
  Layers,
  GitBranch,
  Smartphone,
  Sparkles,
  Cpu,
} from "lucide-react"

const getSkillIcon = (id: string) => {
  switch (id) {
    case "html5":
      return <FileCode className="h-6 w-6 text-orange-400" />
    case "css3":
      return <Palette className="h-6 w-6 text-blue-400" />
    case "javascript":
      return <Code2 className="h-6 w-6 text-yellow-400" />
    case "typescript":
      return <Code2 className="h-6 w-6 text-blue-400" />
    case "react":
      return <Cpu className="h-6 w-6 text-cyan-400" />
    case "tailwindcss":
      return <Layers className="h-6 w-6 text-teal-400" />
    case "git-github":
      return <GitBranch className="h-6 w-6 text-purple-400" />
    case "responsive-design":
      return <Smartphone className="h-6 w-6 text-pink-400" />
    default:
      return <Sparkles className="h-6 w-6 text-purple-400" />
  }
}

export function Skills() {
  const [selectedCategory, setSelectedCategory] = React.useState<string>("All")

  const categories = ["All", "Core Frontend", "Styling & Design", "Tools & Workflow"]

  const filteredSkills = React.useMemo(() => {
    if (selectedCategory === "All") return skills
    return skills.filter((s: SkillItem) => s.category === selectedCategory)
  }, [selectedCategory])

  return (
    <section
      id="skills"
      aria-label="Skills & Technologies Section"
      className="relative py-24 sm:py-32 overflow-hidden border-t border-purple-500/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <FadeIn direction="up">
          <div className="flex items-center justify-between pb-8 border-b border-purple-500/15">
            <div>
              <p className="text-xs font-mono font-semibold text-purple-400 uppercase tracking-widest mb-1">
                Technical Capabilities
              </p>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-heading font-extrabold text-white tracking-tight">
                SKILLS & TECHNOLOGIES
              </h2>
            </div>
            <div className="text-4xl sm:text-6xl md:text-7xl font-display font-black text-purple-600/30 select-none">
              02
            </div>
          </div>
        </FadeIn>

        {/* Filter Pills */}
        <FadeIn direction="up" delay={0.1}>
          <div className="mt-8 flex flex-wrap items-center gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-1.5 rounded-full text-xs font-medium tracking-wide transition-all duration-200 cursor-pointer ${
                  selectedCategory === cat
                    ? "bg-purple-600 text-white shadow-md shadow-purple-600/30 border border-purple-400/40"
                    : "bg-zinc-900/60 text-zinc-400 hover:text-zinc-200 border border-purple-500/15 hover:border-purple-400/30"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </FadeIn>

        {/* Skills Grid */}
        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {filteredSkills.map((skill: SkillItem, index: number) => (
            <FadeIn
              key={skill.id}
              direction="up"
              delay={0.05 * (index % 8)}
              duration={0.5}
            >
              <SpotlightCard
                spotlightColor="rgba(168, 85, 247, 0.22)"
                className="h-full flex flex-col justify-between group hover:border-purple-400/50"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="p-3 rounded-xl bg-purple-950/40 border border-purple-500/20 group-hover:scale-110 group-hover:border-purple-400/50 transition-all duration-300">
                      {getSkillIcon(skill.id)}
                    </div>
                    {skill.highlight && (
                      <Badge variant="glow" className="text-[10px] uppercase font-mono">
                        Key Stack
                      </Badge>
                    )}
                  </div>

                  <h3 className="text-lg font-heading font-bold text-white group-hover:text-purple-300 transition-colors">
                    {skill.name}
                  </h3>
                  <p className="mt-1 text-xs font-mono text-purple-400/80">
                    {skill.category}
                  </p>

                  <p className="mt-3 text-xs text-zinc-400 leading-relaxed">
                    {skill.description}
                  </p>
                </div>

                <div className="mt-5 pt-3 border-t border-purple-500/10 flex items-center justify-between">
                  <span className="text-[11px] font-mono text-zinc-500">
                    Frontend Focus
                  </span>
                  <span className="h-1.5 w-1.5 rounded-full bg-purple-400/60 group-hover:bg-purple-400 group-hover:scale-150 transition-all" />
                </div>
              </SpotlightCard>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  )
}
