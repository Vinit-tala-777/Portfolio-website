import * as React from "react"
import { Menu, X, ArrowUpRight, Sparkles } from "lucide-react"
import { useScrollSpy } from "@/hooks/useScrollSpy"
import { Button } from "@/components/ui/button"
import { portfolioConfig } from "@/data/portfolio"
import { cn } from "@/lib/utils"

const navItems = [
  { label: "Home", href: "#home", id: "home" },
  { label: "About", href: "#about", id: "about" },
  { label: "Skills", href: "#skills", id: "skills" },
  { label: "Projects", href: "#projects", id: "projects" },
  { label: "Contact", href: "#contact", id: "contact" },
]

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false)
  const [isScrolled, setIsScrolled] = React.useState(false)
  const activeSection = useScrollSpy(navItems.map((item) => item.id), 120)

  React.useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20)
    }
    window.addEventListener("scroll", handleScroll, { passive: true })
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  // Close mobile menu on ESC
  React.useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileMenuOpen(false)
    }
    window.addEventListener("keydown", handleKeyDown)
    return () => window.removeEventListener("keydown", handleKeyDown)
  }, [])

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault()
    setMobileMenuOpen(false)
    const target = document.querySelector(href)
    if (target) {
      target.scrollIntoView({ behavior: "smooth" })
    }
  }

  return (
    <header
      className={cn(
        "sticky top-0 z-50 w-full transition-all duration-300",
        isScrolled
          ? "bg-[#080511]/85 backdrop-blur-xl border-b border-purple-500/15 shadow-lg shadow-black/40 py-3.5"
          : "bg-transparent py-5"
      )}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <a
            href="#home"
            onClick={(e) => handleNavClick(e, "#home")}
            className="group flex items-center gap-3 text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-400 rounded-lg p-1"
          >
            <div className="relative flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-purple-600 to-indigo-700 text-white font-display font-bold shadow-[0_0_15px_rgba(168,85,247,0.4)] group-hover:shadow-[0_0_22px_rgba(168,85,247,0.7)] transition-all duration-300">
              <span className="text-sm tracking-wider">VT</span>
              <span className="absolute -top-1 -right-1 flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-purple-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-purple-500"></span>
              </span>
            </div>
            <div className="flex flex-col">
              <span className="font-display font-bold tracking-wider text-base sm:text-lg text-white group-hover:text-purple-300 transition-colors">
                {portfolioConfig.name}
              </span>
              <span className="text-[11px] font-medium tracking-widest text-purple-400/90 uppercase -mt-0.5">
                Frontend Dev
              </span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav
            aria-label="Main Navigation"
            className="hidden md:flex items-center gap-1 rounded-full border border-purple-500/20 bg-zinc-950/60 p-1.5 backdrop-blur-lg shadow-inner shadow-purple-950/20"
          >
            {navItems.map((item) => {
              const isActive = activeSection === item.id
              return (
                <a
                  key={item.id}
                  href={item.href}
                  onClick={(e) => handleNavClick(e, item.href)}
                  className={cn(
                    "relative px-4 py-1.5 text-xs font-medium uppercase tracking-wider transition-all duration-200 rounded-full",
                    isActive
                      ? "text-white bg-purple-600/30 border border-purple-400/30 shadow-[0_0_12px_rgba(168,85,247,0.25)]"
                      : "text-zinc-400 hover:text-zinc-100 hover:bg-white/5"
                  )}
                >
                  {item.label}
                  {isActive && (
                    <span className="absolute -bottom-1 left-1/2 h-1 w-4 -translate-x-1/2 rounded-full bg-purple-400 blur-[2px]" />
                  )}
                </a>
              )
            })}
          </nav>

          {/* Right Action CTA */}
          <div className="hidden md:flex items-center gap-3">
            <Button
              variant="glow"
              size="sm"
              asChild
              className="gap-1.5 font-medium tracking-wide text-xs uppercase"
            >
              <a
                href="#contact"
                onClick={(e) => handleNavClick(e, "#contact")}
              >
                Let's Talk
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </Button>
          </div>

          {/* Mobile Menu Toggle */}
          <div className="flex md:hidden">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="inline-flex items-center justify-center rounded-xl p-2.5 text-zinc-300 hover:text-white bg-white/5 border border-purple-500/20 focus:outline-none focus:ring-2 focus:ring-purple-400"
              aria-controls="mobile-menu"
              aria-expanded={mobileMenuOpen}
              aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
            >
              {mobileMenuOpen ? (
                <X className="h-5 w-5 text-purple-300" />
              ) : (
                <Menu className="h-5 w-5 text-purple-300" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Menu */}
        {mobileMenuOpen && (
          <div
            id="mobile-menu"
            className="md:hidden mt-3 rounded-2xl border border-purple-500/25 bg-[#0e0822]/95 p-4 backdrop-blur-2xl shadow-2xl animate-in fade-in slide-in-from-top-2 duration-200"
          >
            <nav className="flex flex-col space-y-1">
              {navItems.map((item) => {
                const isActive = activeSection === item.id
                return (
                  <a
                    key={item.id}
                    href={item.href}
                    onClick={(e) => handleNavClick(e, item.href)}
                    className={cn(
                      "flex items-center justify-between rounded-xl px-4 py-3 text-sm font-medium tracking-wide transition-colors",
                      isActive
                        ? "bg-purple-600/30 text-white border border-purple-400/30"
                        : "text-zinc-300 hover:bg-white/5 hover:text-white"
                    )}
                  >
                    <span>{item.label}</span>
                    {isActive && <Sparkles className="h-4 w-4 text-purple-300" />}
                  </a>
                )
              })}
              <div className="pt-2">
                <Button
                  variant="glow"
                  className="w-full justify-center gap-2 mt-1"
                  asChild
                >
                  <a
                    href="#contact"
                    onClick={(e) => handleNavClick(e, "#contact")}
                  >
                    Let's Talk
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                </Button>
              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
  )
}
