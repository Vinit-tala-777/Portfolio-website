export interface Project {
  id: string;
  title: string;
  category: string;
  description: string;
  image: string;
  technologies: string[];
  githubUrl?: string;
  liveUrl?: string;
  isDemo?: boolean;
}

export interface SkillCategory {
  title: string;
  skills: {
    name: string;
    category: string;
    iconName?: string;
    description?: string;
  }[];
}

export interface SocialLinks {
  github?: string;
  linkedin?: string;
  email?: string;
  twitter?: string;
}

export interface PortfolioConfig {
  name: string;
  role: string;
  education: string;
  hero: {
    eyebrow?: string;
    heading: string;
    description: string;
    primaryCtaText: string;
    primaryCtaHref: string;
    secondaryCtaText: string;
    secondaryCtaHref: string;
    heroImage: string;
    heroImageAlt: string;
    year?: string;
    tagline?: string;
    signature?: string;
  };
  about: {
    sectionNumber: string;
    title: string;
    subtitle: string;
    greeting: string;
    bioParagraphs: string[];
    highlights: {
      label: string;
      value: string;
      sublabel: string;
    }[];
  };
  contact: {
    sectionNumber: string;
    title: string;
    subtitle: string;
    invitation: string;
  };
  socials: SocialLinks;
}
