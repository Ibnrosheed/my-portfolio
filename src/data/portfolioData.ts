import { Skill, Project, ExperienceItem, ServiceItem, RoadmapNode, Certificate, BlogPost, Testimonial, GithubRepo } from '../types';

export const personalInfo = {
  name: 'Opeyemi, Yusuf Olanrewaju',
  title: 'Full Stack Web Developer',
  tagline: 'I build modern, responsive, secure, and scalable web applications using JavaScript, React, Node.js, Express, and MongoDB while continuously expanding into PHP, Python, cloud computing, and DevOps.',
  resumeUrl: '#', // Placeholder or custom route
  socials: {
    github: 'https://github.com',
    linkedin: 'https://linkedin.com',
    email: 'mailto:ibnrosheed9@gmail.com',
    whatsapp: 'https://wa.me/2348140146582',
    whatsappLabel: '+234 8140146582',
    location: 'Lagos, Nigeria'
  },
  stats: [
    { value: '18+', label: 'Projects Completed' },
    { value: '12+', label: 'Technologies Learned' },
    { value: '1,500+', label: 'Hours Coding' },
    { value: '45+', label: 'GitHub Repositories' }
  ]
};

export const skillsData: Skill[] = [
  // Frontend
  { name: 'HTML5', category: 'frontend', iconName: 'FileHtml', progress: 95 },
  { name: 'CSS3', category: 'frontend', iconName: 'FileCss', progress: 90 },
  { name: 'JavaScript', category: 'frontend', iconName: 'FileCode', progress: 92 },
  { name: 'React', category: 'frontend', iconName: 'Atom', progress: 88 },
  { name: 'Tailwind CSS', category: 'frontend', iconName: 'Layers', progress: 90 },
  
  // Backend
  { name: 'Node.js', category: 'backend', iconName: 'Server', progress: 85 },
  { name: 'Express.js', category: 'backend', iconName: 'Cpu', progress: 85 },
  { name: 'REST APIs', category: 'backend', iconName: 'Globe', progress: 90 },
  { name: 'JWT Authentication', category: 'backend', iconName: 'Shield', progress: 88 },
  { name: 'PHP', category: 'learning', iconName: 'Terminal', progress: 45 },

  
  // Database
  { name: 'MongoDB', category: 'database', iconName: 'Database', progress: 82 },
  { name: 'Mongoose', category: 'database', iconName: 'Layers', progress: 80 },
  
  // Currently Learning
  { name: 'TypeScript', category: 'learning', iconName: 'FileCode2', progress: 50 },
  { name: 'Python', category: 'learning', iconName: 'Terminal', progress: 55 },
  { name: 'Flask', category: 'learning', iconName: 'Cpu', progress: 40 },
  { name: 'Django', category: 'learning', iconName: 'Cpu', progress: 35 },
  
  // Future Learning (DevOps/Cloud/Databases/Architecture)
  { name: 'Docker', category: 'future', iconName: 'Box', progress: 0 },
  { name: 'AWS', category: 'future', iconName: 'Cloud', progress: 0 },
  { name: 'PostgreSQL', category: 'future', iconName: 'Database', progress: 0 },
  { name: 'Redis', category: 'future', iconName: 'Zap', progress: 0 },
  { name: 'GraphQL', category: 'future', iconName: 'Network', progress: 0 },
  { name: 'Microservices', category: 'future', iconName: 'GitFork', progress: 0 },
  { name: 'System Design', category: 'future', iconName: 'Compass', progress: 0 },
  { name: 'DevOps', category: 'future', iconName: 'Activity', progress: 0 },

  // Tools
  { name: 'Git', category: 'tools', iconName: 'GitMerge', progress: 88 },
  { name: 'GitHub', category: 'tools', iconName: 'Github', progress: 90 },
  { name: 'VS Code', category: 'tools', iconName: 'SquareCode', progress: 92 },
  { name: 'Postman', category: 'tools', iconName: 'Activity', progress: 85 },
  { name: 'Vite', category: 'tools', iconName: 'Zap', progress: 88 },
  { name: 'npm', category: 'tools', iconName: 'Package', progress: 85 }
];

