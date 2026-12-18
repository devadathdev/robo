import type {
  AboutContentData,
  ContactInfoData,
  FAQDTO,
  HeroContentData,
  HomepageHighlightsData,
  ProductDTO,
} from "@/types";

export const DEFAULT_HERO_CONTENT: HeroContentData = {
  badge: "Robotics & AI Companion Platform — India",
  title: "One intelligent companion. Multiple possibilities.",
  subtitle:
    "RoboBuddy is building a family of approachable AI-powered robotic companions designed for everyday homes, children's learning, modern workplaces, and STEM classrooms.",
  primaryCtaLabel: "Explore RoboBuddy",
  secondaryCtaLabel: "Get in Touch",
  visualCaption:
    "Concept visualisation — hardware specifications and industrial design are evolving through active prototyping.",
};

export const DEFAULT_ABOUT_CONTENT: AboutContentData = {
  headline: "Human-centred robotics engineered for real environments.",
  summary:
    "RoboBuddy is an Indian robotics and AI product initiative focused on turning intelligent systems into trustworthy, approachable physical companions. Rather than treating robotics as isolated novelty hardware, we design a unified companion platform tailored to distinct everyday contexts.",
  mission:
    "To make intelligent, voice-first robotic companions practical, transparent, and genuinely helpful across homes, classrooms, and workplaces.",
  vision: "One intelligent companion. Multiple possibilities.",
  philosophy:
    "Every RoboBuddy edition starts with safety, privacy-by-design, and clear communication about what is currently prototyped versus planned. Technology earns trust when expectations match reality.",
  approach:
    "We iterate hardware, edge sensors, and conversational AI modules in parallel—sharing core software intelligence across Personal, Kids, Work, and Edu editions while adapting interaction models for each audience.",
};

export const DEFAULT_CONTACT_INFO: ContactInfoData = {
  email: "hello@robobuddy.in",
  phone: "+91 80 0000 0000",
  location: "Bengaluru, Karnataka, India",
  hours: "Monday – Friday, 9:30 AM – 6:30 PM IST",
  responseNote:
    "Our product and partnerships team responds to enquiries within 2 business days.",
};

export const DEFAULT_HOMEPAGE_HIGHLIGHTS: HomepageHighlightsData = {
  featuresHeadline: "Designed around natural, dependable interaction",
  featuresSubtitle:
    "Core platform capabilities under active engineering across the RoboBuddy ecosystem. Individual capabilities vary by edition and development stage.",
  technologyHeadline: "A modular robotics & AI stack",
  technologySubtitle:
    "Built from the ground up with conversational voice pipelines, edge perception sensors, and cloud-optional architecture.",
  ctaHeadline: "Interested in RoboBuddy for your home, school, or organisation?",
  ctaSubtitle:
    "Share your use case with our team to request a roadmap briefing, prototype demonstration, or institutional partnership discussion.",
};

