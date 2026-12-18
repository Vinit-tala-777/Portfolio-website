import { PortfolioConfig } from "@/types"

export const portfolioConfig: PortfolioConfig = {
  name: "VINIT TALA",
  role: "MCA Student & Frontend Developer",
  education: "Master of Computer Applications (MCA)",
  hero: {
    heading: "VINIT TALA",
    year: "2026",
    signature: "Vinit Tala",
    tagline: "FRONTEND DEVELOPER | MCA STUDENT",
    description:
      "MCA student and frontend developer focused on creating responsive, interactive, and high-performance web experiences with React, TypeScript, and modern technologies.",
    primaryCtaText: "Explore My Work",
    primaryCtaHref: "#projects",
    secondaryCtaText: "Contact Me",
    secondaryCtaHref: "#contact",
    heroImage: "/images/vinit-hero-portrait-glow.jpg",
    heroImageAlt: "Vinit Tala portrait with glowing violet halo aura",
  },
  about: {
    sectionNumber: "01",
    title: "ABOUT ME",
    subtitle: "MCA STUDENT + FRONTEND DEVELOPER",
    greeting: "HI, I AM VINIT TALA",
    bioParagraphs: [
      "I am currently pursuing my Master of Computer Applications (MCA) with a strong passion for frontend engineering and modern web development.",
      "My focus centers on creating clean, accessible, and responsive user interfaces using React, TypeScript, and Tailwind CSS. I enjoy turning design concepts into interactive, high-performance web applications that provide intuitive user experiences.",
      "As an enthusiastic learner, I continually explore modern frontend architecture, state management patterns, and interactive animations to build practical, real-world web solutions.",
    ],
    highlights: [
      {
        label: "MCA Degree",
        value: "Student",
        sublabel: "Master of Computer Applications",
      },
      {
        label: "Core Specialization",
        value: "Frontend",
        sublabel: "React & Modern Web Ecosystem",
      },
      {
        label: "Modern Stack",
        value: "TS + React",
        sublabel: "TypeScript, Vite, Tailwind CSS",
      },
      {
        label: "Design Philosophy",
        value: "Clean & UI",
        sublabel: "Responsive & User-Centric",
      },
    ],
  },
  contact: {
    sectionNumber: "04",
    title: "LET'S WORK TOGETHER",
    subtitle: "Let's turn your ideas into a strong digital experience.",
    invitation: "Have a question, collaboration idea, or project in mind? Feel free to reach out through the form below.",
  },
  // Social profile URLs: optional.
  // Real URLs can be provided by editing these fields.
  socials: {
    github: undefined,
    linkedin: undefined,
    email: undefined,
  },
}