export const projectsData: Project[] = [
  {
    id: 'lib-manage',
    title: 'Library Management System',
    description: 'A fully responsive full-stack platform featuring secure role-based controls for cataloging, reserving, and tracking book issues.',
    longDescription: 'This enterprise-grade application addresses resource organization within modern academic or community libraries. Built using the MERN stack, it features granular authorization levels (User, Staff, Admin) to prevent unauthorized book issuance, real-time catalog search using indexes, and database transactions for reservations.',
    image: 'library',
    tags: ['MongoDB', 'Express', 'React', 'Node.js', 'JWT', 'Tailwind CSS'],
    githubUrl: 'https://github.com',
    liveUrl: '#',
    featured: true,
    category: 'fullstack'
  },
  {
    id: 'school-portal',
    title: 'School Management System',
    description: 'A robust, multi-role campus administrative portal developed with PHP and MySQL database integration.',
    longDescription: 'An all-in-one educational administrative platform engineered in pure PHP and MySQL. It enables administrators, lecturers, and students to securely interact with school records. Features include secure session-based authentication, student course registrations, grade processing, and dynamic PDF result sheet generators.',
    image: 'school_portal',
    tags: ['PHP', 'MySQL', 'Bootstrap', 'JavaScript', 'HTML5', 'Secure Sessions'],
    githubUrl: 'https://github.com',
    liveUrl: '#',
    featured: true,
    category: 'fullstack'
  },
  {
    id: 'laravel-shop',
    title: 'Laravel E-Commerce Platform',
    description: 'A fully fledged consumer store equipped with dynamic carts, secure checkout gateways, and an advanced inventory system.',
    longDescription: 'A premium electronic commerce store utilizing Laravel\'s elegant MVC structure. It includes role-based access for sellers and shoppers, customized product listing indices, active cart storage inside session-cookies, dynamic order histories, and a custom administration dashboard for product metrics.',
    image: 'ecommerce',
    tags: ['PHP', 'Laravel', 'Blade', 'MySQL', 'Tailwind CSS', 'Alpine.js'],
    githubUrl: 'https://github.com',
    liveUrl: '#',
    featured: true,
    category: 'fullstack'
  },
  {
    id: 'ayoola-ent',
    title: 'Ayoola Enterprises Website',
    description: 'A premium, modern client portal and service showcase boasting micro-interactions, smooth scroll capabilities, and dynamic inquiries.',
    longDescription: 'A custom frontend masterpiece designed for a leading enterprise. Focused on professional representation, fast load times, and dynamic user lead capture, it features pixel-perfect responsive layouts, rich vector graphics, interactive service selectors, and custom scroll triggers with Framer Motion.',
    image: 'ayoola',
    tags: ['React', 'Framer Motion', 'Tailwind CSS', 'Vite', 'Responsive Design'],
    githubUrl: 'https://github.com',
    liveUrl: '#',
    featured: true,
    category: 'frontend'
  },
  {
    id: 'task-mgr-api',
    title: 'Task Manager API',
    description: 'A highly secure, high-throughput REST API with advanced query parameters, custom authorization middlewares, and schema validation.',
    longDescription: 'This backend service handles user productivity data through fully validated schemas and state management. It provides standard CRUD features for tasks with user-specific isolation, paginated task lists, flexible search filtering, custom statistics endpoints, and robust security headers like Helmet and rate limiters.',
    image: 'task_api',
    tags: ['Node.js', 'Express', 'MongoDB', 'Mongoose', 'REST API', 'JWT'],
    githubUrl: 'https://github.com',
    liveUrl: '#',
    featured: true,
    category: 'backend'
  },
  {
    id: 'portfolio-site',
    title: 'Interactive Portfolio Website',
    description: 'This premium, state-of-the-art developer portfolio displaying a reactive timeline, adaptive glass themes, and a dynamic interactive roadmap.',
    longDescription: 'Opeyemi, Yusuf Olanrewaju\'s custom home on the web. It serves as both a comprehensive CV and a demonstration of high-level CSS, React 19 architecture, performance optimization, and interactive UX design. Includes simulated contribution graphs, live roadmaps, and custom animations.',
    image: 'portfolio',
    tags: ['React', 'Framer Motion', 'Tailwind CSS', 'TypeScript', 'Responsive Design'],
    githubUrl: 'https://github.com',
    liveUrl: '#',
    featured: false,
    category: 'frontend'
  }
];

