export const personalInfo = {
  name: "Leonard Egbaaibon",
  title: "Senior Frontend and Mobile Engineer | React, React Native, TypeScript, iOS & Android",
  bio: "Frontend and mobile engineer with 4+ years of experience building and shipping production web and mobile applications across fintech, proptech, mobility and marketplace products. Specialised in React, React Native and TypeScript, with multiple apps published to the App Store and Google Play. Owns mobile delivery end to end, from architecture and state management through release and post-launch monitoring in Sentry and Firebase Crashlytics.",
  location: "Lagos, Nigeria • Available Globally",
  email: "legbaaibon@gmail.com",
  phone: "08101433965",
  github: "https://github.com/leonardegbaaibon",
  linkedin: "https://www.linkedin.com/in/leonard-egbaaibon/",
  livePortfolio: "https://leo.egbaaibon.com",
  youtube: "https://www.youtube.com/@yor-dev",
  scheduling: "https://calendly.com/legbaaibon",
  resumeUrl: "/Image/Leonard_Egbaaibon_Frontend_Mobile_CV.pdf",
};

export const heroStats = [
  { label: "Crash-Free Rate", value: "99.2%", subtext: "Swiftpoint production release" },
  { label: "Monthly Volume", value: "$70K+", subtext: "Processed on Blockex.trade" },
  { label: "Production Apps", value: "10+", subtext: "Mobile & Web deployed" },
  { label: "Years Experience", value: "4+", subtext: "Frontend & Mobile Engineering" },
];

export const skillsCategories = [
  {
    category: "Core & Web Frontend",
    description: "Modern, responsive, and accessible web applications built with scalable component architectures.",
    skills: [
      { name: "React", level: "Expert", highlight: true },
      { name: "TypeScript", level: "Expert", highlight: true },
      { name: "JavaScript", level: "Expert", highlight: true },
      { name: "Next.js", level: "Expert", highlight: true },
      { name: "Redux Toolkit", level: "Expert", highlight: true },
      { name: "Tailwind CSS", level: "Expert", highlight: true },
      { name: "HTML5 & CSS3", level: "Expert" },
      { name: "Vue.js", level: "Advanced" },
      { name: "Angular", level: "Proficient" },
    ]
  },
  {
    category: "Mobile Architecture",
    description: "Native & cross-platform mobile app development with robust state management and App Store / Google Play delivery.",
    skills: [
      { name: "React Native", level: "Expert", highlight: true },
      { name: "Expo", level: "Expert", highlight: true },
      { name: "Kotlin", level: "Advanced", highlight: true },
      { name: "Jetpack Compose", level: "Advanced" },
      { name: "Swift & SwiftUI", level: "Advanced" },
      { name: "Flutter", level: "Proficient" },
      { name: "ExoPlayer", level: "Advanced" },
      { name: "Google Maps API & Push Notifications", level: "Expert" },
      { name: "App Store & Play Store Deployment", level: "Expert", highlight: true },
    ]
  },
  {
    category: "Backend, Data & Payments",
    description: "Integration-level serverless functions, real-time messaging, and payment transaction systems.",
    skills: [
      { name: "Supabase & Edge Functions", level: "Expert", highlight: true },
      { name: "Firebase", level: "Advanced" },
      { name: "REST APIs & WebSockets", level: "Expert", highlight: true },
      { name: "SQL", level: "Advanced" },
      { name: "MongoDB & Redis", level: "Advanced" },
      { name: "Stripe & PayPal APIs", level: "Advanced", highlight: true },
      { name: "In-App Payments & Wallet Systems", level: "Expert" },
      { name: "Java & C#", level: "Intermediate" },
    ]
  },
  {
    category: "Monitoring, Quality & Tooling",
    description: "Post-launch observability, performance profiling, CI/CD pipelines, and collaborative delivery.",
    skills: [
      { name: "Sentry & Firebase Crashlytics", level: "Expert", highlight: true },
      { name: "Debugging & Performance Profiling", level: "Expert", highlight: true },
      { name: "Unit & Integration Testing", level: "Advanced" },
      { name: "Git, GitHub Actions & CI/CD", level: "Expert" },
      { name: "Vite", level: "Expert" },
      { name: "Figma & UI/UX Design", level: "Expert", highlight: true },
      { name: "Agile Development & Code Review", level: "Expert" },
    ]
  }
];

