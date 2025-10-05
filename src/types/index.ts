// Theme Configuration Types
export interface ThemeConfig {
  colors?: {
    primary?: string;
    secondary?: string;
    accent?: string;
  };
  branding?: {
    companyName?: string;
    logo?: string;
    tagline?: string;
  };
  contact?: {
    email?: string;
    phone?: string;
    address?: string;
  };
  social?: {
    linkedin?: string;
    github?: string;
    twitter?: string;
    facebook?: string;
  };
}

// Component Props Types
export interface MenuItem {
  label: string;
  href: string;
}

export interface StatItem {
  value: number;
  suffix?: string;
  prefix?: string;
  label: string;
  color?: string;
}

export interface Product {
  name: string;
  description: string;
  price?: string;
  features: string[];
  cta: {
    text: string;
    href: string;
  };
  badge?: string;
  icon?: string;
}

export interface Technology {
  name: string;
  category: string;
  icon?: string;
}

export interface CaseStudy {
  title: string;
  company: string;
  industry: string;
  challenge: string;
  solution: string;
  results: {
    metric: string;
    value: string;
  }[];
  image?: string;
}

export interface Testimonial {
  name: string;
  role: string;
  company: string;
  content: string;
  rating: number;
  avatar?: string;
}

export interface FAQItem {
  question: string;
  answer: string;
  category: string;
}

export interface SocialLink {
  platform: string;
  url: string;
  icon?: string;
}