export const DEFAULT_PRODUCTS: ProductDTO[] = [
  {
    id: "seed-personal",
    name: "RoboBuddy Personal",
    slug: "personal",
    shortDescription:
      "An intelligent companion for everyday life—bringing voice assistance, gentle reminders, and connected home awareness into a friendly desktop form factor.",
    description:
      "RoboBuddy Personal is designed for individuals and households looking for a dedicated, approachable AI companion at home. It focuses on natural voice conversations, routine reminders, smart-device coordination, and personalised daily assistance without replacing human connection. Capabilities listed reflect our active prototype roadmap and will continue to mature before commercial release.",
    category: "Personal & Home",
    status: "PROTOTYPE",
    imageUrl: "/images/robobuddy-personal-scene.webp",
    gallery: [
      { url: "/images/robobuddy-personal-scene.webp", alt: "RoboBuddy Personal concept render", isConceptRender: true },
      {
        url: "/images/robobuddy-personal-1.jpg",
        alt: "RoboBuddy Personal concept render on desk with voice assistant and smart home highlights",
        isConceptRender: true,
      },
      {
        url: "/images/robobuddy-voice.jpg",
        alt: "RoboBuddy Personal concept render featuring holographic voice greeting interface",
        isConceptRender: true,
      },
      {
        url: "/images/robobuddy-personal-2.jpg",
        alt: "RoboBuddy Personal concept render showcasing connected desktop companion setup",
        isConceptRender: true,
      },
    ],
    features: [
      {
        title: "Conversational Voice Interaction",
        description:
          "Hands-free wake-word and contextual spoken dialogue tuned for everyday questions and assistance.",
        isProposed: true,
      },
      {
        title: "Personal AI Assistance",
        description:
          "Helps organise daily notes, briefings, and quick answers tailored to household preferences.",
        isProposed: true,
      },
      {
        title: "Reminders & Notifications",
        description:
          "Gentle spoken and visual cues for medication schedules, meetings, and daily habits.",
        isProposed: true,
      },
      {
        title: "Smart-Device Integration",
        description:
          "Planned compatibility layer for controlling supported lights, switches, and home sensors.",
        isProposed: true,
      },
      {
        title: "Personalised Interactions",
        description:
          "Adapts tone and routine suggestions based on opt-in household profiles.",
        isProposed: true,
      },
    ],
    specifications: [
      {
        label: "Development Stage",
        value: "Functional software & hardware prototype",
        verified: true,
      },
      {
        label: "Primary Interface",
        value: "Far-field microphone array & expressive OLED visor (target)",
        verified: false,
      },
      {
        label: "Connectivity",
        value: "Dual-band Wi-Fi & Bluetooth Low Energy (target)",
        verified: false,
      },
      {
        label: "Pricing & Availability",
        value: "Pre-commercial — enquire for early updates",
        verified: true,
      },
    ],
    intendedUsers: [
      "Individuals exploring ambient AI companions for home desks and living spaces",
      "Busy households seeking hands-free routine reminders",
      "Early technology adopters following Indian consumer robotics",
    ],
    useCases: [
      "Morning schedule briefings and spoken task reminders",
      "Hands-free Q&A while cooking, studying, or working from home",
      "Coordinating connected home routines through voice prompts",
    ],
    isPublished: true,
    displayOrder: 1,
  },
  {
    id: "seed-kids",
    name: "RoboBuddy Kids",
    slug: "kids",
    shortDescription:
      "An interactive learning and entertainment companion built with age-appropriate conversations, guided stories, quizzes, and parent-controlled guardrails.",
    description:
      "RoboBuddy Kids is being shaped for curious young minds and peace of mind for parents. It pairs playful voice-led storytelling and interactive quizzes with strict child-safety guardrails, screen-light interaction, and parent-managed controls. Because child safety and privacy require thorough validation, features are actively tested during development prior to any release.",
    category: "Kids & Family",
    status: "IN_DEVELOPMENT",
    imageUrl: "/images/robobuddy-kids-scene.webp",
    gallery: [
      { url: "/images/robobuddy-kids-scene.webp", alt: "RoboBuddy Kids concept render", isConceptRender: true },
      {
        url: "/images/robobuddy-stem.jpg",
        alt: "RoboBuddy Kids concept render alongside STEM, Robotics, and AI for Kids books",
        isConceptRender: true,
      },
      {
        url: "/images/robobuddy-kids-concept.svg",
        alt: "RoboBuddy Kids concept render with rounded child-friendly shell and mint accents",
        isConceptRender: true,
      },
    ],
    features: [
      {
        title: "Educational Conversations",
        description:
          "Curiosity-driven Q&A explained in simple, age-appropriate language.",
        isProposed: true,
      },
      {
        title: "Interactive Learning & Quizzes",
        description:
          "Voice games covering science facts, vocabulary, mental maths, and general knowledge.",
        isProposed: true,
      },
      {
        title: "Guided Storytelling",
        description:
          "Branching audio stories that encourage listening comprehension and imagination.",
        isProposed: true,
      },
      {
        title: "Child-Friendly Physical Design",
        description:
          "Planned rounded enclosure with soft visual expressions and zero sharp edges.",
        isProposed: true,
      },
      {
        title: "Parent-Controlled Settings",
        description:
          "Designed around parent-approved topics, quiet hours, and transparent activity summaries.",
        isProposed: true,
      },
    ],
    specifications: [
      {
        label: "Development Stage",
        value: "Active R&D and safety-guardrail engineering",
        verified: true,
      },
      {
        label: "Safety Focus",
        value: "Curated content filters & parent-controlled boundaries (planned)",
        verified: false,
      },
      {
        label: "Interaction Mode",
        value: "Voice-first with expressive status cues (target)",
        verified: false,
      },
      {
        label: "Pricing & Availability",
        value: "In development — register interest via enquiry",
        verified: true,
      },
    ],
    intendedUsers: [
      "Parents seeking screen-light educational engagement for children",
      "Families looking for guided stories, quizzes, and curiosity prompts",
    ],
    useCases: [
      "After-school science trivia and vocabulary games",
      "Bedtime audio stories with quiet-hour scheduling",
      "Parent-moderated conversational exploration",
    ],
    isPublished: true,
    displayOrder: 2,
  },
  {
    id: "seed-work",
    name: "RoboBuddy Work",
    slug: "work",
    shortDescription:
      "A smart assistant concept for professional environments—supporting reception desks, internal information retrieval, and light workplace coordination.",
    description:
      "RoboBuddy Work explores how an approachable physical AI assistant can support modern offices, coworking spaces, and reception environments. Proposed workflows focus on visitor welcome, internal FAQ retrieval, meeting reminders, and lightweight team coordination. Organisations can enquire to discuss pilot concepts and workplace customisation requirements.",
    category: "Business & Workplace",
    status: "CONCEPT",
    imageUrl: "/images/robobuddy-work-scene.webp",
    gallery: [
      { url: "/images/robobuddy-work-scene.webp", alt: "RoboBuddy Work concept render", isConceptRender: true },
      {
        url: "/images/robobuddy-work-concept.svg",
        alt: "RoboBuddy Work concept render featuring deep teal and brushed metallic styling",
        isConceptRender: true,
      },
    ],
    features: [
      {
        title: "Workplace Information Retrieval",
        description:
          "Proposed knowledge-base lookup for office policies, room directions, and onboarding FAQs.",
        isProposed: true,
      },
      {
        title: "Reception & Visitor Support",
        description:
          "Concept greeting assistant for guiding guests and notifying hosts upon arrival.",
        isProposed: true,
      },
      {
        title: "Task & Meeting Reminders",
        description:
          "Scheduled announcements and desk-side reminders for team routines.",
        isProposed: true,
      },
      {
        title: "Basic Workflow Assistance",
        description:
          "Planned API connectors for common workplace calendars and ticketing tools.",
        isProposed: true,
      },
      {
        title: "Customisable Brand Voice",
        description:
          "Configurable organisational directory and tone for enterprise pilots.",
        isProposed: true,
      },
    ],
    specifications: [
      {
        label: "Development Stage",
        value: "Concept & enterprise requirements discovery",
        verified: true,
      },
      {
        label: "Deployment Context",
        value: "Front desks, collaborative hubs, and team workspaces (planned)",
        verified: false,
      },
      {
        label: "Integration Path",
        value: "REST/webhook connectors for internal tools (planned)",
        verified: false,
      },
      {
        label: "Pricing & Availability",
        value: "Pilot enquiries open for business teams",
        verified: true,
      },
    ],
    intendedUsers: [
      "Operations and workplace experience teams exploring ambient office assistants",
      "Coworking spaces and technology offices interested in interactive reception pilots",
    ],
    useCases: [
      "Answering visitor and employee facility questions at reception",
      "Surfacing meeting room schedules and daily team announcements",
      "Evaluating custom workplace robotics pilots",
    ],
    isPublished: true,
    displayOrder: 3,
  },
  {
    id: "seed-edu",
    name: "RoboBuddy Edu",
    slug: "edu",
    shortDescription:
      "A robotics and AI learning companion for schools, colleges, and STEM labs—supporting interactive demonstrations, programming education, and institutional customisation.",
    description:
      "RoboBuddy Edu is tailored for schools, colleges, robotics clubs, and engineering laboratories across India. Designed as a hands-on platform for AI and robotics literacy, it aims to let students observe voice pipelines, sensor feedback, and programmable behaviours in a structured classroom environment. Institutions can request live demonstrations and discuss curriculum collaboration.",
    category: "Education & STEM",
    status: "PROTOTYPE",
    imageUrl: "/images/robobuddy-edu-scene.webp",
    gallery: [
      { url: "/images/robobuddy-edu-scene.webp", alt: "RoboBuddy Edu concept render", isConceptRender: true },
      {
        url: "/images/robobuddy-edu-concept.svg",
        alt: "RoboBuddy Edu concept render with modular sensor bay and cyan STEM indicators",
        isConceptRender: true,
      },
      {
        url: "/images/robobuddy-stem.jpg",
        alt: "RoboBuddy Edu STEM and robotics learning environment concept render",
        isConceptRender: true,
      },
    ],
    features: [
      {
        title: "Interactive Educational Demonstrations",
        description:
          "Live classroom demonstrations of conversational AI, speech recognition, and robotic actuation.",
        isProposed: true,
      },
      {
        title: "STEM Learning Support",
        description:
          "Structured lab exercises connecting electronics, perception, and software logic.",
        isProposed: true,
      },
      {
        title: "Programming & Robotics Education",
        description:
          "Planned SDK and sandboxed APIs for student coding projects in Python and TypeScript.",
        isProposed: true,
      },
      {
        title: "Classroom Assistance",
        description:
          "Supports timed quiz sessions, attendance prompts, and interactive group challenges.",
        isProposed: true,
      },
      {
        title: "Institutional Customisation",
        description:
          "Adaptable lab kits and curriculum modules tailored to school or university cohorts.",
        isProposed: true,
      },
    ],
    specifications: [
      {
        label: "Development Stage",
        value: "Prototype platform for institutional demonstrations",
        verified: true,
      },
      {
        label: "Target Environment",
        value: "STEM labs, ATL tinkering labs, college robotics departments",
        verified: true,
      },
      {
        label: "Developer Interface",
        value: "Documented API / Python & JS lab bindings (in progress)",
        verified: false,
      },
      {
        label: "Pricing & Availability",
        value: "Institutional demo & collaboration enquiries open",
        verified: true,
      },
    ],
    intendedUsers: [
      "K-12 STEM labs and innovation centres",
      "Engineering colleges and robotics clubs",
      "Curriculum designers and institutional buyers",
    ],
    useCases: [
      "Demonstrating applied AI and sensor fusion in live lectures",
      "Student robotics workshops and capstone prototyping",
      "Evaluating multi-unit institutional pilots",
    ],
    isPublished: true,
    displayOrder: 4,
  },
];