export const workExperience = [
  {
    company: "Talstrike",
    position: "Software Engineer",
    type: "Contract",
    location: "Remote",
    duration: "Jun 2026 – Aug 2026",
    website: "https://talstrike.com",
    brandColor: "#10B981",
    brandAccent: "#0EA5E9",
    bgGradient: "from-[#0A1F20] via-[#09182A] to-[#080E1A]",
    logo: "/Image/company/talstrike-logo.png",
    headline: "SPEED. SKILL. PRECISION. CONNECTION.",
    tagline: "Sports networking platform connecting athletes, coaches and scouts worldwide.",
    description: "Resolved critical production bugs in V1 and scoped the architecture for Talstrike V2.",
    achievements: [
      "Resolved critical production bugs in the React Native V1 mobile app, improving stability for athlete and scout users.",
      "Scoped the technical build-out of Talstrike V2 and defined the architecture for the next release.",
      "Engineered athlete showcase reels and direct scout messaging channels to bridge talent with global sporting opportunities."
    ],
    technologies: ["React Native", "TypeScript", "Redux", "Video Streaming", "RESTful APIs"],
    projects: [
      {
        name: "Talstrike Athlete & Scout Hub",
        description: "Global sports networking and talent discovery app with multimedia video reels and scouting pipelines.",
        tech: ["React Native", "TypeScript", "Redux", "Video Reels"],
        image: "/Image/company/talstrike-logo.png",
        liveLink: "https://talstrike.com"
      }
    ]
  },
  {
    company: "Glamorgram",
    position: "Mobile Engineer",
    type: "Full-time",
    location: "Remote",
    duration: "May 2026 – Aug 2026",
    website: "https://www.glamorgram.com",
    brandColor: "#E07A70",
    brandAccent: "#F8D7D0",
    bgGradient: "from-[#2A1414] via-[#1E1116] to-[#0A0D18]",
    logo: "/Image/company/glamorgram-icon.png",
    headline: "Smarter Scheduling for Modern Beauty Businesses.",
    tagline: "Scheduling and payments platform for beauty businesses.",
    description: "Built the official Android and iOS app, in-app payment collection, and admin automation tooling.",
    achievements: [
      "Built the official Android and iOS application in React Native and Expo, including the client-facing appointment booking flow.",
      "Implemented in-app payment collection for beauty business owners.",
      "Built admin automation tooling for business owners with real-time calendar conflict resolution and automated push reminders."
    ],
    technologies: ["React Native", "Expo", "TypeScript", "Redux", "Stripe API", "Mobile Payments"],
    projects: [
      {
        name: "Glamorgram Beauty Booking",
        description: "All-in-one beauty salon scheduling, appointment booking, and in-app checkout experience.",
        tech: ["React Native", "Expo", "TypeScript", "Redux"],
        image: "/Image/company/glamorgram-icon.png",
        liveLink: "https://www.glamorgram.com"
      }
    ]
  },
  {
    company: "Baye Capital",
    position: "Mobile Engineer",
    type: "Full-time",
    location: "Remote",
    duration: "Feb 2026 – Aug 2026",
    website: "https://bayecapital.com",
    brandColor: "#E5C07B",
    brandAccent: "#FDE68A",
    bgGradient: "from-[#241D10] via-[#18161D] to-[#080B14]",
    logo: "/Image/company/baye.png",
    headline: "“Nothing else in the world is so powerful as an idea whose time has come.”",
    tagline: "African venture studio building mobile products for its portfolio ventures.",
    description: "Built the Buildsure proptech mobile app and owned frontend architecture and Redux state management.",
    achievements: [
      "Built the Buildsure mobile application in React Native and TypeScript, a proptech venture, covering property listing, search and viewing-scheduling flows.",
      "Owned frontend architecture and Redux state management for the app.",
      "Worked directly with product and design on user-facing flows and secure buyer-agent communication channels."
    ],
    technologies: ["React Native", "TypeScript", "Redux", "Tailwind CSS", "RESTful APIs"],
    projects: [
      {
        name: "Buildsure Proptech",
        description: "Mobile property search, interactive listings, and in-person viewing booking system.",
        tech: ["React Native", "TypeScript", "Redux"],
        image: "/Image/project/buildsure-preview.png",
        liveLink: "https://bayecapital.com"
      }
    ]
  },
  {
    company: "Incenvia",
    position: "Software Engineer",
    type: "Part-time",
    location: "Remote",
    duration: "Mar 2026 – Jun 2026",
    website: "https://incenvia.com",
    brandColor: "#10B981",
    brandAccent: "#34D399",
    bgGradient: "from-[#0A2218] via-[#091822] to-[#070D16]",
    logo: "/Image/company/incenvia-logo.png",
    headline: "Global Talent Outsourcing & High-Impact Engineering",
    tagline: "Global talent outsourcing platform for vetted remote engineering, design and product talent.",
    description: "Built Kabu, a Lagos chauffeur and car rental marketplace app, and submitted it to both stores.",
    achievements: [
      "Built Kabu, a premium chauffeur and car rental marketplace app for the Lagos market, in React Native and TypeScript, and submitted it to App Store and Google Play review.",
      "Developed the end-to-end rider booking flow, covering destination entry and ride and driver-hire selection.",
      "Implemented live trip tracking with responsive map interfaces and trip lifecycle state machines."
    ],
    technologies: ["React Native", "TypeScript", "Redux", "Google Maps API", "App Store Deployment", "Play Store"],
    projects: [
      {
        name: "Kabu Chauffeur Marketplace",
        description: "Premium chauffeur and car rental app for Lagos with live trip tracking and driver hiring workflows.",
        tech: ["React Native", "TypeScript", "Redux"],
        image: "/Image/project/kabu-splash.png",
        liveLink: "https://incenvia.com"
      }
    ]
  },
  {
    company: "Swiftpoint",
    position: "Lead Mobile Developer",
    type: "Full-time",
    location: "Remote",
    duration: "Jun 2025 – Jan 2026",
    website: "https://swiftpoint.io",
    brandColor: "#3B82F6",
    brandAccent: "#60A5FA",
    bgGradient: "from-[#0D1B36] via-[#0E1629] to-[#080C17]",
    logo: "/Image/company/swiftpoint-logo.png",
    headline: "African Bill Pay, Airtime & Merchant Payments",
    tagline: "Fintech payment platform for bill pay, airtime and merchant payments across Africa.",
    description: "Led React Native and Expo mobile delivery end to end, reaching 99.2% crash-free sessions.",
    achievements: [
      "Led React Native and Expo mobile development end to end, from architecture and state management through release to the App Store and Google Play.",
      "Raised crash-free sessions to 99.2%, monitored through Sentry and Firebase Crashlytics.",
      "Built a role-based admin dashboard for transaction monitoring and reconciliation, integrating APIs averaging under 2 seconds per transaction.",
      "Redesigned onboarding and wallet flows, increasing active user retention by 25% and reducing support complaints by 30%."
    ],
    technologies: ["React Native", "Expo", "Redux Toolkit", "TypeScript", "Kotlin", "Swift", "Sentry", "Firebase Crashlytics"],
    projects: [
      {
        name: "Swiftpoint Fintech",
        description: "Multi-currency wallet, bill pay, airtime, and role-based reconciliation platform with 99.2% crash-free stability.",
        tech: ["React Native", "Expo", "Redux Toolkit", "TypeScript"],
        image: "/Image/company/swiftpoint-logo.png",
        liveLink: "https://swiftpoint.io"
      }
    ]
  },
  {
    company: "Swiift",
    position: "Software Developer",
    type: "Full-time",
    location: "Remote",
    duration: "Jun 2025 – Jan 2026",
    website: "https://www.getswiift.app",
    brandColor: "#8B5CF6",
    brandAccent: "#A78BFA",
    bgGradient: "from-[#130E26] via-[#101426] to-[#0A0D18]",
    logo: "/Image/company/swiift-icon.png",
    headline: "Your Crypto Buddy",
    tagline: "Built for how you live — an easier way to handle everyday transactions with crypto. Buy, spend, save and send in seconds.",
    description: "Led mobile development, store deployment, and digital asset processing for the Swiift everyday crypto companion app.",
    achievements: [
      "Engineered cross-platform mobile wallet for everyday crypto transactions, bill payments, and instant virtual card generation.",
      "Led end-to-end mobile development and deployment to Play Store & App Store, achieving 99.2% crash-free session stability.",
      "Redesigned onboarding and multi-currency wallet funding flows, lifting active user retention by 25% and reducing transaction response times to <2s."
    ],
    technologies: ["React Native", "Expo", "Redux Toolkit", "TypeScript", "Crypto Rails", "RESTful APIs"],
    projects: [
      {
        name: "Swiift Crypto Companion",
        description: "Everyday crypto app for buying, spending, savings, card generation, and bill payments with 99.2% crash-free stability.",
        tech: ["React Native", "Expo", "TypeScript", "Crypto"],
        image: "/Image/company/swiift-logo.png",
        liveLink: "https://www.getswiift.app"
      }
    ]
  },
  {
    company: "NidiDrive",
    position: "Mobile Engineer",
    type: "Contract",
    location: "Remote",
    duration: "Aug 2025 – Nov 2025",
    website: "https://nididrive.com",
    brandColor: "#F06548",
    brandAccent: "#FF8C73",
    bgGradient: "from-[#2A1215] via-[#1A1020] to-[#0C0F1D]",
    logo: "/Image/nidi.svg",
    headline: "An On-Demand Chauffeur, Emergency and Logistic Company",
    tagline: "Ride-hailing and mobility logistics platform dedicated to lowering transportation expenses.",
    description: "Cut crash rates by 40% and app load times by 35% with live Google Maps tracking and push alerts.",
    achievements: [
      "Reduced crash rates by 40%, measured in Firebase Crashlytics, through targeted debugging, profiling and refactoring.",
      "Cut app load times by 35% through profiling and refactoring.",
      "Implemented real-time location tracking (Google Maps API) and push notifications, increasing daily active users by 20%."
    ],
    technologies: ["React Native", "TypeScript", "Firebase", "Firebase Crashlytics", "Google Maps API", "Push Notifications"],
    projects: [
      {
        name: "NidiDrive Transit & Logistics",
        description: "Live ride-hailing and driver dispatch application with sub-second coordinate streaming.",
        tech: ["React Native", "TypeScript", "Firebase", "Google Maps"],
        image: "/Image/nidi.svg",
        liveLink: "https://nididrive.com"
      }
    ]
  },
  {
    company: "Blockspace Technologies",
    position: "Software Developer",
    type: "Full-time",
    location: "Remote",
    duration: "Nov 2024 – Apr 2025",
    website: "https://blockex.trade",
    brandColor: "#00C2FF",
    brandAccent: "#10B981",
    bgGradient: "from-[#081E2E] via-[#091526] to-[#070D18]",
    logo: "/Image/company/blockex-logo.png",
    headline: "One wallet for your finances — send globally, spend and settle locally.",
    tagline: "Blockchain B2B remittance platform handling $70,000+ monthly volume across 4+ currencies.",
    description: "Built the frontend and serverless Supabase backend processing 10,000+ monthly transactions at 99.9% uptime.",
    achievements: [
      "Built the frontend and a serverless Supabase backend processing 10,000+ transactions per month at 99.9% uptime.",
      "Implemented secure authentication and wallet management for the platform.",
      "Created CryptoLens AI for real-time portfolio analytics and market movement alerts."
    ],
    technologies: ["React", "Supabase", "Supabase Edge Functions", "Tailwind CSS", "Capacitor", "TypeScript", "WebSocket"],
    projects: [
      {
        name: "Blockex.trade Exchange",
        description: "B2B blockchain remittance exchange supporting multi-currency settlement and real-time order books.",
        tech: ["React", "Supabase", "Tailwind CSS", "WebSocket"],
        image: "/Image/blockex.png",
        liveLink: "https://blockex.trade"
      },
      {
        name: "CryptoLens AI",
        description: "AI-assisted market intelligence dashboard with automated price alerts.",
        tech: ["React", "Supabase", "Chart.js", "Tailwind CSS"],
        image: "/Image/crytolensBlockex.png",
        liveLink: "https://cryptolens.blockex.trade/"
      }
    ]
  },
  {
    company: "Tsaron Technologies",
    position: "Mobile Engineer",
    type: "Full-time",
    location: "Remote",
    duration: "Nov 2023 – Aug 2024",
    website: "https://www.tsaron.com",
    brandColor: "#0284C7",
    brandAccent: "#38BDF8",
    bgGradient: "from-[#081C2E] via-[#081524] to-[#060C18]",
    logo: "/Image/gumshoe.png",
    initials: "TT",
    headline: "Insurtech Telematics, Crash Subrogation & Fleet Systems",
    tagline: "Vehicle safety telematics, crash subrogation tooling, and fleet management platform.",
    description: "Built Gumshoe (Kotlin acoustic distraction detection), Loveletter (CCTV subrogation tool), and Blackbox (Vue.js fleet management).",
    achievements: [
      "Built Gumshoe, a Kotlin Android application that detects driver distraction via acoustic signals, with Redux-managed real-time data streams, cutting false positives by 60%.",
      "Delivered Loveletter, a CCTV-based crash subrogation web tool.",
      "Delivered Blackbox, a Vue.js fleet management system."
    ],
    technologies: ["Kotlin", "Android Native", "Redux", "Vue.js", "Tailwind CSS", "Digital Signal Processing"],
    projects: [
      {
        name: "Gumshoe Insurtech Telematics",
        description: "Acoustic in-cabin driver distraction detection, real-time accident telemetry reconstruction, and automated insurance subrogation claim processing.",
        tech: ["Kotlin", "Redux", "Native Android", "DSP AI", "Subrogation"],
        image: "/Image/gumshoe.png",
        liveLink: "https://www.tsaron.com"
      },
      {
        name: "Loveletter Crash Subrogation",
        description: "CCTV-based crash subrogation web tool for reviewing collision footage and generating verifiable claims packets.",
        tech: ["React", "Tailwind CSS", "Video Telemetry"],
        image: "/Image/loveletter.png",
        liveLink: "https://www.tsaron.com"
      },
      {
        name: "Blackbox Fleet Management",
        description: "Vue.js fleet management dashboard for monitoring vehicle health, trip telemetry, and driver safety events.",
        tech: ["Vue.js", "Tailwind CSS", "Redux"],
        liveLink: "https://www.tsaron.com"
      }
    ]
  },
  {
    company: "ItsPaydai",
    position: "Software Developer",
    type: "Full-time",
    location: "Remote",
    duration: "Feb 2023 – Sep 2023",
    website: "https://itspaydai.com",
    brandColor: "#6366F1",
    brandAccent: "#818CF8",
    bgGradient: "from-[#14122B] via-[#0E1224] to-[#070B16]",
    logo: "/Image/company/itspaydai-logo.png",
    headline: "Automated Commission & Payout Rails",
    tagline: "Automated commission management and payment automation platform.",
    description: "Built the core commission engine and real-time Stripe/PayPal payment dashboard, cutting processing time by 75%.",
    achievements: [
      "Built the core commission engine and a real-time payment tracking dashboard integrating Stripe and PayPal.",
      "Reduced payment processing time by 75% through end-to-end automation.",
      "Implemented WebSocket live status channels for sales teams to track instant payouts."
    ],
    technologies: ["React", "Redux", "Stripe API", "PayPal API", "WebSockets", "TypeScript"],
    projects: [
      {
        name: "PayDai Commission Engine",
        description: "Automated commission disbursals with instant Stripe & PayPal settlement workflows.",
        tech: ["React", "Redux", "Stripe API", "PayPal API", "WebSockets"],
        image: "/Image/company/itspaydai-logo.png",
        liveLink: "https://itspaydai.com"
      }
    ]
  },
  {
    company: "MO Group",
    position: "Software Developer",
    type: "Contract",
    location: "Lagos, Nigeria",
    duration: "Feb 2022 – Oct 2022",
    website: "https://proptibaank.com",
    brandColor: "#EF4444",
    brandAccent: "#F87171",
    bgGradient: "from-[#2A0E10] via-[#1B1114] to-[#0A0D18]",
    initials: "MO",
    headline: "Fractional Real-Estate & Android TV Media",
    tagline: "Fractional real-estate investment and Android TV entertainment applications.",
    description: "Built Proptibaank in React and React Native, migrated builds to Vite (-40% bundle), and built Moonlight Android TV.",
    achievements: [
      "Built Proptibaank, a cross-platform fractional real-estate investment app in React and React Native, improving engagement by 30%.",
      "Cut bundle size by 40% by migrating the build to Vite.",
      "Built Moonlight, an Android TV entertainment app using Jetpack Compose and ExoPlayer for lean-back media browsing."
    ],
    technologies: ["React", "React Native", "Jetpack Compose", "Kotlin", "ExoPlayer", "Vite"],
    projects: [
      {
        name: "Proptibaank Fractional Real Estate",
        description: "Mobile investment portal for fractional property staking and yield distributions.",
        tech: ["React Native", "React", "Vite"],
        image: "/Image/proptibaank.png",
        liveLink: "https://proptibaank.com"
      },
      {
        name: "Moonlight Android TV",
        description: "Lean-back Android TV entertainment application built with Jetpack Compose and ExoPlayer.",
        tech: ["Kotlin", "Jetpack Compose", "ExoPlayer"],
        liveLink: "https://proptibaank.com"
      }
    ]
  }
];

