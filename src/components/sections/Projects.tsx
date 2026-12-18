import * as React from "react"
import { projects, Project } from "@/data/projects"
import { Button } from "@/components/ui/button"
import { FadeIn } from "@/components/animations/FadeIn"
import { ExternalLink, Sparkles } from "lucide-react"
import { GithubIcon } from "@/components/icons/BrandIcons"

export function Projects() {
  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top
    e.currentTarget.style.setProperty("--mouse-x", `${x}px`)
    e.currentTarget.style.setProperty("--mouse-y", `${y}px`)
  }

  return (
    <section
      id="projects"
      aria-label="Projects Section"
      className="relative py-24 sm:py-32 overflow-hidden border-t border-purple-500/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <FadeIn direction="up">
          <div className="flex items-center justify-between pb-8 border-b border-purple-500/15">
            <div>
              <p className="text-xs font-mono font-semibold text-purple-400 uppercase tracking-widest mb-1">
                Featured Work & Applications
              </p>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-heading font-extrabold text-white tracking-tight">
                FEATURED PROJECTS
              </h2>
            </div>
            <div className="text-4xl sm:text-6xl md:text-7xl font-display font-black text-purple-600/30 select-none">
              03
            </div>
          </div>
        </FadeIn>

        {/* Informative Subtitle Notice */}
        <FadeIn direction="up" delay={0.1}>
          <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
            <p className="text-sm text-zinc-400 max-w-2xl leading-relaxed">
              A curated selection of web applications and management systems highlighting responsive design, type-safe architectures, database integration, and intuitive user experiences.
            </p>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-purple-950/40 border border-purple-500/25 text-xs text-purple-300 font-mono">
              <Sparkles className="h-3.5 w-3.5 text-purple-400" />
              <span>3 Selected Projects</span>
            </div>
          </div>
        </FadeIn>

        {/* Responsive Projects Grid: 3 cols desktop, 2 cols tablet, 1 col mobile */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 items-stretch">
          {projects.map((project: Project, index: number) => {
            const hasGithub = Boolean(project.githubUrl && project.githubUrl.trim() !== "")
            const hasLive = Boolean(project.liveUrl && project.liveUrl.trim() !== "")

            return (
              <FadeIn
                key={project.id}
                direction="up"
                delay={0.1 * index}
                duration={0.6}
                className="h-full"
              >
                <article
                  onMouseMove={handleMouseMove}
                  tabIndex={0}
                  className="group relative flex flex-col h-full rounded-2xl border border-purple-500/15 bg-zinc-950/70 overflow-hidden backdrop-blur-md transition-all duration-300 hover:border-purple-400/40 hover:shadow-2xl hover:shadow-purple-950/40 hover:-translate-y-1.5 focus-visible:ring-2 focus-visible:ring-purple-400 focus-visible:outline-none"
                >
                  {/* Subtle React Bits mouse-tracking spotlight radial glow */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -inset-px opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-2xl"
                    style={{
                      background:
                        "radial-gradient(550px circle at var(--mouse-x, 50%) var(--mouse-y, 50%), rgba(168, 85, 247, 0.12), transparent 45%)",
                    }}
                  />

                  {/* Top Ambient Card Glow */}
                  <div
                    aria-hidden="true"
                    className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-purple-600/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                  />

                  {/* Project Image Container */}
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-zinc-900 border-b border-purple-500/15 shrink-0">
                    <img
                      src={project.image}
                      alt={`${project.title} — ${project.category}`}
                      loading="lazy"
                      width={640}
                      height={400}
                      className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                      onError={(e) => {
                        const target = e.currentTarget
                        target.style.display = "none"
                        const parent = target.parentElement
                        if (parent) {
                          parent.classList.add(
                            "flex",
                            "items-center",
                            "justify-center",
                            "bg-purple-950/30"
                          )
                          const placeholder = document.createElement("div")
                          placeholder.className =
                            "p-4 text-center text-xs font-mono text-purple-300"
                          placeholder.textContent = project.title
                          parent.appendChild(placeholder)
                        }
                      }}
                    />

                    {/* Gradient Overlay */}
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-zinc-950/90 via-zinc-950/20 to-transparent pointer-events-none"
                    />

                    {/* Category Pill floating on image */}
                    <div className="absolute top-3 left-3 z-10">
                      <span className="inline-flex items-center px-2.5 py-1 rounded-full text-[11px] font-mono font-medium tracking-wide bg-zinc-950/80 text-purple-300 border border-purple-500/30 backdrop-blur-md shadow-sm">
                        {project.category}
                      </span>
                    </div>

                    {/* Project index badge */}
                    <div className="absolute top-3 right-3 z-10">
                      <span className="inline-flex items-center px-2 py-0.5 rounded-md text-[10px] font-mono font-bold tracking-wider text-purple-300/80 bg-purple-950/60 border border-purple-500/20 backdrop-blur-md">
                        0{index + 1}
                      </span>
                    </div>
                  </div>

                  {/* Project Card Content */}
                  <div className="p-6 flex flex-col flex-1 justify-between gap-5 relative z-10">
                    <div className="space-y-3">
                      <h3 className="text-xl font-heading font-bold text-white tracking-tight group-hover:text-purple-300 transition-colors">
                        {project.title}
                      </h3>

                      <p className="text-sm text-zinc-300/85 leading-relaxed">
                        {project.description}
                      </p>

                      {/* Technology Badges */}
                      <div className="flex flex-wrap gap-1.5 pt-2">
                        {project.technologies.map((tech) => (
                          <span
                            key={tech}
                            className="inline-flex items-center px-2.5 py-1 rounded-md text-[11px] font-mono font-medium bg-purple-950/35 text-purple-200 border border-purple-500/20"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Optional Action Links - Omitted when URLs are not provided */}
                    {(hasLive || hasGithub) && (
                      <div className="pt-4 border-t border-purple-500/10 flex items-center gap-2">
                        {hasLive && (
                          <Button
                            size="sm"
                            variant="glow"
                            asChild
                            className="text-xs font-semibold"
                          >
                            <a
                              href={project.liveUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                            >
                              <span>Live Preview</span>
                              <ExternalLink className="h-3.5 w-3.5" />
                            </a>
                          </Button>
                        )}

                        {hasGithub && (
                          <Button
                            size="sm"
                            variant="secondary"
                            asChild
                            className="text-xs"
                          >
                            <a
                              href={project.githubUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                            >
                              <GithubIcon className="h-3.5 w-3.5" />
                              <span>Code</span>
                            </a>
                          </Button>
                        )}
                      </div>
                    )}
                  </div>
                </article>
              </FadeIn>
            )
          })}
        </div>
      </div>
    </section>
  )
}