export const experienceData: ExperienceItem[] = [
  {
    id: 'exp-1',
    role: 'Freelance Full Stack Developer',
    company: 'Independent Contractor',
    period: '2024 - Present',
    description: [
      'Engineered and shipped modern, highly responsive frontend client web experiences utilizing React, Tailwind CSS, and custom state frameworks.',
      'Designed and built secure REST APIs and robust Express.js backends featuring JWT auth guards, MongoDB indexing, and request sanitization.',
      'Managed successful database integrations with structured schemas using Mongoose, keeping load latencies low and query executions fast.',
      'Delivered pixel-perfect layouts matching client brand identities, prioritizing fast load times, SEO best practices, and accessible web access.'
    ],
    skills: ['React', 'Node.js', 'Express.js', 'MongoDB', 'JWT Auth', 'Tailwind CSS', 'REST APIs', 'Git']
  }
];

export const servicesData: ServiceItem[] = [
  {
    id: 'srv-1',
    title: 'Frontend Development',
    description: 'Crafting pixel-perfect, accessible, responsive user interfaces with smooth stateful experiences using React and Tailwind CSS.',
    iconName: 'Atom'
  },
  {
    id: 'srv-2',
    title: 'Backend Development',
    description: 'Building secure, scalable, high-performance web servers, serverless workflows, and microservice architectures with Node.js & Express.',
    iconName: 'Server'
  },
  {
    id: 'srv-3',
    title: 'REST API Development',
    description: 'Designing fully documented, modular, secure APIs following strict architectural standards, featuring rate-limiting and authorization.',
    iconName: 'Globe'
  },
  {
    id: 'srv-4',
    title: 'Database Design',
    description: 'Structuring efficient, indexed, highly queryable data collections and secure relation handling with MongoDB and Mongoose schemas.',
    iconName: 'Database'
  },
  {
    id: 'srv-5',
    title: 'Responsive Web Design',
    description: 'Ensuring seamless experiences across a spectrum of screens, from mobile touch-targets to fluid desktop widescreen containers.',
    iconName: 'Layers'
  },
  {
    id: 'srv-6',
    title: 'API Integration',
    description: 'Connecting third-party services, payment integrations, file loaders, mail systems, or LLMs safely with hidden server proxies.',
    iconName: 'Cpu'
  },
  {
    id: 'srv-7',
    title: 'Website Maintenance',
    description: 'Optimizing performance, cleaning up codebase patterns, repairing security alerts, and managing smooth deployments.',
    iconName: 'Activity'
  }
];

export const roadmapData: RoadmapNode[] = [
  // Completed
  { id: 'rm-1', title: 'HTML & CSS', status: 'completed', category: 'frontend' },
  { id: 'rm-2', title: 'JavaScript (ES6+)', status: 'completed', category: 'frontend' },
  { id: 'rm-3', title: 'React & Vite', status: 'completed', category: 'frontend' },
  { id: 'rm-4', title: 'Tailwind CSS', status: 'completed', category: 'frontend' },
  { id: 'rm-5', title: 'Node.js & Express', status: 'completed', category: 'backend' },
  { id: 'rm-6', title: 'MongoDB & Mongoose', status: 'completed', category: 'database' },
  
  // Currently Learning
  { id: 'rm-7', title: 'TypeScript', status: 'learning', category: 'frontend' },
  { id: 'rm-8', title: 'PHP & Python', status: 'learning', category: 'backend' },
  { id: 'rm-9', title: 'Flask & Django', status: 'learning', category: 'backend' },
  
  // Future
  { id: 'rm-10', title: 'PostgreSQL & SQL', status: 'future', category: 'database' },
  { id: 'rm-11', title: 'Docker Containers', status: 'future', category: 'devops' },
  { id: 'rm-12', title: 'AWS Cloud Services', status: 'future', category: 'devops' },
  { id: 'rm-13', title: 'Redis Cache Layer', status: 'future', category: 'database' },
  { id: 'rm-14', title: 'CI/CD Pipelines', status: 'future', category: 'devops' },
  { id: 'rm-15', title: 'GraphQL & Apollo', status: 'future', category: 'backend' },
  { id: 'rm-16', title: 'Kubernetes Orchestration', status: 'future', category: 'devops' },
  { id: 'rm-17', title: 'System Design & Patterns', status: 'future', category: 'system' },
  { id: 'rm-18', title: 'Microservice Architectures', status: 'future', category: 'system' }
];

