export interface Skill {
  name: string;
  category: 'frontend' | 'backend' | 'database' | 'learning' | 'future' | 'tools';
  iconName: string; // references lucide icon name
  progress: number; // 0 to 100
}

export interface Project {
  id: string;
  title: string;
  description: string;
  longDescription?: string;
  image: string; // Image URL or custom SVG path representation
  tags: string[];
  githubUrl: string;
  liveUrl: string;
  featured: boolean;
  category: 'frontend' | 'backend' | 'fullstack' | 'learning';
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  period: string;
  description: string[];
  skills: string[];
}

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  iconName: string;
}

export interface RoadmapNode {
  id: string;
  title: string;
  status: 'completed' | 'learning' | 'future';
  category: 'frontend' | 'backend' | 'database' | 'devops' | 'system';
}

export interface Certificate {
  id: string;
  name: string;
  issuer: string;
  issueDate: string;
  credentialUrl: string;
}

export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  date: string;
  readTime: string;
  category: string;
  tags: string[];
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  company: string;
  text: string;
  avatar: string;
}

export interface GithubRepo {
  name: string;
  description: string;
  language: string;
  stars: number;
  forks: number;
  url: string;
}
