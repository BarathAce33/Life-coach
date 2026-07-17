export interface Benefit {
  title: string;
  description: string;
  icon: string;
}

export interface JourneyStep {
  number: string;
  title: string;
  description: string;
}

export interface Pathway {
  title: string;
  description: string;
  features: string[];
  size: "large" | "small" | "full";
  icon: string;
  image?: string;
}

export interface Testimonial {
  name: string;
  role: string;
  category: "professionals" | "entrepreneurs" | "students";
  initials: string;
  metric: string;
  quote: string;
}

export interface FAQ {
  question: string;
  answer: string;
}

export interface SessionType {
  id: string;
  title: string;
  description: string;
  duration: string;
  icon: string;
}

export interface Credential {
  title: string;
  institution: string;
  icon: string;
}

export const coachName = "Thesapriyan";
export const coachFullName = "Thesapriyan";
export const brandName = "Thesapriyan";

export const benefits: Benefit[] = [
  {
    title: "Mental Clarity & Precision",
    description: "Replace cognitive noise with structured decision-making frameworks. Clients report 40% faster decision velocity within the first 6 weeks of engagement.",
    icon: "layers",
  },
  {
    title: "Unshakeable Confidence",
    description: "Surgical protocols to dissolve imposter syndrome and install durable self-trust that persists under extreme professional pressure.",
    icon: "sparkles",
  },
  {
    title: "Peak Performance Systems",
    description: "Custom engines for energy management, focus allocation, and high-output execution without the boom-and-bust burnout cycle.",
    icon: "zap",
  },
  {
    title: "Strategic Life Architecture",
    description: "Design your life with the same rigor you bring to your career. Values alignment, relationship depth, and long-term legacy mapping.",
    icon: "compass",
  },
];

export const journeySteps: JourneyStep[] = [
  {
    number: "01",
    title: "Discover",
    description: "A deep diagnostic of your current operating system — values, blockers, cognitive patterns, and environmental factors holding you back.",
  },
  {
    number: "02",
    title: "Align",
    description: "We recalibrate your internal framework. Boundary installation, priority architecture, and identity-level belief restructuring.",
  },
  {
    number: "03",
    title: "Build",
    description: "Install durable systems: daily protocols, decision engines, energy management routines that compound over time.",
  },
  {
    number: "04",
    title: "Thrive",
    description: "Operate from a place of calibrated confidence. You no longer manage stress — you leverage it as fuel for growth.",
  },
];

export const pathways: Record<string, Pathway[]> = {
  professionals: [
    {
      title: "Executive Clarity Alignment",
      description: "Navigate complex transitions, resolve corporate burnout, and establish absolute alignment between professional output and personal core values.",
      features: ["360° Alignment Auditing", "Weekly 1:1 Focus Sessions", "Strategic Growth Mapping"],
      size: "large",
      icon: "users",
    },
    {
      title: "Sustainable Output Blueprint",
      description: "Scale your capability without compromising well-being or relationships. Real-world systems for high-pressure leadership.",
      features: ["Boundary Frameworks", "Cognitive Capacity Systems"],
      size: "small",
      icon: "layout",
    },
    {
      title: "Leadership Presence Mastery",
      description: "Immersive development for high-impact communication, strategic clarity under extreme pressure, and executive presence.",
      features: ["Influence & Negotiation Coaching", "Presence Video Analysis", "Confidential Crisis Advisory"],
      size: "full",
      icon: "target",
    },
  ],
  entrepreneurs: [
    {
      title: "Founder Vision & Velocity",
      description: "Stay grounded while managing scale. Define strategic clarity, optimize cognitive capacity, and build deep entrepreneurial resilience.",
      features: ["Vision Alignment Auditing", "Founder Mindset Advisory", "Crisis Leadership"],
      size: "large",
      icon: "briefcase",
    },
    {
      title: "High-Beta Mentorship",
      description: "Rapid-scaling mental framework designed for founders securing Series A/B funding rounds.",
      features: ["Stress Recalibration", "Investor Relationship Dynamics"],
      size: "small",
      icon: "zap",
    },
    {
      title: "Legacy & Life Integration",
      description: "Commercial scale without personal debt. Build multi-dimensional prosperity encompassing wealth, vitality, and relationship depth.",
      features: ["Integrity Audits", "Elite Routine Formulation", "Confidential Circle Sessions"],
      size: "full",
      icon: "gem",
    },
  ],
  students: [
    {
      title: "Cognitive Focus & Strategy",
      description: "Defeat high performance anxiety. Establish flawless study frameworks, visual organization, and deep academic confidence.",
      features: ["Cognitive Flow Architecture", "Executive Function Strategy", "Confidence Coaching"],
      size: "large",
      icon: "graduation-cap",
    },
    {
      title: "Early Career Launchpad",
      description: "Accelerate your transition from academics to elite professions. Optimize networking and personal brand building.",
      features: ["Career Brand Design", "Mentorship Connections"],
      size: "small",
      icon: "rocket",
    },
    {
      title: "Identity & Direction Blueprint",
      description: "Navigate independence with clarity. Discover authentic goals, map core values, and build stable inner self-esteem.",
      features: ["Values Mapping Session", "Emotional Resiliency Exercises", "Bi-Weekly Clarity Alignment"],
      size: "full",
      icon: "compass",
    },
  ],
};