export const DEFAULT_FAQS: FAQDTO[] = [
  {
    id: "seed-faq-1",
    question: "What is RoboBuddy?",
    answer:
      "RoboBuddy is an Indian robotics and AI product initiative developing intelligent robotic companions for homes, children's learning, workplaces, and educational institutions under the vision 'One intelligent companion. Multiple possibilities.'",
    category: "General",
    displayOrder: 1,
    isPublished: true,
  },
  {
    id: "seed-faq-2",
    question: "What are the different RoboBuddy editions?",
    answer:
      "The RoboBuddy ecosystem comprises four focused editions: RoboBuddy Personal (everyday home companion), RoboBuddy Kids (interactive learning and storytelling with parent controls), RoboBuddy Work (workplace and reception assistant), and RoboBuddy Edu (STEM and robotics education companion).",
    category: "Products",
    displayOrder: 2,
    isPublished: true,
  },
  {
    id: "seed-faq-3",
    question: "Is RoboBuddy available for purchase right now?",
    answer:
      "Not yet for direct online checkout. Different editions are currently in Concept, In Development, or Prototype stages. Rather than listing speculative pricing, we invite interested individuals, businesses, and institutions to submit an enquiry for roadmap updates or demonstration requests.",
    category: "Availability",
    displayOrder: 3,
    isPublished: true,
  },
  {
    id: "seed-faq-4",
    question: "Is RoboBuddy still under development?",
    answer:
      "Yes. RoboBuddy Personal and RoboBuddy Edu are in active prototyping, RoboBuddy Kids is in development with a strong focus on child-safety guardrails, and RoboBuddy Work is in concept and discovery. Each product page clearly displays its current development status.",
    category: "Availability",
    displayOrder: 4,
    isPublished: true,
  },
  {
    id: "seed-faq-5",
    question: "Can educational institutions request demonstrations?",
    answer:
      "Yes. Schools, colleges, STEM labs, and technical institutions can request a demonstration or discuss institutional collaborations through our Contact page by selecting 'Educational institution enquiry' and RoboBuddy Edu.",
    category: "Education",
    displayOrder: 5,
    isPublished: true,
  },
  {
    id: "seed-faq-6",
    question: "Can businesses request customisation or pilot programmes?",
    answer:
      "Yes. Businesses interested in RoboBuddy Work or tailored assistant workflows can submit a 'Business enquiry' or 'Partnership enquiry' detailing their environment, expected workflows, and timeline.",
    category: "Business",
    displayOrder: 6,
    isPublished: true,
  },
  {
    id: "seed-faq-7",
    question: "How can customers and partners contact RoboBuddy?",
    answer:
      "You can reach our team anytime through the online enquiry form on our Contact page, or write directly to hello@robobuddy.in. All enquiries receive a reference number and are tracked by our team.",
    category: "Contact",
    displayOrder: 7,
    isPublished: true,
  },
];

