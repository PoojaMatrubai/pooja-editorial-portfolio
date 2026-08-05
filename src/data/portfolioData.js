export const personalInfo = {
  name: "Pooja A",
  nickname: "Pooja",
  role: "UI/UX Designer",
  bio: "I turn intricate problems into intuitive, scalable experiences that people genuinely enjoy using.",
  dob: "17 December 2003",
  location: "Bengaluru, India",
  phone: "+91-8660135491",
  email: "poojamatrubai@gmail.com",
  linkedin: "https://www.linkedin.com/in/pooja-matrubai-385828246/",
  github: "https://github.com/PoojaMatrubai",
  resumeUrl: "/Pooja_A_Resume.pdf",
  coffeeCount: "350+",
  musicPreference: "Lofi Beats & Indie Pop",
  designPhilosophy: "Form follows feeling & function",
  education: [
    {
      id: "mca",
      degree: "Masters of Computer Applications (MCA)",
      institution: "PES University, Bengaluru",
      period: "2024 — 2026",
      score: "CGPA: 8.03",
      document: {
        title: "Master of Computer Applications — Degree Certificate",
        institution: "PES University",
        pdfUrl: "/documents/MCA_Degree_Certificate.pdf",
        pages: [
          {
            pageNumber: 1,
            title: "Degree Certificate",
            imageUrl: "/assets/certificates/mca-degree-p1.jpg",
            fullResUrl: "/assets/certificates/mca-degree-p1.png"
          }
        ]
      }
    },
    {
      id: "bca",
      degree: "Bachelor of Computer Applications (BCA)",
      institution: "St. Joseph's College / Bengaluru City University",
      period: "2021 — 2024",
      score: "CGPA: 9.0 (A++)",
      document: {
        title: "Bachelor of Computer Applications — Degree Certificate",
        institution: "Bengaluru City University (St. Joseph's College Autonomous)",
        pdfUrl: "/documents/BCA_Degree_Certificate.pdf",
        pages: [
          {
            pageNumber: 1,
            title: "Degree Certificate",
            imageUrl: "/assets/certificates/bca-degree-p1.jpg",
            fullResUrl: "/assets/certificates/bca-degree-p1.png"
          }
        ]
      }
    }
  ],
  languages: [
    { name: "Marathi", level: "Mother Tongue" },
    { name: "English", level: "Fluent" },
    { name: "Hindi", level: "Fluent" },
    { name: "Kannada", level: "Conversational" }
  ],
  experience: [
    {
      title: "UI/UX Design Intern",
      company: "TransOrg Analytics",
      period: "Jan 2026 — July 2026",
      location: "Bengaluru, India",
      description: "Working on enterprise AI products, designing intuitive interfaces, user flows and dashboards. Collaborating closely with developers and stakeholders to deliver seamless digital experiences."
    }
  ]
};

