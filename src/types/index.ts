import type { Tables } from './supabase';
import type { LucideIcon } from 'lucide-react';

export type Task = Tables['tasks']['Row'];
export type Message = Tables['messages']['Row'];

export interface Product {
  icon: LucideIcon;
  name: string;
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
  price: string;
  timeline: string;
  description: string;
  features: string[];
  additionalInfo?: string;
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
  recentPosts: {
    title: string;
    date: string;
    readTime: string;
  }[];
}