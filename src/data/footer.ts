import { Github, Twitter, Linkedin, Mail, Phone, MapPin } from 'lucide-react';

export const socialLinks = [
  { icon: Github, href: '#', label: 'GitHub' },
  { icon: Twitter, href: '#', label: 'Twitter' },
  { icon: Linkedin, href: '#', label: 'LinkedIn' }
] as const;

export const contactInfo = [
  { icon: Mail, text: 'contact@aiagency.com' },
  { icon: Phone, text: '+1 (555) 123-4567' },
  { icon: MapPin, text: 'San Francisco, CA' }
] as const;