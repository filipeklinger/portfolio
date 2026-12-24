import type { Project } from './projects';

type SharedField = 'id' | 'icon' | 'accent' | 'image' | 'technologies' | 'techCategories';

/** Textos em inglês. Tecnologias só precisam aparecer aqui quando têm tradução. */
export type ProjectText = Omit<Project, SharedField> & Partial<Pick<Project, 'technologies' | 'techCategories'>>;

/** Textos em inglês de cada projeto, pelo `id` definido em projects.ts. */
export const projectsEn: Record<string, ProjectText> = {
  arbi: {
    slug: 'arbi',
    title: 'Arbi - Landing Page',
    summary:
      'Landing page built for Arbi bank, with a responsive design optimized to present its banking services. Delivered at TG4.',
    role: 'Developer',
    type: 'TG4',
    overview:
      "Landing page built for Arbi bank to present the institution's services and solutions, following the client's brand guidelines and visual identity.",
    solution:
      'The design is fully responsive and optimized for both mobile and desktop, providing a consistent experience across platforms. The page was built with a focus on performance and conversion.',
    features: [
      'Responsive design for all devices',
      'SEO and performance optimization',
      'Contact form integration',
      'Smooth, interactive animations',
      'Cross-browser compatibility',
    ],
  },
  'tim-live': {
    slug: 'tim-live',
    title: 'Tim Live - Shopping Cart',
    summary:
      'Shopping cart backend for the Tim Live platform, where customers choose and purchase internet services. Delivered at TG4.',
    role: 'Backend Developer',
    type: 'TG4',
    overview:
      'Backend development for the Tim Live shopping cart. The system lets users select and purchase internet services efficiently and securely.',
    solution:
      'The solution was designed to handle a high volume of transactions while keeping e-commerce operations fast and secure. It integrates with several Tim services for product validation and order processing.',
    features: [
      'Real-time shopping cart management',
      'Product and availability validation',
      'Payment system integration',
      'Session control and authentication',
      'REST API for the frontend',
      'Detailed logs for auditing',
    ],
    techCategories: { backend: ['.NET C#', 'REST API'], database: ['MySQL'] },
  },
  'plataforma-cursos': {
    slug: 'course-platform',
    title: 'Corporate Learning Platform',
    summary:
      'Corporate education platform for internal training. Evolved the architecture behind student progress calculation, using DAG-based incremental processing, optimized MongoDB persistence and in-memory caching to improve performance and scalability.',
    role: 'Full Stack Developer',
    type: 'TG4',
    overview:
      'Internal course platform built for a financial institution to provide training to its employees. It covers the full management of courses, users and performance reports.',
    context:
      'Student progress was fully recalculated, only once a day. The process was slow, and what a student did only showed up in their progress after the next recalculation.',
    challenge:
      'Each course has a variable number of modules, and the teacher or manager sets custom weights for assignments, exams, content consumption and progress. The calculation had to respect the rules of each course without reprocessing everything on every change.',
    myRole: [
      'Architecture design of the progress calculation',
      'DAG modeling',
      'Data propagation flow definition',
      'Implementation of the solution',
    ],
    solution:
      'Before writing any code, I spent weeks designing the graph and the entire data propagation flow. I modeled the calculation as a DAG (directed acyclic graph) that mirrors the course hierarchy: content and assessments feed subjects, which feed modules, which feed the learning track. Each node calculates its own progress and grade and propagates the result to the level above.\nThe calculation rules are isolated from data access, so each node can be tested separately. Per-student concurrency control protects consistency, and heavy recalculations, such as those caused by changes to the course structure, run in the background.\nPersistence was optimized in MongoDB and combined with in-memory caching.',
    results:
      'Progress no longer depends on a full daily recalculation: when a student moves forward, only the affected points are recalculated.',
    features: [
      'Full course and module management',
      'User system with different profiles',
      'Employee progress tracking',
      'Detailed performance reports',
      'Responsive, intuitive interface',
    ],
  },
  anfope: {
    slug: 'anfope',
    title: 'Anfope - Management System',
    summary:
      'Complete administrative management platform, developed end to end as a freelancer. It covers members, annual fees, elections, institutional administration and payment provider integration.',
    subtitle: 'Complete administrative management platform, developed end to end as a freelancer',
    role: 'Full Stack Developer (Freelance)',
    type: 'Freelance',
    status: 'In use',
    overview:
      'The Anfope system was built to simplify the management of members, teachers, students and other participants of the organization. Its main goal is to centralize and automate administrative processes in a single solution.',
    context:
      'The association needed a unified system to manage all its members and internal processes. Before Anfope, management was done manually or with fragmented systems, which wasted time and caused errors in administrative processes. The project was developed to replace that with an integrated, robust solution.',
    challenge:
      'The main difficulty was creating a system that was easy for non-technical users while still offering advanced management features. It also had to handle complex election processes and integrate with payment systems for annual fees.',
    myRole: [
      'Requirements gathering',
      'System architecture',
      'Backend (PHP)',
      'Frontend (HTML + JS)',
      'Database',
      'Payment provider integrations',
    ],
    solution:
      'The system was built on an MVC architecture, clearly separating business logic from presentation. The PHP backend handles all data and business rules, while the HTML + JavaScript frontend takes care of user interaction. For payments, a secure approach was chosen: redirecting users to the official payment pages of each provider.\nIn 2026, I developed and launched the event management module, which covers the full cycle: from promotion and registration to paper review, certificates and publication of the proceedings. The release was validated with over 1,100 unit tests and 250 end-to-end tests.',
    features: [
      'Events: public portal, schedule and registration with pricing by profile and batch',
      'Paper submission and review, presentation sessions and proceedings',
      'Certificates for each participation, with public validation',
      'Complete member registration and management',
      'Role-based access control (admin, treasurer, coordinator)',
      'Automatic certificate issuing for events',
      'Annual fee management with due date alerts',
      'Complete election system with candidacies and voting',
      'Administrative reports in PDF',
    ],
    gallery: [{ image: '/img/anfope.webp', caption: 'Anfope system home screen' }],
  },
  cac: {
    slug: 'cac',
    title: 'Center for Art and Culture - UFRRJ',
    summary:
      "System that digitized the management of UFRRJ's Center for Art and Culture: teachers, students, workshops and room allocation. Still in use today, with around 20 workshops and 100 students.",
    role: 'Full Stack Developer',
    type: 'Team project',
    status: 'In use',
    overview:
      'Management system for the Center for Art and Culture (CAC) of the Federal Rural University of Rio de Janeiro, Brazil. It centralizes teacher and student records, workshop organization and room allocation.',
    context:
      'Students and workshops were managed manually. As the number of activities grew, CAC needed a system that gave it more control over workshops, students and teachers and supported managers in their decisions.',
    challenge:
      'Several workshops share the same buildings and rooms, each with its own days and times, and places are limited. The system had to prevent scheduling conflicts and organize the queue of people waiting for a place.',
    solution:
      'A PHP application following the MVC pattern, with MySQL and JSON communication with a Bootstrap frontend.\nWhen a class is created, the system checks the room for scheduling conflicts. When a place opens up, the waiting list moves forward.',
    results: 'The system is still in use and currently serves around 20 workshops and 100 students.',
    features: [
      'Teacher and student records, with access levels',
      'Workshop and class management by term',
      'Room allocation with scheduling conflict checks',
      'Enrollment with limited places and a waiting list',
      'Timetables and attendance lists',
      'Reports and student history',
    ],
  },
  'aparelhos-financiados': {
    slug: 'financed-devices',
    title: 'Financed Device Management',
    summary:
      "Integration between stores and a manufacturer's API to manage devices used as loan collateral. Stabilized and evolved a serverless Node.js and TypeScript flow on AWS, with Lambdas chained through SQS and failure recovery.",
    overview:
      "Service that connects stores to a manufacturer's API to manage financed devices. The device itself is the collateral, just like a financed car: it is activated on the device management platform from the sales invoice, locked if a payment is missed and unlocked once the payment is made, until the debt is paid off.",
    context:
      'The service already existed, but it was failing and only partially completing its processing. The work started by putting the house in order, then moved on to evolving the flow and building new services requested by the client.',
    challenge:
      "Devices had to be activated shortly after the sale: past the deadline, the manufacturer's API would no longer accept the activation. Every lost invoice meant one less device in the client's portfolio, in other words, a loan without collateral. A high volume of invoices had to be processed quickly, without losing any when a step failed.",
    myRole: [
      'Fixing failures and partial deliveries',
      'Evolving the flow to reduce processing time',
      'Building, as a team, new services requested by the client',
    ],
    solution:
      'The improvements were built on the existing architecture: processing is split into steps, each in its own AWS Lambda, which receives messages from the previous step through SQS.\nFailure recovery relies on dead-letter queues and reprocessing queues: whatever fails is isolated and retried, without interrupting the rest of the flow.',
    results:
      'The service was stabilized and the flow became faster, so that devices are activated within the deadline accepted by the API.',
    features: [
      "Store integration with the manufacturer's API",
      'Device activation from sales invoices',
      'Locking on missed payments and unlocking after payment',
      'Device management until the debt is paid off',
      'Asynchronous processing in independent steps',
      'Dead-letter queues and reprocessing queues',
      'Automatic scaling with a serverless architecture',
    ],
    techCategories: { backend: ['Node.js', 'TypeScript', 'REST APIs'], cloud: ['AWS Lambda', 'AWS SQS'] },
  },
  'performance-empresarial': {
    slug: 'business-performance',
    title: 'Business Performance System',
    summary:
      'TG4 product, used by several clients, for tracking KPIs, goals and organizational performance. Interactive dashboard with real-time views, automated alerts and customizable management reports.',
    role: 'Full Stack Developer',
    type: 'TG4 product',
    overview:
      'TG4 product for tracking KPIs, goals and organizational performance, used by several clients. Interactive dashboard with real-time views, automated alerts and customizable management reports.',
    myRole: ['Product maintenance and support', 'Development of specific features'],
    features: [
      'Real-time KPI and goal tracking',
      'Interactive dashboard with dynamic views',
      'Automated email alerts and notifications',
      'Customizable management reports',
      'Data export to Excel and PDF',
    ],
    technologies: ['Angular', '.NET', 'SQS', 'Async Workers'],
    techCategories: { backend: ['.NET', 'Async Workers'], frontend: ['Angular'], cloud: ['AWS SQS'] },
  },
};
