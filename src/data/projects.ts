import { Project } from "@/types"

export type { Project }

export const projects: Project[] = [
  {
    id: "book-buddy",
    title: "BOOK BUDDY",
    category: "Library Management System",
    description:
      "A library management system designed to organize library operations and manage book-related information. The project uses a web-based interface and database integration to support library management workflows.",
    // Main dashboard view from ZIP (Picture2.jpg). Alternative views: "/images/book-buddy-login.jpg", "/images/book-buddy-books.jpg"
    image: "/images/book-buddy.jpg",
    technologies: [
      "HTML",
      "CSS",
      "PHP",
      "JavaScript",
      "MySQL",
    ],
    // Optional links - populate when real repositories or live demos become available
    // githubUrl: "",
    // liveUrl: "",
  },
  {
    id: "shoesstore",
    title: "SHOESSTORE",
    category: "E-commerce Website",
    description:
      "An e-commerce website focused on showcasing footwear products through a structured shopping interface. It is built using Laravel and PHP, with MySQL for database management and standard frontend technologies for the user interface.",
    // Storefront hero banner from ZIP (Picture1.jpg). Alternative view: "/images/shoesstore-products.jpg"
    image: "/images/shoesstore.jpg",
    technologies: [
      "Laravel",
      "PHP",
      "MySQL",
      "HTML",
      "CSS",
      "JavaScript",
    ],
    // Optional links - populate when real repositories or live demos become available
    // githubUrl: "",
    // liveUrl: "",
  },
  {
    id: "todo-app",
    title: "TO-DO APP",
    category: "Task Management Application",
    description:
      "A task management application built with React and TypeScript, featuring a structured interface for organizing and managing tasks. It uses modern frontend tools for type-safe development, validation, routing, styling, and interface animations.",
    // Actual dashboard with Kanban & task metrics from ZIP (Screenshot 2026-10-11 120016.png). Alternative view: "/images/todo-app-login.png"
    image: "/images/todo-app.png",
    technologies: [
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Zod",
      "TanStack Router",
      "React Bits",
    ],
    // Optional links - populate when real repositories or live demos become available
    // githubUrl: "",
    // liveUrl: "",
  },
]