export const testimonials: Testimonial[] = [
  {
    name: "Sarah Jenkins",
    role: "Managing Director, Sequoia Capital Group",
    category: "professionals",
    initials: "SJ",
    metric: "3x revenue increase",
    quote: "The frameworks provided are surgical. She analyzes your routines, communication models, and blockers like a high-level systems architect. The ROI on this mentorship has been limitless.",
  },
  {
    name: "David Liang",
    role: "PhD Candidate & Founder, BioSynth",
    category: "students",
    initials: "DL",
    metric: "100% anxiety reduction",
    quote: "I felt constantly fragmented before. The structured confidence protocols and prioritization engines helped me enter my PhD with zero anxiety. The transformation in cognitive clarity is indescribable.",
  },
  {
    name: "Marcus Vance",
    role: "Founder, Hyperion Systems",
    category: "entrepreneurs",
    initials: "MV",
    metric: "2x team performance",
    quote: "I came in during a complete leadership crisis. Within 90 days, my executive team reported 2x performance, and I finally felt in control of my own mind again.",
  },
  {
    name: "Amara Osei",
    role: "VP Strategy, McKinsey & Co.",
    category: "professionals",
    initials: "AO",
    metric: "Promoted within 6 months",
    quote: "The boundary frameworks transformed how I lead. I stopped conflating availability with competence. My promotion was a side effect of the internal shift.",
  },
  {
    name: "James Carter",
    role: "CEO, Lumos Ventures",
    category: "entrepreneurs",
    initials: "JC",
    metric: "Fundraised $12M Series A",
    quote: "Before this, I was running on fumes. The cognitive infrastructure to lead a hyper-growth company without losing myself was the best investment I have ever made.",
  },
  {
    name: "Priya Sharma",
    role: "Rhodes Scholar, Oxford University",
    category: "students",
    initials: "PS",
    metric: "First-class honours + fellowship",
    quote: "As a first-generation academic, I struggled with imposter syndrome and burnout. The clarity protocols were the difference between surviving and excelling.",
  },
  {
    name: "Robert Chen",
    role: "COO, Stripe APAC",
    category: "professionals",
    initials: "RC",
    metric: "Reduced attrition by 40%",
    quote: "She does not just coach individuals — she transforms how leaders show up for their teams. Our entire executive dynamic shifted after my engagement.",
  },
  {
    name: "Tariq Al-Mansour",
    role: "MSc Candidate, MIT Media Lab",
    category: "students",
    initials: "TA",
    metric: "3 major research grants",
    quote: "My ability to focus, prioritize, and execute at an elite level is a direct result of the systems built together. Life-changing is an understatement.",
  },
];