export const certificationsData: Certificate[] = [
  {
    id: 'cert-niit',
    name: 'Full Stack Web Development (PHP and Laravel)',
    issuer: 'NIIT',
    issueDate: 'December 2025',
    credentialUrl: '#'
  },
  {
    id: 'cert-udemy',
    name: 'Full Stack Web Development (MERN)',
    issuer: 'Udemy',
    issueDate: 'October 2024',
    credentialUrl: '#'
  },
  {
    id: 'cert-3',
    name: 'Responsive Web Design Certification',
    issuer: 'freeCodeCamp Org',
    issueDate: 'August 2024',
    credentialUrl: 'https://freecodecamp.org'
  }
];

export const blogPostsData: BlogPost[] = [
  {
    id: 'post-1',
    title: 'Building Highly Secure REST APIs with Express.js',
    excerpt: 'Deep dive into industry standards for securing Node/Express applications using JWT, helmet, CORS limits, and request validation middlewares.',
    content: 'Securing a backend requires a defense-in-depth approach. In this guide, we walk through setting up JSON Web Tokens (JWT) for user-specific session authentication. We explore cryptographic salting of passwords, mounting proper security headers via Helmet, implementing CORS whitelist policies, and throttling potential bot attacks with expressive rate limiters. Learn to build APIs that stand resilient against modern scanning threats.',
    date: 'June 18, 2026',
    readTime: '5 min read',
    category: 'Backend',
    tags: ['Node.js', 'Express', 'Security', 'REST API', 'JWT']
  },
  {
    id: 'post-2',
    title: 'Getting Started with MongoDB & Mongoose Schema Modeling',
    excerpt: 'Learn standard strategies for structured NoSQL schema modeling, relational indexing, and cascade deletion guards in your collections.',
    content: 'MongoDB offers incredible speed, but structural chaos without rigorous schemas can derail team progress. In this article, we demonstrate Mongoose validator design, relational schema structures, pre-save hook mechanics, virtual fields, and query performance analysis. See how to model high-speed, durable schemas that maintain strict integrity.',
    date: 'May 24, 2026',
    readTime: '7 min read',
    category: 'Database',
    tags: ['MongoDB', 'Mongoose', 'Database Design', 'NoSQL']
  },
  {
    id: 'post-3',
    title: 'Mastering React State Management: Local vs Context vs Store',
    excerpt: 'An objective architectural comparison of modern React state patterns, rendering optimization paths, and dependency reduction guides.',
    content: 'With React 19 offering refined hooks, choosing where to house your state is crucial. This article breaks down when to stick with simple local state hook controls, when to leverage clean Context structures for system-wide configs, and when heavier stores are genuinely justified. Learn to completely side-step common infinite re-render pitfalls.',
    date: 'April 12, 2026',
    readTime: '6 min read',
    category: 'Frontend',
    tags: ['React', 'State Management', 'Vite', 'Architecture']
  },
  {
    id: 'post-4',
    title: 'Future PHP Journey: Entering Laravel & Modern PHP Ecosystem',
    excerpt: 'An honest reflection on the PHP learning path, transition strategies from Node frameworks, and exploring the power of Laravel.',
    content: 'Many developers overlook modern PHP, but Laravel has turned it into a productive powerhouse. This article explains my roadmap transition plan, mapping key Node concepts to PHP and Laravel: routing comparisons, middleware translations, and ORM setups. Let\'s explore why full-stack developers benefit from adding modern PHP to their toolkit.',
    date: 'March 15, 2026',
    readTime: '4 min read',
    category: 'Learning',
    tags: ['PHP', 'Laravel', 'Learning Path', 'Backend']
  },
  {
    id: 'post-5',
    title: 'Entering Python: Bridging JavaScript Logic into Django & Data Structures',
    excerpt: 'My active experience transitioning from asynchronous JavaScript to clean, synchronous python structures, Django modules, and Flask.',
    content: 'Python\'s simplicity hides its tremendous capacity for backends and algorithms. In this write-up, I describe bridging standard JavaScript logic loops into Python, writing clean handlers with Flask, and establishing database structures with Django ORM. Perfect for developers looking to add robust scripting to their capabilities.',
    date: 'February 10, 2026',
    readTime: '5 min read',
    category: 'Learning',
    tags: ['Python', 'Flask', 'Django', 'Backend']
  }
];

