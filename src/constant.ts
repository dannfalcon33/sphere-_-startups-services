import { FeatureItem, PricingPlan, Testimonial } from "./types";

export const WHY_SPHERE_ITEMS: FeatureItem[] = [
  {
    id: "why-1",
    title: "AI-Powered Innovation",
    description: "We leverage cutting-edge AI to build intelligent solutions that drive growth, enhance efficiency, and unlock new possibilities for your business.",
    iconName: "Cpu",
    image: "/images/features/ai-innovation.jpg"
  },
  {
    id: "why-2",
    title: "Bespoke Solutions",
    description: "Every project is a unique journey. We craft tailor-made software that perfectly aligns with your specific business goals and operational needs.",
    iconName: "Settings",
    image: "/images/features/bespoke-solutions.jpg"
  },
  {
    id: "why-3",
    title: "Scalable Architecture",
    description: "Future-proof your success. Our solutions are built on robust, scalable architectures ready to grow and adapt alongside your business.",
    iconName: "Layers",
    image: "/images/features/scalable-architecture.jpg"
  },
  {
    id: "why-4",
    title: "Dedicated Expert Team",
    description: "Our team consists of leading AI specialists, developers, and designers committed to transforming your vision into a tangible, high-impact reality.",
    iconName: "Users",
    image: "/images/features/expert-team.jpg"
  }
];

export const FORGING_FUTURE_BULLETS = [
  {
    title: "Pioneering Innovation",
    description: "Pushing the boundaries of what's possible with AI."
  },
  {
    title: "Collaborative Partnership",
    description: "Working closely with clients to turn vision into reality."
  },
  {
    title: "Uncompromising Quality",
    description: "Delivering robust, scalable, and elegant solutions."
  }
];

export const AI_SOLUTIONS_ITEMS: FeatureItem[] = [
  {
    id: "sol-1",
    title: "Custom AI Avatars",
    description: "We design and develop hyper-realistic or stylized AI avatars for virtual assistance, brand representation, and immersive digital experiences. Your brand's unique personality, embodied.",
    iconName: "Sparkles",
    image: "/images/solutions/custom-avatars.jpg"
  },
  {
    id: "sol-2",
    title: "Next-Gen AI Influencers",
    description: "Launch virtual influencers that captivate audiences and redefine digital marketing. We create complete AI personas with dynamic personalities, capable of engaging with followers 24/7.",
    iconName: "Globe",
    image: "/images/solutions/ai-influencers.jpg"
  },
  {
    id: "sol-3",
    title: "Bespoke AI Systems",
    description: "Beyond avatars, we architect custom AI solutions to solve complex business challenges. From data analysis to process automation, we build the intelligent core for your operations.",
    iconName: "Terminal",
    image: "/images/solutions/ai-systems.jpg"
  }
];

export const PRICING_PLANS: PricingPlan[] = [
  {
    id: "price-basic",
    name: "Basic",
    description: "Ideal for creators and small businesses exploring AI capabilities.",
    priceMonthly: 49,
    priceAnnually: 39,
    features: [
      "1 Basic AI Avatar",
      "Up to 5 AI-generated videos/mo",
      "Standard AI development support",
      "Email & Community support"
    ],
    ctaText: "Choose Plan"
  },
  {
    id: "price-standard",
    name: "Standard",
    description: "The perfect package for brands scaling their digital presence.",
    priceMonthly: 149,
    priceAnnually: 119,
    features: [
      "Everything in Basic, plus:",
      "Up to 3 Custom AI Avatars",
      "Up to 20 AI videos/mo with branding",
      "Dedicated AI Model for 1 Influencer",
      "Priority chat & email support"
    ],
    isMostPopular: true,
    ctaText: "Choose Plan"
  },
  {
    id: "price-premium",
    name: "Premium",
    description: "Comprehensive AI solutions for enterprises and agencies.",
    priceMonthly: 399,
    priceAnnually: 319,
    features: [
      "Everything in Standard, plus:",
      "Unlimited Advanced AI Avatars",
      "Unlimited 4K AI video generation",
      "Bespoke AI Influencer Model creation",
      "Dedicated Account Manager & 24/7 Support"
    ],
    ctaText: "Choose Plan"
  }
];

export const TESTIMONIALS_DATA: Testimonial[] = [
  {
    id: "test-1",
    rating: 5,
    content: "Sphere's AI avatar technology has revolutionized our customer engagement. The level of realism and customization is unlike anything we've seen before. A true game-changer for our brand.",
    author: "Sarah Jenkins",
    role: "Chief Marketing Officer",
    company: "InnovateCorp",
    initials: "SJ",
    gradientFrom: "from-purple-600",
    gradientTo: "to-indigo-500"
  },
  {
    id: "test-2",
    rating: 5,
    content: "The custom AI systems built by Sphere have optimized our operational workflows beyond expectation. We reduced response times by 80% while increasing user satisfaction.",
    author: "Marcus Vance",
    role: "VP of Product Engineering",
    company: "Ascent Digital",
    initials: "MV",
    gradientFrom: "from-indigo-600",
    gradientTo: "to-violet-500"
  },
  {
    id: "test-3",
    rating: 5,
    content: "Our virtual influencer avatar created by Sphere gained 100k followers in its first month. The behavior synthesis and daily content stream are incredibly realistic and engaging.",
    author: "Chloe Bennett",
    role: "Director of Digital Strategy",
    company: "AuraMedia Group",
    initials: "CB",
    gradientFrom: "from-fuchsia-600",
    gradientTo: "to-purple-500"
  },
  {
    id: "test-4",
    rating: 5,
    content: "La arquitectura que Sphere despliega es verdaderamente robusta. Soportó un pico inesperado de conexiones masivas sin pestañear. Son profesionales líderes en tecnología inteligente.",
    author: "Elena Rostova",
    role: "Lead Platform Architect",
    company: "ZenithGroup",
    initials: "ER",
    gradientFrom: "from-cyan-600",
    gradientTo: "to-purple-500"
  }
];