export const faqs: FAQ[] = [
  {
    question: "How is this different from regular coaching or therapy?",
    answer: "This is a developmental mentorship — not therapy (which addresses pathology) nor generic coaching (which often lacks rigorous frameworks). We use structured cognitive protocols, behavioral design, and strategic alignment tools typically reserved for Fortune 500 executive leadership programs. It is entirely action-oriented and future-focused.",
  },
  {
    question: "How long until I see measurable results?",
    answer: "Most clients report measurable shifts within 2-3 sessions — clarity, reduced cognitive load, and immediate relief. Structural transformation — habits, confidence, life architecture — compounds over 8-12 weeks. Our minimum engagement is a 3-month commitment to ensure durable, lasting change.",
  },
  {
    question: "What does a typical coaching session look like?",
    answer: "Sessions are 60 minutes, conducted via secure video call. Each session follows a structured protocol: review of prior commitments, deep-dive into current challenges, installation of new frameworks, and assignment of strategic actions. You receive a written summary with actionable exercises after every session.",
  },
  {
    question: "Is this conducted online or in person?",
    answer: "All sessions are conducted via secure video conferencing, allowing flexibility regardless of your location worldwide. For executive clients, intensive in-person strategy sessions can be arranged on a case-by-case basis.",
  },
  {
    question: "What is the investment for coaching?",
    answer: "Investment depends on the track and engagement length. We offer monthly and quarterly packages tailored to your specific needs. Pricing is discussed transparently during your free discovery session — no hidden fees, no pressure, ever.",
  },
];

export const sessionTypes: SessionType[] = [
  {
    id: "executive",
    title: "Executive Alignment",
    description: "For professionals navigating career transitions, leadership scaling, and burnout recovery. Structured 1-on-1 sessions.",
    duration: "60 min",
    icon: "users",
  },
  {
    id: "founder",
    title: "Founder Strategy",
    description: "For entrepreneurs building ventures while maintaining mental capacity, strategic clarity, and personal well-being.",
    duration: "60 min",
    icon: "briefcase",
  },
  {
    id: "clarity",
    title: "Clarity Intensive",
    description: "For students and professionals in transition seeking direction, confidence, and structured life architecture.",
    duration: "60 min",
    icon: "compass",
  },
  {
    id: "retainer",
    title: "Ongoing Retainer",
    description: "For existing clients continuing their developmental arc. Monthly recurring sessions with priority scheduling and between-session support.",
    duration: "60 min",
    icon: "refresh-cw",
  },
];

export const credentials: Credential[] = [
  {
    title: "Certified Executive Coach",
    institution: "International Coaching Federation (PCC)",
    icon: "award",
  },
  {
    title: "Behavioral Design Specialist",
    institution: "Advanced Behavioral Science",
    icon: "star",
  },
  {
    title: "Cognitive Performance Coach",
    institution: "Institute for Applied Neuroscience",
    icon: "brain",
  },
  {
    title: "1,200+ Hours of Practice",
    institution: "200+ Executives Across 4 Continents",
    icon: "clock",
  },
];

export const siteConfig = {
  name: "Thesapriyan",
  tagline: "Private Executive Mentorship",
  description:
    "Premium clarity, confidence and performance coaching designed for professionals, founders and high-achieving individuals.",
  email: "thesapriyan456@gmail.com",
  phone: "+91 86085 92217",
  phoneDisplay: "+91 86085 92217",
  location: "India (Remote Worldwide)",
  responseTime: "Response within 24 hours",
  social: {
    linkedin: "https://linkedin.com/in/sapriyan",
    instagram: "https://instagram.com/sapriyan",
    youtube: "#",
  },
  nav: [
    { label: "Home", href: "/" },
    { label: "About", href: "/about" },
    { label: "Services", href: "/services" },
    { label: "Testimonials", href: "/testimonials" },
    { label: "Contact", href: "/contact" },
  ],
};

export const discoveryBenefits = [
  "Clarity on your current situation and blind spots",
  "A personalized framework recommendation",
  "Understanding of how coaching works",
  "Zero pressure — no commitment required",
  "Confidential 15-minute conversation",
];