export const testimonialsData: Testimonial[] = [
  {
    id: 't-1',
    name: 'Ayoola Babatunde',
    role: 'Founder',
    company: 'Ayoola Enterprises',
    text: 'Yusuf Opeyemi delivered our business website with astonishing precision. His command of modern React styling and responsive design gave our company a visual portal that has already converted dozens of major client inquiries. He is reliable, highly competent, and extremely responsive.',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face'
  },
  {
    id: 't-2',
    name: 'Sarah Jenkins',
    role: 'Project Delivery Lead',
    company: 'Nexus Creative Studio',
    text: 'Working with Yusuf on our backend API was a complete breeze. He designed clean Mongoose schemas and optimized Express routing that shaved 150ms off our load times. He clearly delineates what he excels at and his active interest in learning TypeScript and cloud patterns is visible.',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop&crop=face'
  },
  {
    id: 't-3',
    name: 'Olatunji Kehinde',
    role: 'Senior Technical Lead',
    company: 'Apex Code Systems',
    text: 'Yusuf\'s Library Management System codebase is impressively clean. His implementation of role-based security filters and JWT validation shows deep familiarity with security concepts. He does not larp his experience; his humble demeanor and technical curiosity make him a fantastic peer.',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop&crop=face'
  }
];

export const githubStatsData = {
  username: 'yusufopeyemi',
  followers: 48,
  following: 52,
  stars: 112,
  repositories: 45,
  contributionsThisYear: 1424,
  topLanguages: [
    { name: 'JavaScript', percentage: 55, color: '#F1E05A' },
    { name: 'React / TSX', percentage: 25, color: '#61DAFB' },
    { name: 'CSS / Tailwind', percentage: 12, color: '#563D7C' },
    { name: 'Other (HTML, PHP, Python)', percentage: 8, color: '#3572A5' }
  ],
  pinnedRepos: [
    {
      name: 'library-management-system',
      description: 'MERN Stack full catalog and book tracking system with role-based JWT auth controls.',
      language: 'JavaScript',
      stars: 38,
      forks: 12,
      url: 'https://github.com'
    },
    {
      name: 'ayoola-enterprise-portal',
      description: 'Premium client showcase portal built with React 19, high performance assets, and custom Framer animations.',
      language: 'React',
      stars: 28,
      forks: 5,
      url: 'https://github.com'
    },
    {
      name: 'task-manager-api-v1',
      description: 'RESTful API for personal task allocation featuring advanced lookup query parameters and session isolations.',
      language: 'NodeJS',
      stars: 19,
      forks: 4,
      url: 'https://github.com'
    },
    {
      name: 'portfolio-v2',
      description: 'Personal web space showcasing active skills, learning milestones, blog articles, and verified credentials.',
      language: 'JavaScript',
      stars: 27,
      forks: 6,
      url: 'https://github.com'
    }
  ]
};
