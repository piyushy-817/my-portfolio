export const personal = {
  name: "Piyush Yadav",
  title: "Frontend Developer",
  tagline:
    "I build scalable, high-performance web applications using React, TypeScript, and modern frontend technologies — from polished user interfaces to AI-powered products optimized for speed and real-world use.",
  email: "piyushyadav970@gmail.com",
  github: "https://github.com/piyushy-817",
  linkedin: "https://www.linkedin.com/in/mr-piyush-yadav14/",
  resume:
    "https://drive.google.com/file/d/1XBBqtGm5osdhEnhsiu-C-6E9U2RdrCFk/view?usp=sharing",
};

export const about = {
  paragraphs: [
    "Frontend developer with experience building responsive web applications using React, JavaScript, Tailwind CSS, Firebase, and modern frontend technologies.",
    "Passionate about creating polished user experiences, scalable UI systems, and AI-integrated applications that solve real problems with clarity and craft.",
  ],
};

export const skillCategories = [
  {
    id: "frontend",
    label: "Frontend",
    skills: ["Next.js", "React.js", "JavaScript (ES6+)", "TypeScript", "React Router"],
  },
  {
    id: "state",
    label: "State Management",
    skills: ["Redux Toolkit", "Context API", "Zustand"],
  },
  {
    id: "styling",
    label: "Styling",
    skills: ["Tailwind CSS", "Bootstrap", "CSS3"],
  },
  {
    id: "performance",
    label: "Performance",
    skills: ["Core Web Vitals", "Code Splitting", "Lazy Loading", "React.memo", "useCallback"],
  },
  {
    id: "testing",
    label: "Testing",
    skills: ["Jest", "React Testing Library"],
  },
  {
    id: "tools",
    label: "Tools & Platforms",
    skills: [
      "Vite",
      "Webpack",
      "Babel",
      "NPM",
      "Git",
      "GitHub",
      "GitLab",
      "Firebase",
      "RESTful APIs",
      "Groq API",
    ],
  },
];

export const projects = [
  {
    id: "ai-component-generator",
    title: "ComponentCraft AI",
    description:
      "An AI-powered frontend tool that generates React + Tailwind UI components from text prompts with live preview rendering.",
    features: [
      "AI-generated UI",
      "Live preview",
      "Dynamic rendering",
      "Responsive design",
      "Modern editor interface",
    ],
    tech: ["React", "Tailwind CSS", "OpenAI API", "Vite"],
    github: null,
    demo: "https://componentcraft-ai-fuug.vercel.app/",
    gradient: "from-emerald-500/20 via-teal-500/10 to-cyan-500/5",
    accent: "emerald",
  },
  {
    id: "whatsapp-clone",
    title: "GlobalWeChat — WhatsApp Clone",
    description:
      "A real-time chat application inspired by WhatsApp with authentication, responsive UI, and a modern messaging experience.",
    features: [
      "Real-time chat",
      "Authentication",
      "Firebase integration",
      "Mobile responsive",
      "Modern chat UI",
    ],
    tech: ["React", "TypeScript", "Tailwind CSS"],
    github: "https://github.com/piyushy-817/Global-We-Chat",
    demo: "https://global-we-chat-new.vercel.app/",
    gradient: "from-teal-500/20 via-emerald-500/10 to-green-500/5",
    accent: "teal",
  },
  {
    id: "oneindia",
    title: "Oneindia Frontend Experience",
    description:
      "Contributed to frontend development for a large-scale news platform using JavaScript, jQuery, and Laravel CMS workflows at production scale.",
    features: [
      "High-traffic platform",
      "CMS integration",
      "Performance optimization",
      "Cross-browser support",
      "Content workflows",
    ],
    tech: ["JavaScript", "jQuery", "Laravel", "HTML/CSS"],
    github: null,
    demo: "https://www.oneindia.com",
    gradient: "from-cyan-500/15 via-teal-500/10 to-emerald-500/5",
    accent: "cyan",
  },
];

export const experience = [
  {
    id: "greynium",
    role: "Front-End Web Developer",
    company: "Greynium Information Technologies Pvt. Ltd",
    period: "Mar 2025 — Present",
    description:
      "Part of VerSe Innovation Group — building and maintaining high-traffic multi-lingual portals serving 100M+ monthly users.",
    highlights: [
      "Developed and maintained high-traffic Single Page Applications (SPA) using React.js across 9+ regional domains",
      "Improved Core Web Vitals (LCP, CLS, INP), reducing average page load time by ~30% and boosting SEO rankings",
      "Reduced JavaScript bundle size by 18% through code splitting and lazy loading, improving Time to Interactive (TTI)",
      "Elevated Lighthouse Performance score from 70+ to 90+ across multiple regional portals",
      "Integrated REST APIs, authentication flows, analytics tracking, and ad-tech scripts into production applications",
    ],
  },
  {
    id: "witty-marketers",
    role: "Front-End Web Developer",
    company: "Witty Marketers",
    period: "Dec 2022 — Mar 2025",
    description:
      "Delivered scalable React applications for clients across e-commerce, SaaS, and service industries.",
    highlights: [
      "Built and delivered 10+ scalable React.js applications using Redux Toolkit for state management",
      "Reduced unnecessary re-renders by ~25% using React.memo and useCallback, improving rendering performance",
      "Integrated payment gateways (Razorpay/Stripe) and Google Maps APIs into 4+ production applications",
      "Developed 15+ responsive, mobile-first user interfaces using Tailwind CSS with cross-browser compatibility",
      "Collaborated with design and backend teams to deliver projects 20% faster via standardized component libraries",
      "Improved client website Lighthouse scores from 65+ to 85+ through lazy loading and image compression",
    ],
  },
];

export const navLinks = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
];