export const TECHNOLOGY_PILLARS = [
  {
    title: "Conversational Artificial Intelligence",
    status: "Active Prototyping",
    summary:
      "Context-aware dialogue pipelines combining intent routing, structured tool execution, and edition-specific safety guardrails.",
    points: [
      "Modular LLM orchestration with strict policy boundaries for Kids and Edu editions",
      "Low-latency conversational turn handling designed for spoken interaction",
      "Transparent separation between verified prototype behaviour and planned capabilities",
    ],
  },
  {
    title: "Voice Interaction & Audio Pipeline",
    status: "Active Prototyping",
    summary:
      "Far-field voice capture and natural speech synthesis engineered for everyday rooms and classrooms.",
    points: [
      "Wake-word detection and noise-resilient speech-to-text targets",
      "Expressive, clear text-to-speech responses suited for multi-user environments",
      "Physical mute and visual listening indicators planned as core privacy hardware",
    ],
  },
  {
    title: "Robotics, Actuation & Industrial Design",
    status: "In Development",
    summary:
      "Compact, approachable enclosures combining expressive visual feedback with safe, quiet motion.",
    points: [
      "Desk-friendly footprint tailored for homes, reception desks, and lab benches",
      "Smooth head/visor micro-gestures to convey attention and status naturally",
      "Thermal and acoustic efficiency prioritised for continuous indoor operation",
    ],
  },
  {
    title: "Edge Sensors & Perception",
    status: "In Development",
    summary:
      "Purpose-built sensing designed to understand ambient context without unnecessary data capture.",
    points: [
      "Proximity and orientation sensing for responsive physical presence",
      "Optional vision/camera modules gated behind explicit hardware privacy controls",
      "Local pre-processing to minimise raw sensor data leaving the device",
    ],
  },
  {
    title: "Connectivity & Ecosystem Integration",
    status: "Architecture Defined",
    summary:
      "Reliable wireless connectivity with future-ready bridges to smart-home and workplace systems.",
    points: [
      "Wi-Fi and Bluetooth Low Energy foundation for local setup and companion control",
      "Planned webhook and REST connectors for RoboBuddy Work pilots",
      "Over-the-air firmware update architecture planned for post-prototype releases",
    ],
  },
  {
    title: "Modular Software Architecture",
    status: "Core Foundation",
    summary:
      "One shared intelligence platform powering four specialised companion editions.",
    points: [
      "Edition profiles swap personas, guardrails, and skill modules cleanly",
      "Built to support future customer portals, device registration, and fleet tooling",
      "Privacy-first telemetry and minimal data retention by design",
    ],
  },
];
