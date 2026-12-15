export type ActivePage = 
  | 'home'
  | 'services'
  | 'digital-marketing'
  | 'design-branding'
  | 'software-technology'
  | 'security-surveillance'
  | 'photography-video'
  | 'advertising'
  | 'portfolio'
  | 'project-detail'
  | 'advertising-portfolio'
  | 'about'
  | 'process'
  | 'contact'
  | 'faq'
  | 'academy'
  | 'academy-courses'
  | 'academy-course-detail'
  | 'academy-paths'
  | 'academy-about'
  | 'academy-register'
  | 'technical-services'
  | 'not-found';

export interface TestimonialItem {
  id: string;
  name: string;
  role: string;
  company: string;
  avatar: string;
  rating: number;
  content: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  category: 'general' | 'services' | 'technical' | 'pricing';
}

export interface ProcessStep {
  step: string;
  number: string;
  title: string;
  shortDesc: string;
  description: string;
  icon: string;
  deliverables: string[];
}
