import type { LucideIcon } from 'lucide-react';

// Custom task type to replace Supabase table type
export interface Task {
  id: string;
  title: string;
  description: string | null;
  status: 'todo' | 'in_progress' | 'done';
  priority: 'low' | 'medium' | 'high';
  assignee_id: string | null;
  due_date: string | null;
  created_by: string;
  created_at: string;
  updated_at: string;
}

// Custom message type to replace Supabase table type
export interface Message {
  id: string;
  content: string;
  sender_id: string;
  created_at: string;
  updated_at: string;
  read_by: string[];
}

export interface Product {
  icon: LucideIcon;
  name: string;
  industry: string[];
  description: string;
  features: string[];
  analytics: {
    icon: LucideIcon;
    value: string;
    label: string;
  }[];
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  company: string;
  content: string;
  avatar: string;
}

export interface Project {
  id: string;
  title: string;
  type: 'portal' | 'healthcare' | 'default';
  description: string;
  technologies: string[];
  testimonial: Testimonial | null;
  results: string[];
  caseStudy: boolean;
}

export interface PricingTier {
  id: string;
  name: string;
  description: string;
  features: Array<{
    id: string;
    icon: 'Code' | 'MVP';
    title: string;
    description: string;
  }>;
  cta: string;
}

export interface User {
  id: string;
  email: string;
  name?: string;
  avatar_url?: string;
  role: 'admin' | 'user';
}

export interface Newsletter {
  title: string;
  logo: string;
  description: string;
  author: {
    name: string;
    role: string;
    avatar: string;
  };
  topics: {
    label: string;
    icon: LucideIcon;
  }[];
  url: string;
  theme: {
    gradient: string;
    accent: string;
    hover: string;
  };
}