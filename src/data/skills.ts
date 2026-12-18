export interface SkillItem {
  id: string
  name: string
  category: "Core Frontend" | "Styling & Design" | "Tools & Workflow"
  description: string
  highlight?: boolean
}

export const skills: SkillItem[] = [
  {
    id: "html5",
    name: "HTML5",
    category: "Core Frontend",
    description: "Semantic markup, modern HTML standards, accessibility structures",
  },
  {
    id: "css3",
    name: "CSS3",
    category: "Styling & Design",
    description: "Modern layouts, Flexbox, Grid, CSS animations, variables",
  },
  {
    id: "javascript",
    name: "JavaScript",
    category: "Core Frontend",
    description: "ES6+ syntax, asynchronous programming, DOM manipulation",
  },
  {
    id: "typescript",
    name: "TypeScript",
    category: "Core Frontend",
    description: "Static typing, interfaces, type safety, modular codebases",
    highlight: true,
  },
  {
    id: "react",
    name: "React",
    category: "Core Frontend",
    description: "Component architecture, hooks, state management, SPA routing",
    highlight: true,
  },
  {
    id: "tailwindcss",
    name: "Tailwind CSS",
    category: "Styling & Design",
    description: "Utility-first design, custom themes, responsive styling",
    highlight: true,
  },
  {
    id: "git-github",
    name: "Git and GitHub",
    category: "Tools & Workflow",
    description: "Version control, commit workflows, branches, collaboration",
  },
  {
    id: "responsive-design",
    name: "Responsive Web Design",
    category: "Styling & Design",
    description: "Mobile-first layouts, fluid typography, cross-device compatibility",
    highlight: true,
  },
]