export const educationData = {
  institution: "University of Lagos",
  location: "Lagos, Nigeria",
  degree: "Technology Education Cohort",
  department: "Automobile and Mechanical Technology Department",
  duration: "Jan 2021 – Feb 2026",
  coursework: [
    "Science of Materials",
    "AutoCAD & Technical Modeling",
    "Product Design & Prototyping",
    "Mechatronics & Control Systems",
    "Electrical Circuits & Electronics",
    "Applied Mechanics"
  ],
  description: "Rigorous technical curriculum combining mechanical engineering fundamentals, electronics, computer-aided design, and automated systems with software programming principles."
};

export const projectsData = [
  {
    id: "glamorgram",
    name: "Glamorgram Salon Hub",
    title: "Glamorgram Salon Hub",
    category: "Mobile",
    company: "Glamorgram",
    stage: "Production",
    role: "Mobile Engineer",
    year: "2026",
    complexityScore: 98,
    complexityRank: "Ultra High Complexity",
    isLive: true,
    description: "Beauty and salon business management app enabling seamless client appointment bookings, upfront Stripe payments, and automated revenue analytics.",
    problemFraming: "Building an effortless booking and calendar sync experience that prevents double-booking while managing variable-duration beauty service slots.",
    technologies: ["React Native", "Expo", "TypeScript", "Redux", "Stripe API"],
    tags: ["React Native", "Expo", "TypeScript", "Redux", "Stripe API"],
    imagePath: "/Image/company/glamorgram-icon.png",
    image: "/Image/company/glamorgram-icon.png",
    logo: "/Image/company/glamorgram-icon.png",
    icon: "/Image/company/glamorgram-icon.png",
    liveLink: "https://www.glamorgram.com",
    liveUrl: "https://www.glamorgram.com",
    isPrivate: true,
    highlights: ["Automated booking flow", "Stripe in-app checkout", "Business admin dashboard"],
    keyFeatures: [
      "Built client appointment booking flow and calendar conflict resolution.",
      "Integrated in-app payment collection and revenue dashboards."
    ]
  },
  {
    id: "talstrike",
    name: "Talstrike Sports Network",
    title: "Talstrike Sports Network",
    category: "Mobile",
    company: "Talstrike",
    stage: "Production",
    role: "Mobile Solutions Engineer",
    year: "2026",
    complexityScore: 97,
    complexityRank: "Ultra High Complexity",
    isLive: true,
    description: "Global sports networking and athlete talent discovery application featuring low-latency multimedia video reels, direct scouting pipelines, and news feeds.",
    problemFraming: "Optimizing continuous video feed rendering and candidate discovery across a wide range of mobile Android and iOS device specs without memory leaks.",
    technologies: ["React Native", "TypeScript", "Redux", "Video Streaming", "RESTful APIs"],
    tags: ["React Native", "TypeScript", "Redux", "Video Streaming", "Sports Telemetry"],
    imagePath: "/Image/project/talstrike-splash.png",
    image: "/Image/project/talstrike-splash.png",
    logo: "/Image/project/talstrike-icon.jpg",
    icon: "/Image/project/talstrike-icon.jpg",
    liveLink: "https://talstrike.com",
    liveUrl: "https://talstrike.com",
    githubLink: "https://github.com/leonardegbaaibon",
    githubUrl: "https://github.com/leonardegbaaibon",
    isPrivate: true,
    highlights: ["Interactive video reels", "Scout-player direct pipelines", "Real-time sports news"],
    keyFeatures: [
      "Optimized low-latency video feed playback and athlete profile discovery.",
      "Architected modular component structure for Talstrike V2.",
      "Engineered interactive scout messaging and audition reels."
    ]
  },
  {
    id: "nididrive",
    name: "NidiDrive Transit & Logistics",
    title: "NidiDrive Transit & Logistics",
    category: "Mobile",
    company: "NidiDrive",
    stage: "Production",
    role: "Mobile Engineer",
    year: "2025",
    complexityScore: 96,
    complexityRank: "Ultra High Complexity",
    isLive: true,
    description: "On-demand chauffeur dispatch, emergency transit, and mobility logistics application featuring sub-second coordinate streaming, background geofencing, and driver routing.",
    problemFraming: "Optimizing high-frequency geolocation tracking and map clustering while reducing mobile battery consumption by 40% over long driver shifts.",
    technologies: ["React Native", "TypeScript", "Firebase", "Firebase Crashlytics", "Google Maps API", "Push Notifications"],
    tags: ["React Native", "TypeScript", "Firebase", "Crashlytics", "Google Maps", "Geofencing"],
    imagePath: "/Image/nidi.svg",
    image: "/Image/nidi.svg",
    logo: "/Image/nidi.svg",
    icon: "/Image/nidi.svg",
    liveLink: "https://nididrive.com",
    liveUrl: "https://nididrive.com",
    isPrivate: true,
    highlights: ["40% lower crash rate", "35% faster load times", "+20% daily active users"],
    keyFeatures: [
      "Reduced crash rates by 40% in Firebase Crashlytics through targeted debugging, profiling and refactoring.",
      "Cut app load times by 35% through profiling and refactoring.",
      "Implemented real-time location tracking (Google Maps API) and push notifications, boosting DAU by 20%."
    ]
  },
  {
    id: "swiftpoint",
    name: "Swiftpoint Fintech",
    title: "Swiftpoint Fintech",
    category: "Mobile",
    company: "Swiftpoint",
    stage: "Production",
    role: "Lead Mobile Developer",
    year: "2025-2026",
    complexityScore: 95,
    complexityRank: "High Complexity",
    isLive: true,
    description: "African payment and financial operations platform offering bill payments, instant airtime recharge, peer-to-peer transfers, and multi-gateway merchant checkout processing.",
    problemFraming: "Architecting a high-throughput mobile payment gateway with automated reconciliation and role-based access control, achieving 99.2% crash-free session stability and sub-2s transaction speeds.",
    technologies: ["React Native", "Expo", "Redux Toolkit", "TypeScript", "Kotlin", "Swift", "Sentry", "Firebase Crashlytics"],
    tags: ["React Native", "Expo", "Redux Toolkit", "TypeScript", "Sentry", "Crashlytics"],
    imagePath: "/Image/company/swiftpoint-logo.png",
    image: "/Image/company/swiftpoint-logo.png",
    logo: "/Image/company/swiftpoint-logo.png",
    icon: "/Image/company/swiftpoint-logo.png",
    liveLink: "https://swiftpoint.io",
    liveUrl: "https://swiftpoint.io",
    apkUrl: "/apk/spacepay-latest.apk",
    version: "2.1.0",
    isPrivate: true,
    highlights: ["99.2% crash-free stability", "<2s transaction times", "+25% retention, −30% complaints"],
    keyFeatures: [
      "Led React Native and Expo mobile development end to end through release to App Store and Google Play.",
      "Raised crash-free sessions to 99.2%, monitored through Sentry and Firebase Crashlytics.",
      "Built a role-based admin dashboard for transaction monitoring and reconciliation (<2s/txn APIs).",
      "Redesigned onboarding and wallet flows, lifting active user retention by 25% and cutting support complaints by 30%."
    ]
  },
  {
    id: "swiift",
    name: "Swiift Crypto Companion",
    title: "Swiift Crypto Companion",
    category: "Mobile",
    company: "Swiift Fintech",
    stage: "Production (Play Store & App Store)",
    role: "Lead Mobile Developer",
    year: "2025-2026",
    complexityScore: 94,
    complexityRank: "High Complexity",
    isLive: true,
    description: "Everyday cryptocurrency wallet and payment companion enabling instant virtual debit card issuance, bill payments, peer-to-peer transfers, and multi-asset conversions.",
    problemFraming: "Building an everyday financial mobile experience that abstracts complex blockchain transactions behind sub-2s confirmations with zero data desynchronization on unstable networks.",
    technologies: ["React Native", "Expo", "Redux Toolkit", "TypeScript", "Crypto Rails", "Stripe API"],
    tags: ["React Native", "Expo", "TypeScript", "Crypto Rails", "Stripe API"],
    imagePath: "/Image/company/swiift-logo.png",
    image: "/Image/company/swiift-logo.png",
    logo: "/Image/company/swiift-icon.png",
    icon: "/Image/company/swiift-icon.png",
    liveLink: "https://www.getswiift.app",
    liveUrl: "https://www.getswiift.app",
    isPrivate: true,
    highlights: ["99.2% crash-free stability", "Instant virtual debit cards", "Sub-2s transaction speeds"],
    keyFeatures: [
      "Engineered cross-platform mobile wallet achieving 99.2% crash-free stability.",
      "Instant virtual debit card generation with automated KYC and multi-currency balances.",
      "Redesigned funding flow lifting active retention by 25%."
    ]
  },
  {
    id: "blockex",
    name: "BlockEx Digital Asset Exchange",
    title: "BlockEx Digital Asset Exchange",
    category: "Web",
    company: "Blockspace Technologies",
    stage: "Production",
    role: "Full-Stack Engineer",
    year: "2024-2025",
    complexityScore: 93,
    complexityRank: "High Complexity",
    isLive: true,
    description: "Decentralized B2B cryptocurrency exchange and remittance platform settling $70k+ in monthly transaction volume across 4+ currencies with 99.9% uptime.",
    problemFraming: "Delivering real-time orderbook synchronization and low-latency trade matching while securing high-value asset settlements via Supabase Edge serverless routines.",
    technologies: ["React", "Next.js", "Supabase", "Edge Functions", "Tailwind CSS", "WebSocket"],
    tags: ["React", "Supabase", "Edge Functions", "WebSockets", "TypeScript"],
    imagePath: "/Image/blockex.png",
    image: "/Image/blockex.png",
    logo: "/Image/company/blockex-logo.png",
    icon: "/Image/company/blockex-logo.png",
    githubLink: "https://github.com/leonardegbaaibon/blockex-trade",
    githubUrl: "https://github.com/leonardegbaaibon/blockex-trade",
    liveLink: "https://blockex.trade",
    liveUrl: "https://blockex.trade",
    isPrivate: false,
    highlights: ["$70k+ monthly settlement", "10k+ txns/month", "99.9% uptime"],
    keyFeatures: [
      "Processed $70,000+ in monthly transaction volume at 99.9% uptime.",
      "Refactored WebSocket broadcasts reducing client memory footprint by 68%.",
      "Integrated multi-asset wallet management cutting fraud attempts by 40%."
    ]
  },
  {
    id: "cryptolens",
    name: "CryptoLens AI Suite",
    title: "CryptoLens AI Suite",
    category: "Web",
    company: "Blockspace Technologies",
    stage: "Production",
    role: "Frontend Developer",
    year: "2025",
    complexityScore: 89,
    complexityRank: "High Complexity",
    isLive: true,
    description: "AI-assisted cryptocurrency intelligence suite providing predictive market trends, portfolio health analytics, and automated threshold alerts.",
    problemFraming: "Visualizing high-frequency market price feeds alongside AI-generated sentiment scores with instant chart reactivity.",
    technologies: ["React", "Supabase", "Tailwind CSS", "Chart.js", "WebSocket"],
    tags: ["React", "Supabase", "Chart.js", "AI Analysis", "WebSocket"],
    imagePath: "/Image/crytolensBlockex.png",
    image: "/Image/crytolensBlockex.png",
    logo: "/Image/company/blockex-logo.png",
    icon: "/Image/company/blockex-logo.png",
    githubLink: "https://github.com/leonardegbaaibon/cryptolens",
    githubUrl: "https://github.com/leonardegbaaibon/cryptolens",
    liveLink: "https://cryptolens.blockex.trade/",
    liveUrl: "https://cryptolens.blockex.trade/",
    isPrivate: false,
    highlights: ["AI market forecasts", "WebSocket price ticks", "Portfolio health scoring"],
    keyFeatures: [
      "Real-time WebSocket price ticks with live interactive chart rendering.",
      "AI-driven portfolio risk scoring and automated notification triggers."
    ]
  },
  {
    id: "itspaydai",
    name: "PayDai Commission Engine",
    title: "PayDai Commission Engine",
    category: "Web",
    company: "ItsPaydai",
    stage: "Completed",
    role: "Software Developer",
    year: "2023",
    complexityScore: 88,
    complexityRank: "High Complexity",
    isLive: true,
    description: "Automated sales commission management platform with instant Stripe and PayPal payout automation, reducing payment processing time by 75%.",
    problemFraming: "Automating multi-tier sales commission reconciliation and direct batch payouts with full ledger auditability.",
    technologies: ["React", "TypeScript", "Redux", "Stripe API", "PayPal API", "WebSockets"],
    tags: ["React", "TypeScript", "Stripe API", "PayPal API", "Redux"],
    imagePath: "/Image/itspaydai.png",
    image: "/Image/itspaydai.png",
    logo: "/Image/company/itspaydai-logo.png",
    icon: "/Image/company/itspaydai-logo.png",
    githubLink: "https://github.com/leonardegbaaibon/paydai",
    githubUrl: "https://github.com/leonardegbaaibon/paydai",
    liveLink: "https://itspaydai.com",
    liveUrl: "https://itspaydai.com",
    isPrivate: true,
    highlights: ["75% faster payout execution", "Real-time alerts", "Stripe & PayPal API"],
    keyFeatures: [
      "Built sales commission calculation and automated Stripe/PayPal disbursements.",
      "Real-time payout status tracking with WebSocket notifications."
    ]
  },
  {
    id: "proptibaank",
    name: "Proptibaank Staking",
    title: "Proptibaank Staking",
    category: "Mobile",
    company: "MO Group",
    stage: "Completed",
    role: "Software Developer",
    year: "2022",
    complexityScore: 86,
    complexityRank: "Medium-High Complexity",
    isLive: true,
    description: "Cross-platform fractional real-estate investment app in React and React Native, improving engagement by 30% and cutting bundle size by 40% via Vite.",
    problemFraming: "Designing an intuitive onboarding and fractional property investment flow while migrating the web build pipeline to Vite.",
    technologies: ["React", "React Native", "Expo", "Redux", "Vite"],
    tags: ["React Native", "React", "Redux", "Vite", "Fintech"],
    imagePath: "/Image/proptibaank.png",
    image: "/Image/proptibaank.png",
    logo: "/Image/Mogroup.png",
    icon: "/Image/Mogroup.png",
    liveLink: "https://proptibaank.com",
    liveUrl: "https://proptibaank.com",
    isPrivate: true,
    highlights: ["Fractional real estate", "40% smaller bundle", "+30% user engagement"],
    keyFeatures: [
      "Engineered fractional property investment modules in React and React Native.",
      "Cut bundle size by 40% by migrating the build to Vite."
    ]
  },
  {
    id: "gumshoe",
    name: "Gumshoe Insurtech Telematics",
    title: "Gumshoe Insurtech Telematics",
    category: "Mobile",
    company: "Tsaron Technologies",
    stage: "Completed",
    role: "Mobile Engineer",
    year: "2023-2024",
    complexityScore: 93,
    complexityRank: "High Complexity",
    isLive: false,
    description: "Insurtech and automotive telematics platform powering acoustic driver distraction detection, accident reconstruction, and automated insurance subrogation claims processing.",
    problemFraming: "Processing real-time acoustic sensor streams on mobile devices to detect driver phone distraction and produce tamper-evident telematics ledgers for insurance claims subrogation with 60% fewer false positives.",
    technologies: ["Kotlin", "Android Native", "Redux", "Digital Signal Processing", "Telematics"],
    tags: ["Kotlin", "Android Native", "Insurtech", "Telematics", "Acoustic AI", "Subrogation"],
    imagePath: "/Image/gumshoe.png",
    image: "/Image/gumshoe.png",
    logo: "/Image/gumshoe.png",
    icon: "/Image/gumshoe.png",
    githubLink: "https://github.com/leonardegbaaibon",
    githubUrl: "https://github.com/leonardegbaaibon",
    liveLink: "https://www.tsaron.com",
    liveUrl: "https://www.tsaron.com",
    isPrivate: true,
    highlights: ["60% fewer false alarms", "Acoustic distraction AI", "Insurance subrogation claims"],
    keyFeatures: [
      "Built native Kotlin Android acoustic detection engine to detect driver distraction and phone usage while driving.",
      "Engineered automated insurance subrogation pipeline converting telemetry impacts into verifiable claims reports.",
      "Optimized DSP signal processing pipeline reducing false-positive safety alerts by 60%."
    ]
  },
  {
    id: "loveletter",
    name: "Loveletter Crash Subrogation",
    title: "Loveletter Crash Subrogation",
    category: "Web",
    company: "Tsaron Technologies",
    stage: "Completed",
    role: "Mobile Engineer",
    year: "2024",
    complexityScore: 84,
    complexityRank: "Medium-High Complexity",
    isLive: false,
    description: "CCTV-based crash subrogation web tool built at Tsaron Technologies for reviewing collision video evidence and preparing structured insurance claims packets.",
    problemFraming: "Synchronizing multi-angle CCTV collision feeds with telematics timelines for rapid insurance subrogation review.",
    technologies: ["React", "Tailwind CSS", "TypeScript", "Video Telemetry"],
    tags: ["React", "Tailwind CSS", "Insurtech", "Subrogation"],
    imagePath: "/Image/loveletter.png",
    image: "/Image/loveletter.png",
    logo: "/Image/gumshoe.png",
    icon: "/Image/gumshoe.png",
    liveLink: "https://www.tsaron.com",
    liveUrl: "https://www.tsaron.com",
    isPrivate: true,
    highlights: ["CCTV crash analysis", "Subrogation claims", "Evidence timeline"],
    keyFeatures: [
      "Delivered CCTV-based crash subrogation web tool for incident frame review.",
      "Structured claim verification workflows for insurance adjusters."
    ]
  },
  {
    id: "blackbox",
    name: "Blackbox Fleet Management",
    title: "Blackbox Fleet Management",
    category: "Web",
    company: "Tsaron Technologies",
    stage: "Completed",
    role: "Mobile Engineer",
    year: "2024",
    complexityScore: 83,
    complexityRank: "Medium-High Complexity",
    isLive: false,
    description: "Vue.js fleet management system built at Tsaron Technologies for tracking fleet telemetry, vehicle health, and driver safety events.",
    problemFraming: "Rendering real-time fleet status, trip logs, and safety alerts across large commercial vehicle rosters.",
    technologies: ["Vue.js", "Tailwind CSS", "Redux", "RESTful APIs"],
    tags: ["Vue.js", "Tailwind CSS", "Fleet Management", "Telematics"],
    logo: "/Image/gumshoe.png",
    icon: "/Image/gumshoe.png",
    liveLink: "https://www.tsaron.com",
    liveUrl: "https://www.tsaron.com",
    isPrivate: true,
    highlights: ["Fleet telemetry", "Vue.js dashboard", "Driver safety events"],
    keyFeatures: [
      "Delivered Vue.js fleet management system for real-time vehicle and safety monitoring.",
      "Built responsive operational views for fleet dispatchers."
    ]
  },
  {
    id: "moonlight",
    name: "Moonlight Android TV",
    title: "Moonlight Android TV",
    category: "Mobile",
    company: "MO Group",
    stage: "Completed",
    role: "Software Developer",
    year: "2022",
    complexityScore: 82,
    complexityRank: "Medium-High Complexity",
    isLive: false,
    description: "Android TV entertainment application built using Jetpack Compose and ExoPlayer for smooth lean-back media browsing and playback.",
    problemFraming: "Designing D-pad focus navigation and low-latency adaptive video playback for 10-foot Android TV screens.",
    technologies: ["Kotlin", "Jetpack Compose", "ExoPlayer", "Android Native"],
    tags: ["Kotlin", "Jetpack Compose", "ExoPlayer", "Android TV"],
    liveLink: "https://proptibaank.com",
    liveUrl: "https://proptibaank.com",
    isPrivate: true,
    highlights: ["Jetpack Compose TV UI", "ExoPlayer streaming", "Lean-back navigation"],
    keyFeatures: [
      "Built Android TV entertainment interface with Jetpack Compose for 10-foot D-pad navigation.",
      "Integrated ExoPlayer for adaptive lean-back media streaming."
    ]
  },
  {
    id: "kabu",
    name: "Kabu Chauffeur & Dispatch",
    title: "Kabu Chauffeur & Dispatch",
    category: "Mobile",
    company: "Incenvia",
    stage: "In Review (App Store & Play Store)",
    role: "Lead Mobile Engineer",
    year: "2026",
    complexityScore: 95,
    complexityRank: "Ultra High Complexity",
    isLive: false,
    description: "Premium on-demand chauffeur and luxury vehicle rental marketplace for Lagos, equipped with live GPS tracking, vehicle tier selection, and verified driver dispatch.",
    problemFraming: "Building background geofencing and live location streaming that maintains high GPS precision without rapidly draining passenger and driver device batteries.",
    technologies: ["React Native", "TypeScript", "Redux", "Google Maps API", "SQLite"],
    tags: ["React Native", "TypeScript", "Google Maps", "Redux", "SQLite Sync"],
    imagePath: "/Image/project/kabu-splash.png",
    image: "/Image/project/kabu-splash.png",
    logo: "/Image/company/kabu-logo.png",
    icon: "/Image/company/kabu-logo.png",
    liveLink: "https://incenvia.com",
    liveUrl: "https://incenvia.com",
    githubLink: "https://github.com/leonardegbaaibon",
    githubUrl: "https://github.com/leonardegbaaibon",
    isPrivate: true,
    highlights: ["Live trip tracking", "Driver dispatch engine", "Multi-tier vehicle selection"],
    keyFeatures: [
      "Engineered driver dispatch with sub-second coordinate streaming.",
      "Optimized background location tracking reducing battery consumption by 42%.",
      "Created offline-first ride state reconciliation with SQLite."
    ]
  },
  {
    id: "buildsure",
    name: "Buildsure Proptech",
    title: "Buildsure Proptech",
    category: "Mobile",
    company: "Baye Capital",
    stage: "Active Development",
    role: "Mobile Systems Engineer",
    year: "2026",
    complexityScore: 92,
    complexityRank: "High Complexity",
    isLive: false,
    description: "African proptech platform creating verified connections between landlords, agents, and tenants, featuring automated contract generation, property listings, and viewing scheduling.",
    problemFraming: "Automating legal contract generation and property verification workflows on mobile devices with instant offline review.",
    technologies: ["React Native", "TypeScript", "Redux", "Tailwind CSS"],
    tags: ["React Native", "TypeScript", "Proptech", "Redux", "Tailwind CSS"],
    imagePath: "/Image/project/buildsure-preview.png",
    image: "/Image/project/buildsure-preview.png",
    logo: "/Image/project/buildsure-icon.png",
    icon: "/Image/project/buildsure-icon.png",
    liveLink: "https://bayecapital.com",
    liveUrl: "https://bayecapital.com",
    githubLink: "https://github.com/leonardegbaaibon",
    githubUrl: "https://github.com/leonardegbaaibon",
    isPrivate: true,
    highlights: ["Automated custom contracts", "Viewing booking calendar", "Interactive property maps"],
    keyFeatures: [
      "Architected property listings, dynamic search filters, and scheduling flows.",
      "Integrated secure buyer-agent communication channels with real-time updates."
    ]
  },
  {
    id: "powerplay",
    name: "Powerplay Smart Electrotech",
    title: "Powerplay Smart Electrotech",
    category: "Mobile",
    company: "Powerplay Electrotech",
    stage: "Active Development",
    role: "IoT Mobile Engineer",
    year: "2025",
    complexityScore: 87,
    complexityRank: "Medium-High Complexity",
    isLive: false,
    description: "Smart hardware and electrotech mobile solution designed for monitoring, scheduling, and controlling household light units, smart switches, and energy consumption.",
    problemFraming: "Communicating with low-energy BLE and WiFi hardware peripherals with zero pairing lag and accurate power analytics.",
    technologies: ["React Native", "IoT / BLE", "TypeScript", "Tailwind CSS"],
    tags: ["React Native", "BLE / IoT", "TypeScript", "Hardware Telemetry"],
    imagePath: "/Image/company/powerplay-logo.png",
    image: "/Image/company/powerplay-logo.png",
    logo: "/Image/project/powerplay-icon.png",
    icon: "/Image/project/powerplay-icon.png",
    liveLink: "https://myportfolio-one-dusky.vercel.app",
    liveUrl: "https://myportfolio-one-dusky.vercel.app",
    isPrivate: true,
    highlights: ["Household lighting control", "IoT unit scheduling", "Real-time energy telemetry"],
    keyFeatures: [
      "Engineered BLE unit pairing and remote household lighting schedule automations.",
      "Real-time power consumption telemetry visualization."
    ]
  },
  {
    id: "empirestar",
    name: "Empirestar Global Audition",
    title: "Empirestar Global Audition",
    category: "Mobile",
    company: "Empirestar",
    stage: "In Review (App Store & Play Store)",
    role: "Mobile Developer",
    year: "2025",
    complexityScore: 85,
    complexityRank: "Medium-High Complexity",
    isLive: false,
    description: "Global talent hub and audition streaming application creating an interactive stage for aspiring performers and creators to broadcast and audition worldwide.",
    problemFraming: "Delivering stable live video broadcasting and low-latency talent voting across diverse network conditions.",
    technologies: ["React Native", "TypeScript", "Redux", "Live Streaming"],
    tags: ["React Native", "TypeScript", "Live Streaming", "Redux"],
    imagePath: "/Image/project/empirestar-preview.jpg",
    image: "/Image/project/empirestar-preview.jpg",
    logo: "/Image/project/empirestar-icon.png",
    icon: "/Image/project/empirestar-icon.png",
    liveLink: "https://empirestar.org/",
    liveUrl: "https://empirestar.org/",
    isPrivate: false,
    highlights: ["Live audition streaming", "Talent voting engine", "Creator portfolios"],
    keyFeatures: [
      "Shipped live audition streaming and community voting engine.",
      "Optimized media pipeline for low-latency creator video transcoding."
    ]
  }
];

