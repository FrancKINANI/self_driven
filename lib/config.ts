import { SiteConfig } from './types';

export const siteConfig: SiteConfig = {
  name: "SelfDriven.ai",
  description: "Anonymous tech creator building AI, robotics, and blockchain projects. Sharing the journey of learning complex systems independently.",
  url: process.env.SITE_URL || "https://selfdriven.ai",
  
  author: {
    name: "SelfDriven",
    email: "hello@selfdriven.ai",
    social: {
      github: "https://github.com/selfdriven",
      twitter: "https://twitter.com/selfdriven_ai",
      linkedin: "https://linkedin.com/in/selfdriven"
    }
  },
  
  seo: {
    defaultTitle: "SelfDriven.ai - Anonymous Tech Creator",
    titleTemplate: "%s | SelfDriven.ai",
    defaultDescription: "Anonymous tech creator building AI, robotics, and blockchain projects. Sharing the journey of learning complex systems independently.",
    keywords: [
      "AI",
      "Machine Learning",
      "Robotics",
      "Blockchain",
      "Web3",
      "DeFi",
      "Neural Networks",
      "Computer Vision",
      "Autonomous Systems",
      "Self-Learning",
      "Independent Developer",
      "Tech Blog",
      "Programming",
      "Software Engineering",
      "Innovation"
    ]
  },
  
  features: {
    search: true,
    analytics: false, // Privacy-focused, no analytics by default
    comments: false,  // Anonymous approach, no comments
    newsletter: false // Keep it simple for now
  }
};

// Navigation configuration
export const navigation = [
  {
    label: "Home",
    href: "/",
    icon: "home"
  },
  {
    label: "Projects",
    href: "/projects",
    icon: "code"
  },
  {
    label: "Blog",
    href: "/blog",
    icon: "edit"
  },
  {
    label: "About",
    href: "/about",
    icon: "user"
  },
  {
    label: "Contact",
    href: "/contact",
    icon: "mail"
  }
];

// Theme configuration
export const themeConfig = {
  colors: {
    primary: "#f97316", // Orange-500
    secondary: "#1f2937", // Gray-800
    accent: "#059669", // Emerald-600
    background: "#111827", // Gray-900
    surface: "#1f2937", // Gray-800
    text: {
      primary: "#f9fafb", // Gray-50
      secondary: "#9ca3af", // Gray-400
      muted: "#6b7280" // Gray-500
    }
  },
  fonts: {
    heading: "var(--font-pacifico)",
    body: "var(--font-courgette)",
    mono: "ui-monospace, SFMono-Regular, 'SF Mono', Consolas, 'Liberation Mono', Menlo, monospace"
  },
  borderRadius: {
    sm: "0.375rem",
    md: "0.5rem",
    lg: "0.75rem",
    xl: "1rem",
    "2xl": "1.5rem"
  },
  shadows: {
    sm: "0 1px 2px 0 rgb(0 0 0 / 0.05)",
    md: "0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)",
    lg: "0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1)",
    xl: "0 20px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.1)"
  }
};

// Content categories
export const contentCategories = {
  blog: [
    "AI/ML",
    "Robotics", 
    "Blockchain",
    "Web3",
    "Learning",
    "Philosophy",
    "Technical",
    "Tutorial",
    "Opinion"
  ],
  projects: [
    "AI/ML",
    "Robotics",
    "Blockchain", 
    "Web3",
    "DeFi",
    "Computer Vision",
    "Automation",
    "Tools",
    "Experiments"
  ]
};

// Social media links
export const socialLinks = {
  github: {
    url: "https://github.com/selfdriven",
    label: "GitHub",
    icon: "github"
  },
  twitter: {
    url: "https://twitter.com/selfdriven_ai", 
    label: "Twitter",
    icon: "twitter"
  },
  linkedin: {
    url: "https://linkedin.com/in/selfdriven",
    label: "LinkedIn", 
    icon: "linkedin"
  },
  email: {
    url: "mailto:hello@selfdriven.ai",
    label: "Email",
    icon: "mail"
  }
};

// Performance and optimization settings
export const performanceConfig = {
  // Image optimization
  images: {
    quality: 85,
    formats: ['webp', 'avif'],
    sizes: {
      thumbnail: 150,
      small: 300,
      medium: 600,
      large: 1200,
      xlarge: 1920
    }
  },
  
  // Caching
  cache: {
    staticAssets: 31536000, // 1 year
    apiResponses: 300, // 5 minutes
    contentPages: 3600 // 1 hour
  },
  
  // Rate limiting
  rateLimit: {
    windowMs: 15 * 60 * 1000, // 15 minutes
    maxRequests: 100,
    apiWindowMs: 60 * 60 * 1000, // 1 hour
    apiMaxRequests: 50
  }
};

// Feature flags
export const featureFlags = {
  enableSearch: true,
  enableDarkMode: false,
  enableAnimations: true,
  enablePWA: false,
  enableAnalytics: false,
  enableComments: false,
  enableNewsletter: false,
  enableContactForm: true,
  enableRSS: true,
  enableSitemap: true
};

// Development settings
export const devConfig = {
  showDebugInfo: process.env.NODE_ENV === 'development',
  enableHotReload: process.env.NODE_ENV === 'development',
  logLevel: process.env.NODE_ENV === 'development' ? 'debug' : 'error'
};

// Export all configurations
export const config = {
  site: siteConfig,
  navigation,
  theme: themeConfig,
  categories: contentCategories,
  social: socialLinks,
  performance: performanceConfig,
  features: featureFlags,
  dev: devConfig
};
