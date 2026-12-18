import { Header } from "@/components/layout/Header"
import { Footer } from "@/components/layout/Footer"
import { Hero } from "@/components/sections/Hero"
import { About } from "@/components/sections/About"
import { Skills } from "@/components/sections/Skills"
import { Projects } from "@/components/sections/Projects"
import { Contact } from "@/components/sections/Contact"
import { AmbientBackground } from "@/components/animations/AmbientBackground"

export function App() {
  return (
    <div className="relative min-h-screen bg-[#080511] text-zinc-100 flex flex-col selection:bg-purple-600 selection:text-white">
      {/* Background ambient lighting */}
      <AmbientBackground />

      {/* 1. Header / Navigation */}
      <Header />

      {/* Main Single-Page Content */}
      <main className="flex-1">
        {/* 2. Hero */}
        <Hero />

        {/* 3. About */}
        <About />

        {/* 4. Skills */}
        <Skills />

        {/* 5. Projects */}
        <Projects />

        {/* 6. Contact */}
        <Contact />
      </main>

      {/* 7. Footer */}
      <Footer />
    </div>
  )
}

export default App
