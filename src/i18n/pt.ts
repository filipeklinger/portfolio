// Textos do portfólio em português. Os dados dos projetos ficam em data/projects.ts.

export interface JourneyEvent {
  year: string;
  title: string;
  description: string;
  /** Trecho da descrição exibido em negrito. */
  highlight?: string;
  icon: string;
}

export interface Achievement {
  icon: 'trophy' | 'certificate' | 'students' | 'research';
  title: string;
  period: string;
  description: string;
}

export const pt = {
  meta: {
    siteTitle: "Filipe Klinger - Engenheiro de Software Sênior",
    description: "Portfólio de Filipe Klinger, Engenheiro de Software Sênior que atua de ponta a ponta em aplicações web com .NET, Angular, React, Node.js e AWS.",
    socialDescription: "Aplicações web de ponta a ponta com .NET, Angular, React, Node.js e AWS. Conheça minha trajetória e meus projetos.",
    imageAlt: "Filipe Klinger, Engenheiro de Software Sênior",
    jobTitle: "Engenheiro de Software Sênior",
    architecture: "Arquitetura de Software"
  },

  nav: {
    home: "Início",
    about: "Sobre",
    journey: "Minha Jornada",
    projects: "Projetos",
    skills: "Habilidades",
    contact: "Contato",
    openMenu: "Abrir menu",
    closeMenu: "Fechar menu",
    language: "Idioma"
  },

  hero: {
    name: "Filipe Klinger",
    title: "Engenheiro de Software Sênior",
    subtitle: "Gosto de entender problemas complexos e transformá-los em sistemas simples e preparados para evoluir.",
    buttonProjects: "Ver Projetos",
    buttonContact: "Entre em Contato",
    downloadCv: "Baixar CV"
  },

  about: {
    title: "Sobre Mim",
    roleTitle: "Engenheiro de Software Sênior",
    description1: "Engenheiro de Software Sênior que atua de ponta a ponta no desenvolvimento de aplicações web, trabalhando com .NET, Angular, React, Node.js e AWS.",
    description2: "Meu trabalho começa por entender o problema e desenhar a solução, e vai até colocá-la em produção: evoluo aplicações legadas, construo APIs e integrações e cuido do processamento assíncrono que sustenta o negócio.",
    description3: "Gosto de projetar soluções claras e sustentáveis, cuidando da performance e da qualidade do código, sempre equilibrando rigor técnico, simplicidade e valor real para o negócio.",
    projectsDelivered: "Projetos Entregues",
    yearsExperience: "Anos de Experiência"
  },

  journey: {
    titleHighlight: "Minha",
    title: "Jornada",
    subtitle: "Uma trajetória que evoluiu naturalmente dos fundamentos ao design de soluções",
    events: [
      {
        year: "2013",
        title: "Técnico em Informática",
        description: "Onde tudo começou: os fundamentos da computação e a descoberta de que resolver problemas com software seria a minha profissão.",
        icon: "🎓"
      },
      {
        year: "2016",
        title: "Bacharelado em Sistemas de Informação",
        description: "A base formal em programação, algoritmos e engenharia de software que estrutura a minha forma de pensar até hoje.",
        icon: "💻"
      },
      {
        year: "2017",
        title: "1º Lugar no Hackathon Embrapa",
        description: "Primeiro lugar no Hackathon Acadêmico da Embrapa com o app Restaura Mata Atlântica, cuidando da experiência do usuário (UI/UX) — meu primeiro contato próximo com produto.",
        highlight: "Restaura Mata Atlântica",
        icon: "🏆"
      },
      {
        year: "2019",
        title: "Desenvolvedor na UFRRJ",
        description: "Primeira experiência profissional colocando a mão em sistemas reais, mantendo e evoluindo as aplicações da universidade, como o sistema de inscrição em cursos extras, com impacto em mais de 8.000 alunos.",
        icon: "🏛"
      },
      {
        year: "2020",
        title: "Desenvolvedor na TG4",
        description: "Entrada no mundo corporativo, atuando em projetos de grande porte para clientes exigentes dos setores financeiro e de telecom.",
        icon: "🚀"
      },
      {
        year: "2021+",
        title: "Cloud & Processamento Assíncrono",
        description: "Migração para a nuvem com AWS e soluções serverless, aprendendo a lidar com processamento assíncrono e integrações entre serviços.",
        icon: "☁️"
      },
      {
        year: "2024",
        title: "Senior Software Engineer",
        description: "Mais responsabilidade sobre as decisões técnicas: liderar escolhas, modernizar aplicações e assumir os problemas de maior peso dos projetos.",
        icon: "🏗"
      },
      {
        year: "Hoje",
        title: "Arquitetura & Design de Soluções",
        description: "Hoje meu foco é desenhar soluções: modernizar o que existe, orientar decisões técnicas e entregar sistemas mais simples, confiáveis e fáceis de evoluir.",
        icon: "🧩"
      }
    ] as JourneyEvent[]
  },

  achievements: {
    title: "Conquistas",
    subtitle: "Reconhecimentos e projetos que marcaram o começo da minha trajetória",
    items: [
      {
        icon: "trophy",
        title: "1º Lugar no Hackathon Embrapa",
        period: "2017",
        description: "Equipe vencedora do Hackathon Acadêmico da Embrapa com o app Restaura Mata Atlântica, voltado à recuperação ambiental."
      },
      {
        icon: "certificate",
        title: "Registro de Software no INPI",
        period: "OpenSoils",
        description: "App em React Native com mapas interativos de dados de solos mapeados em todo o Brasil. O projeto resultou em registro no INPI."
      },
      {
        icon: "students",
        title: "Mais de 8.000 alunos impactados",
        period: "UFRRJ",
        description: "Liderei os requisitos, a arquitetura e a implementação do sistema de inscrição em cursos extras da universidade."
      },
      {
        icon: "research",
        title: "Programa de Educação Tutorial",
        period: "2017 - 2019",
        description: "Pesquisa e desenvolvimento de aplicativos Android e iOS para os setores ambiental e agronômico."
      }
    ] as Achievement[]
  },

  projects: {
    title: "Projetos",
    subtitle: "Soluções inovadoras que demonstram expertise técnica e visão estratégica",
    caseStudy: "Estudo de Caso"
  },

  skills: {
    title: "Habilidades",
    frontendTitle: "Frontend",
    backendTitle: "Backend",
    databaseTitle: "Bancos de Dados",
    cloudTitle: "Cloud & DevOps",
    competenciesTitle: "Principais Competências",
    competencies: [
      {
        title: "Arquitetura de Sistemas",
        description: "Design e implementação de soluções escaláveis e robustas"
      },
      {
        title: "Desenvolvimento Full-Stack",
        description: "Experiência completa em frontend, backend, APIs REST e integrações"
      },
      {
        title: "Cloud & DevOps",
        description: "Implementação e gestão de infraestrutura em nuvem e soluções serverless"
      },
      {
        title: "Mensageria & Eventos",
        description: "Processamento assíncrono e arquitetura orientada a eventos com SQS, MassTransit e Hangfire"
      },
      {
        title: "Liderança Técnica",
        description: "Mentoria de equipes e definição de padrões de desenvolvimento"
      }
    ]
  },

  contact: {
    title: "Vamos Conversar",
    subtitle: "Pronto para transformar sua ideia em realidade? Entre em contato e vamos construir algo incrível juntos.",
    contactTitle: "Entre em Contato",
    emailLabel: "Email",
    linkedinLabel: "LinkedIn",
    githubLabel: "GitHub",
    whatsappLabel: "WhatsApp",
    cvLabel: "Currículo",
    cvDescription: "Baixar em PDF",
    phone: "(21) 97293-5253",
    whatsappMessage: "Olá Filipe! Vi seu portfólio e gostaria de conversar."
  },

  footer: {
    copyright: "Desenvolvido com paixão e tecnologia."
  },

  // Estudos de caso (CaseStudyModal)
  caseStudy: {
    overview: "Visão Geral",
    context: "Contexto",
    challenge: "O Desafio",
    myRole: "Minha Atuação",
    solution: "Solução",
    results: "Resultados",
    featuresTitle: "Principais Funcionalidades",
    technologies: "Tecnologias",
    gallery: "Galeria",
    backend: "Backend",
    frontend: "Frontend",
    database: "Banco de Dados",
    cloud: "Cloud",
    infrastructure: "Infraestrutura"
  },

  projectPage: {
    backToProjects: "Ver todos os projetos",
    contact: "Entre em Contato"
  },

  notFound: {
    title: "Página não encontrada",
    description: "O endereço pode ter mudado ou não existir mais.",
    backHome: "Voltar ao início",
    viewProjects: "Ver projetos"
  },

  buttons: {
    close: "Fechar"
  }
};

export type Translations = typeof pt;