export const recommendations = [
  {
    text: "Leonard is a mobile and frontend maestro who effortlessly transforms ambitious product specs into fast, resilient, and scalable applications. His attention to UX micro-details and architecture is world-class.",
    author: "Elvis Udoh",
    role: "Engineering Lead",
    image: "/Image/Elvis.jpg",
    linkedin: "https://www.linkedin.com/in/elvis-udoh/"
  },
  {
    text: "A creative powerhouse across both web and mobile engineering. Leonard consistently delivers innovative solutions blending sleek aesthetics with robust backend integration. His fintech and blockchain builds have been stellar.",
    author: "Opeyemi Abiodun",
    role: "Senior Fullstack Engineer",
    image: "/Image/Opedev.jpg",
    linkedin: "https://www.linkedin.com/in/opeyemi-abiodun-aa327920a/"
  },
  {
    text: "Leonard's expertise in React Native, Kotlin, and modern UI engineering is top-tier. He has an exceptional ability to tackle complex technical performance problems while maintaining a laser focus on user delight.",
    author: "Oluwafemi Ogunnote",
    role: "Mobile Solutions Architect",
    image: "/Image/femi.jpg",
    linkedin: "https://www.linkedin.com/in/oluwafemi-ogunnote-76207a151/"
  },
];

export const teachingExperience = {
  title: "Mentorship & Developer Advocacy",
  tagline: "Sharing real-world engineering practices with aspiring and growing developers.",
  description: "Passionate about demystifying mobile development, reactive web architectures, and design systems through high-yield tutorials, code reviews, and one-on-one sessions.",
  courses: [
    {
      name: "React Native & Mobile Architecture",
      topics: ["State Management (Redux Toolkit)", "Native Modules & Expo", "App Store / Play Store Deployment", "Performance & Battery Optimization"],
      level: "Intermediate to Advanced"
    },
    {
      name: "Modern Frontend & Web Performance",
      topics: ["React 18 & Next.js App Router", "Tailwind CSS Design Systems", "TypeScript Best Practices", "Real-Time WebSockets"],
      level: "Beginner to Advanced"
    },
    {
      name: "Product Design to Code",
      topics: ["Figma to React/React Native", "Micro-Interactions (Framer Motion)", "Accessible UI Patterns", "Design Tokens"],
      level: "All Levels"
    }
  ],
  methodology: [
    "Production-grade code examples and architecture patterns",
    "Real-world debugging, profiling, and crash triage",
    "Hands-on portfolio building and code review sessions",
    "Career and interview prep for global remote tech roles"
  ],
  contact: {
    email: "legbaaibon@gmail.com",
    scheduling: "https://calendly.com/legbaaibon"
  }
};

export const contactInfo = {
  email: "legbaaibon@gmail.com",
  phone: "08101433965",
  github: "https://github.com/leonardegbaaibon",
  linkedin: "https://www.linkedin.com/in/leonard-egbaaibon/",
  youtube: "https://www.youtube.com/@yor-dev",
  scheduling: "https://calendly.com/legbaaibon",
  livePortfolio: "https://leo.egbaaibon.com"
};