export const featuredProjects = [
  {
    id: "lento-caffe",
    title: "Lento Caffè",
    subtitle: "A Slow Italian Coffee Experience",
    category: "Mobile-First UX & Brand Experience",
    image: "/assets/lento.png",
    projectUrl: "https://lentocaffe.framer.website/",
    mobileUrl: "https://lentocaffe.framer.website/phone",
    tags: ["Mobile-First UX", "Specialty Coffee", "Framer Prototype", "Kinfolk Editorial", "Interactive Journey"],
    description: "A premium Italian-inspired coffee experience designed mobile-first. Blends slow Italian coffee culture with Indian hospitality to create an immersive digital product experience.",
    fullDetails: {
      client: "Concept Brand & Framer Prototype",
      timeline: "2026",
      role: "Lead UI/UX Designer & Framer Builder",
      overview: "Lento Caffè is a premium Italian-inspired coffee experience designed mobile-first. The concept blends the philosophy of slow Italian coffee culture with the warmth of Indian hospitality to create an immersive digital product experience rather than a traditional café website.",
      challenge: "Modern café websites focus on menus and transactions. I wanted to design an experience that encourages exploration, storytelling, and emotional connection while helping users discover coffee through education and interaction.",
      research: [
        "Studying specialty coffee brands like Blue Bottle Coffee, Aesop, Starbucks Reserve and %Arabica.",
        "Understanding Italian café rituals and how coffee is experienced rather than consumed.",
        "Exploring Indian café culture and how people use cafés for work, conversations and community.",
        "Analyzing mobile-first browsing behavior and reducing cognitive load.",
        "Identifying opportunities to blend storytelling, education and commerce into one seamless experience."
      ],
      keyDecisions: [
        "Mobile-first design approach.",
        "Progressive disclosure to avoid overwhelming users.",
        "Interactive \"Find Your Coffee\" journey.",
        "Coffee Origins section with storytelling.",
        "Editorial layouts inspired by Kinfolk and premium lifestyle magazines.",
        "Accessible typography, spacing and touch targets.",
        "Reusable design system and responsive components.",
        "Motion used to improve navigation and feedback."
      ],
      experienceLento: {
        websiteUrl: "https://lentocaffe.framer.website/",
        mobileUrl: "https://lentocaffe.framer.website/phone"
      }
    }
  },
  {
    id: "vybe",
    title: "VYBE",
    subtitle: "Turn Reels Into Real Trips",
    category: "AI Travel Planning Platform • UX/UI Design • Product Design",
    image: "/assets/vybe-hero.png",
    gallery: [
      { url: "/assets/vybe-hero.png", title: "Marketing Website Hero", caption: "Turn Reels Into Real Trips — Social discovery meets AI planning" },
      { url: "/assets/vybe-creators.png", title: "Creator Discovery Feed", caption: "Travel Through Creators — Discover authentic recommendations" },
      { url: "/assets/vybe-stays.png", title: "Intelligent Stays & Neighborhoods", caption: "Stay Where Your Trip Happens — Context-aware lodging recommendations" }
    ],
    projectUrl: "https://vybeplanner.framer.website/",
    tags: ["AI Travel Planning", "UX/UI Design", "Product Design", "Social Discovery", "AI Itinerary Builder"],
    description: "VYBE is an AI-powered travel companion that transforms travel inspiration from Instagram Reels and YouTube Shorts into personalized itineraries. Instead of jumping between social media, maps, booking sites and notes, users can discover destinations, explore creator recommendations, plan their trip and organize everything in one seamless experience.",
    fullDetails: {
      client: "AI Product & Travel UX Concept",
      timeline: "2026",
      role: "Lead UI/UX & Product Designer",
      overview: "VYBE reimagines modern travel planning by combining AI, social discovery and intelligent recommendations into one unified platform.",
      aboutPoints: [
        "Discover destinations through creator content",
        "Know the best time to visit",
        "Explore trending attractions and hidden gems",
        "Find local food and experiences",
        "Discover intelligent hotel recommendations",
        "Build AI-generated itineraries",
        "Organize an entire trip in one place"
      ],
      researchText: "Our research focused on understanding how people actually plan trips today. We found that most travelers constantly switch between Instagram, YouTube, Google Maps, Booking.com, Reddit and Notes before finalizing a trip.",
      painPoints: [
        "Information scattered across multiple apps",
        "Saving travel inspiration without organization",
        "Difficulty turning saved Reels into an itinerary",
        "No personalized travel planning experience",
        "Decision fatigue while choosing hotels, food and attractions"
      ],
      designGoal: "Create a single AI-powered platform that transforms travel inspiration into an actionable trip while making planning enjoyable instead of overwhelming.",
      keyFeatures: [
        "Smart Destination Discovery",
        "Creator-powered Travel Feed",
        "AI Travel Summaries",
        "Intelligent Hotel Recommendations",
        "Local Food Discovery",
        "AI Itinerary Builder",
        "Budget Planner",
        "Interactive Maps",
        "Hidden Gems",
        "AI Travel Assistant"
      ],
      experienceVybe: {
        websiteUrl: "https://vybeplanner.framer.website/"
      }
    }
  },
  {
    id: "transorg-analytics",
    title: "TransOrg Analytics",
    subtitle: "Enterprise AI Dashboard & Design System",
    category: "Enterprise AI",
    image: "/assets/transorg.jpg",
    projectUrl: "https://www.figma.com/design/DQksGIdFXzzHeiaoBnaazo/transorg?node-id=0-1&t=2Z79A9k0KNwNZBsu-1",
    tags: ["Enterprise AI", "Dashboard Design", "Design System", "Developer Collaboration"],
    description: "Redesigned enterprise analytics suite for multi-modal AI workflows, unifying 14+ internal tools into a coherent design system.",
    fullDetails: {
      client: "TransOrg Analytics",
      timeline: "6 Months (Jan 2026 - Jul 2026)",
      role: "Lead UI/UX Design Intern",
      overview: "TransOrg Analytics requested a complete design overhaul for their enterprise AI suite. Analysts were struggling to track model training latency and data node pipelines due to fragmented internal interfaces.",
      challenge: "Transforming dense machine learning telemetry and model graph architectures into clean, intuitive dashboard cards without oversimplifying critical metrics.",
      solution: [
        "Architected a scalable atomic design system with WCAG AAA compliant dark and light themes.",
        "Created an interactive AI node pipeline graph viewer for live model execution monitoring.",
        "Engineered reusable Figma component kits that cut developer handoff time by 40%."
      ],
      impact: "Adopted across 4 enterprise client suites with 94.7% positive usability feedback from senior data engineers."
    }
  },
  {
    id: "heui-color-analysis",
    title: "HEUI (Hue-AI)",
    subtitle: "AI Personal Color Analysis & Palette Generator",
    category: "AI & UX Research",
    image: "/assets/heui.jpg",
    projectUrl: "https://www.figma.com/design/7CF4kL8mfUBCttVQYd7uPf/Heui?node-id=0-1&t=c9OAxCE9x3KXhCeq-1",
    tags: ["AI Color Analysis", "UX Research", "Machine Learning", "React", "Personal Project"],
    description: "An intelligent personal color analysis assistant that evaluates undertones via camera input and generates WCAG-compliant color palettes.",
    fullDetails: {
      client: "Personal Project",
      timeline: "3 Months",
      role: "Solo Product Designer & Developer",
      overview: "HEUI was born out of a desire to streamline personal color theory for digital designers and everyday users, blending computer vision with aesthetic palette curation.",
      challenge: "Mapping complex color undertones accurately under varying lighting conditions while presenting seasonal color recommendations in a warm, Korean-aesthetic UI.",
      solution: [
        "Designed camera overlay guides for user self-scans with real-time feedback.",
        "Built automated palette swatches categorized by seasonal tones (Autumn Muted, Spring Bright, etc.).",
        "Added instant CSS / Tailwind code snippet exports for front-end developers."
      ],
      impact: "Gained 1,200+ active monthly users and praise for its dreamy, soft-pastel interface design."
    }
  },
  {
    id: "near-app",
    title: "NEAR",
    subtitle: "Discover what’s near.",
    category: "Location Discovery & Hackathon",
    image: "/assets/near.jpg",
    projectUrl: "https://drive.google.com/drive/folders/193zLd0rC-DFhcA4pN2E6dytSh8d-v0M-",
    tags: ["Location Discovery", "30-Hour Hackathon", "Rapid Research", "Figma Prototype", "UI Design"],
    description: "A location discovery app designed in a 30-hour hackathon, moving from rapid research and user flows to a high-fidelity interactive prototype.",
    fullDetails: {
      client: "30-Hour Hackathon Project",
      timeline: "30-Hour Hackathon",
      role: "UI Designer",
      delivered: "Rapid research, user flows, wireframes, high-fidelity screens, interactive prototype and a reusable design system.",
      focus: "Clear information architecture, accessible interactions and rapid iteration under pressure.",
      overview: "NEAR is a location discovery app designed in a 30-hour hackathon, moving from rapid research and user flows to a high-fidelity interactive prototype.",
      challenge: "Executing an end-to-end product design cycle under extreme time constraints while maintaining clear information architecture, accessible interactions, and rapid iteration under pressure.",
      solution: [
        "Executed rapid research and structured intuitive user flows.",
        "Designed high-fidelity screens and built an interactive prototype.",
        "Created a reusable design system for cohesive UI layout under pressure."
      ],
      impact: "Pitched live at Parallax Hackathon with a complete high-fidelity prototype and design system."
    }
  }
];

