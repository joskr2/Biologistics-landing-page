export interface Service {
  id: string;
  icon: string;
  title: string;
  description: string;
  features: string[];
}

export interface ProcessStep {
  id: string;
  step: number;
  title: string;
  description: string;
  icon: string;
  image: string;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  bio: string;
  image: string;
}

export interface Testimonial {
  id: string;
  author: string;
  role: string;
  company: string;
  content: string;
  rating: number;
  image?: string;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

export interface Partner {
  id: string;
  name: string;
  logo: string;
}

export interface ContactFormData {
  name: string;
  email: string;
  phone: string;
  company: string;
  message: string;
}

export interface SocialProof {
  label: string;
  value: string;
}

export interface HeroSlide {
  id: string;
  title: string;
  highlight: string;
  description: string;
  image: string;
  imageAlt: string;
  layout: "left" | "center" | "right";
  ctaPrimary: { text: string; href: string };
  ctaSecondary?: { text: string; href: string };
}

export interface FeaturedBrand {
  id: string;
  icon: string;
  title: string;
  description: string;
  features: string[];
}
