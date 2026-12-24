import type { Translations } from './pt';

// Textos do portfólio em inglês. O tipo garante as mesmas chaves do português.
export const en: Translations = {
  meta: {
    siteTitle: "Filipe Klinger - Senior Software Engineer",
    description: "Portfolio of Filipe Klinger, a Senior Software Engineer building web applications end to end with .NET, Angular, React, Node.js and AWS.",
    socialDescription: "End-to-end web applications with .NET, Angular, React, Node.js and AWS. Explore my career and projects.",
    imageAlt: "Filipe Klinger, Senior Software Engineer",
    jobTitle: "Senior Software Engineer",
    architecture: "Software Architecture"
  },

  nav: {
    home: "Home",
    about: "About",
    journey: "My Journey",
    projects: "Projects",
    skills: "Skills",
    contact: "Contact",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    language: "Language"
  },

  hero: {
    name: "Filipe Klinger",
    title: "Senior Software Engineer",
    subtitle: "I enjoy understanding complex problems and turning them into simple systems that are ready to evolve.",
    buttonProjects: "View Projects",
    buttonContact: "Get in Touch",
    downloadCv: "Download CV"
  },

  about: {
    title: "About Me",
    roleTitle: "Senior Software Engineer",
    description1: "Senior Software Engineer working end to end on web applications with .NET, Angular, React, Node.js and AWS.",
    description2: "My work starts with understanding the problem and designing the solution, and goes all the way to production: I evolve legacy applications, build APIs and integrations, and take care of the asynchronous processing that keeps the business running.",
    description3: "I like designing clear, sustainable solutions, with attention to performance and code quality, always balancing technical rigor, simplicity and real business value.",
    projectsDelivered: "Projects Delivered",
    yearsExperience: "Years of Experience"
  },

  journey: {
    titleHighlight: "My",
    title: "Journey",
    subtitle: "A path that evolved naturally from the fundamentals to solution design",
    events: [
      {
        year: "2013",
        title: "IT Technician",
        description: "Where it all began: the fundamentals of computing, and the discovery that solving problems with software would be my profession.",
        icon: "🎓"
      },
      {
        year: "2016",
        title: "Bachelor's in Information Systems",
        description: "The formal foundation in programming, algorithms and software engineering that still shapes the way I think.",
        icon: "💻"
      },
      {
        year: "2017",
        title: "1st Place at the Embrapa Hackathon",
        description: "First place at Embrapa's Academic Hackathon with the Restaura Mata Atlântica app, where I took care of the user experience (UI/UX) — my first close contact with product work.",
        highlight: "Restaura Mata Atlântica",
        icon: "🏆"
      },
      {
        year: "2019",
        title: "Developer at UFRRJ",
        description: "My first professional experience with real systems, maintaining and evolving the university's applications, such as the extra course registration system, impacting over 8,000 students.",
        icon: "🏛"
      },
      {
        year: "2020",
        title: "Developer at TG4",
        description: "My entry into the corporate world, working on large projects for demanding clients in the financial and telecom sectors.",
        icon: "🚀"
      },
      {
        year: "2021+",
        title: "Cloud & Asynchronous Processing",
        description: "Moving to the cloud with AWS and serverless solutions, learning to deal with asynchronous processing and integrations between services.",
        icon: "☁️"
      },
      {
        year: "2024",
        title: "Senior Software Engineer",
        description: "More responsibility over technical decisions: leading choices, modernizing applications and taking on the toughest problems in each project.",
        icon: "🏗"
      },
      {
        year: "Today",
        title: "Architecture & Solution Design",
        description: "Today my focus is designing solutions: modernizing what exists, guiding technical decisions and delivering systems that are simpler, more reliable and easier to evolve.",
        icon: "🧩"
      }
    ]
  },

  achievements: {
    title: "Achievements",
    subtitle: "Recognition and projects that marked the start of my career",
    items: [
      {
        icon: "trophy",
        title: "1st Place at the Embrapa Hackathon",
        period: "2017",
        description: "Winning team of Embrapa's Academic Hackathon with Restaura Mata Atlântica, an app focused on environmental recovery."
      },
      {
        icon: "certificate",
        title: "Software Registration at INPI",
        period: "OpenSoils",
        description: "React Native app with interactive maps of soil data from all over Brazil. The project was registered with INPI, Brazil's patent and trademark office."
      },
      {
        icon: "students",
        title: "Over 8,000 students impacted",
        period: "UFRRJ",
        description: "I led the requirements, architecture and implementation of the university's extra course registration system."
      },
      {
        icon: "research",
        title: "Tutorial Education Program",
        period: "2017 - 2019",
        description: "Research and development of Android and iOS apps for the environmental and agronomic sectors."
      }
    ]
  },

  projects: {
    title: "Projects",
    subtitle: "Innovative solutions that demonstrate technical expertise and strategic vision",
    caseStudy: "Case Study"
  },

  skills: {
    title: "Skills",
    frontendTitle: "Frontend",
    backendTitle: "Backend",
    databaseTitle: "Databases",
    cloudTitle: "Cloud & DevOps",
    competenciesTitle: "Core Competencies",
    competencies: [
      {
        title: "Systems Architecture",
        description: "Design and implementation of scalable, robust solutions"
      },
      {
        title: "Full-Stack Development",
        description: "Complete experience in frontend, backend, REST APIs and integrations"
      },
      {
        title: "Cloud & DevOps",
        description: "Implementation and management of cloud infrastructure and serverless solutions"
      },
      {
        title: "Messaging & Events",
        description: "Asynchronous processing and event-driven architecture with SQS, MassTransit and Hangfire"
      },
      {
        title: "Technical Leadership",
        description: "Team mentoring and definition of development standards"
      }
    ]
  },

  contact: {
    title: "Let's Talk",
    subtitle: "Ready to turn your idea into reality? Get in touch and let's build something amazing together.",
    contactTitle: "Get in Touch",
    emailLabel: "Email",
    linkedinLabel: "LinkedIn",
    githubLabel: "GitHub",
    whatsappLabel: "WhatsApp",
    cvLabel: "Resume",
    cvDescription: "Download as PDF",
    phone: "+55 21 97293-5253",
    whatsappMessage: "Hi Filipe! I saw your portfolio and would like to talk."
  },

  footer: {
    copyright: "Built with passion and technology."
  },

  caseStudy: {
    overview: "Overview",
    context: "Context",
    challenge: "The Challenge",
    myRole: "My Role",
    solution: "Solution",
    results: "Results",
    featuresTitle: "Key Features",
    technologies: "Technologies",
    gallery: "Gallery",
    backend: "Backend",
    frontend: "Frontend",
    database: "Database",
    cloud: "Cloud",
    infrastructure: "Infrastructure"
  },

  projectPage: {
    backToProjects: "View all projects",
    contact: "Get in Touch"
  },

  notFound: {
    title: "Page not found",
    description: "The address may have changed or no longer exists.",
    backHome: "Back to home",
    viewProjects: "View projects"
  },

  buttons: {
    close: "Close"
  }
};