export const skillsList = [
  { name: "Figma", category: "Design & Prototyping", color: "#F24E1E", icon: "🎨", level: "Expert" },
  { name: "Photoshop", category: "Graphic & Photo Editing", color: "#31A8FF", icon: "✨", level: "Advanced" },
  { name: "Affinity", category: "Vector & Illustration", color: "#25B1D2", icon: "✒️", level: "Advanced" },
  { name: "Canva", category: "Quick Assets & Marketing", color: "#00C4CC", icon: "🌸", level: "Proficient" },
  { name: "React", category: "Frontend Web Apps", color: "#61DAFB", icon: "⚛️", level: "Advanced" },
  { name: "HTML5", category: "Semantic Web Structure", color: "#E34F26", icon: "📄", level: "Expert" },
  { name: "CSS3 / Styling", category: "Design Systems & Layouts", color: "#1572B6", icon: "💎", level: "Expert" },
  { name: "JavaScript", category: "Interactive Micro-interactions", color: "#F7DF1E", icon: "⚡", level: "Advanced" }
];

export const testimonials = [
  {
    quote: "Pooja brings a unique blend of visual beauty and technical rigor. She designs complex enterprise dashboards with the polish of a high-end consumer app!",
    author: "Senior Product Lead",
    organization: "TransOrg Analytics",
    accentBg: "#FCE7F0",
    tapeColor: "washi-tape-pink",
    rotation: "-2deg"
  },
  {
    quote: "Working with Pooja is an absolute delight. Her attention to typography, micro-interactions, and user research turns good products into unforgettable experiences.",
    author: "Design Mentor",
    organization: "PES University",
    accentBg: "#EAE6F8",
    tapeColor: "washi-tape-lavender",
    rotation: "1.5deg"
  },
  {
    quote: "Pooja has an extraordinary instinct for soft aesthetics while keeping usability and accessibility front and center. A true creative mind!",
    author: "Engineering Partner",
    organization: "HEUI Collaborator",
    accentBg: "#FEF5D0",
    tapeColor: "washi-tape-green",
    rotation: "-1deg"
  }
];
