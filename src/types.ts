export interface FeatureItem {
  id: string;
  title: string;
  description: string;
  iconName: "Cpu" | "Settings" | "Layers" | "Users" | "UserCheck" | "Globe" | "Terminal" | "Sparkles";
  image?: string;
}

export interface PricingPlan {
  id: string;
  name: string;
  description: string;
  priceMonthly: number;
  priceAnnually: number;
  features: string[];
  isMostPopular?: boolean;
  ctaText: string;
}

export interface Testimonial {
  id: string;
  rating: number;
  content: string;
  author: string;
  role: string;
  company: string;
  initials: string;
  gradientFrom: string;
  gradientTo: string;
}
