import { ArrowUp, Mail } from "lucide-react"
import { portfolioConfig } from "@/data/portfolio"
import { GithubIcon, LinkedinIcon } from "@/components/icons/BrandIcons"

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" })
  }

  const { socials } = portfolioConfig
  const currentYear = new Date().getFullYear()

  return (
    <footer className="border-t border-purple-500/15 bg-[#06040d]/90 py-12 text-zinc-400">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          {/* Brand Column */}
          <div className="md:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-purple-600/30 border border-purple-400/40 text-white font-display font-bold text-sm">
                VT
              </div>
              <span className="font-display font-bold text-lg text-white tracking-wider">
                {portfolioConfig.name}
              </span>
            </div>
            <p className="text-sm text-zinc-400 max-w-sm leading-relaxed">
              MCA Student & Frontend Developer focused on building clean, high-performance, and responsive web applications.
            </p>
            <div className="flex items-center gap-3 pt-2">
              {socials.github ? (
                <a
                  href={socials.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-9 w-9 items-center justify-center rounded-lg bg-zinc-900 border border-purple-500/20 text-zinc-300 hover:text-white hover:border-purple-400/60 transition-colors"
                  aria-label="GitHub Profile"
                >
                  <GithubIcon className="h-4 w-4" />
                </a>
              ) : null}
              {socials.linkedin ? (
                <a
                  href={socials.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-9 w-9 items-center justify-center rounded-lg bg-zinc-900 border border-purple-500/20 text-zinc-300 hover:text-white hover:border-purple-400/60 transition-colors"
                  aria-label="LinkedIn Profile"
                >
                  <LinkedinIcon className="h-4 w-4" />
                </a>
              ) : null}
              {socials.email ? (
                <a
                  href={`mailto:${socials.email}`}
                  className="flex h-9 w-9 items-center justify-center rounded-lg bg-zinc-900 border border-purple-500/20 text-zinc-300 hover:text-white hover:border-purple-400/60 transition-colors"
                  aria-label="Email Address"
                >
                  <Mail className="h-4 w-4" />
                </a>
              ) : null}
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-3">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-zinc-200">
              Navigation
            </h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#home" className="hover:text-purple-300 transition-colors">
                  Home
                </a>
              </li>
              <li>
                <a href="#about" className="hover:text-purple-300 transition-colors">
                  About Me
                </a>
              </li>
              <li>
                <a href="#skills" className="hover:text-purple-300 transition-colors">
                  Skills & Tools
                </a>
              </li>
              <li>
                <a href="#projects" className="hover:text-purple-300 transition-colors">
                  Featured Projects
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-purple-300 transition-colors">
                  Get In Touch
                </a>
              </li>
            </ul>
          </div>

          {/* Technology Stack Info */}
          <div className="space-y-3">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-zinc-200">
              Built With
            </h4>
            <ul className="space-y-1.5 text-xs text-zinc-400">
              <li className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-purple-400" />
                React 19 & TypeScript
              </li>
              <li className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-purple-400" />
                Vite & Bun Runtime
              </li>
              <li className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-purple-400" />
                Tailwind CSS
              </li>
              <li className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-purple-400" />
                shadcn/ui & React Bits
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-purple-500/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-zinc-500">
          <p>© {currentYear} {portfolioConfig.name}. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <button
              onClick={scrollToTop}
              className="inline-flex items-center gap-1.5 text-purple-400 hover:text-purple-300 transition-colors font-medium cursor-pointer"
            >
              Back to top
              <ArrowUp className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  )
}
