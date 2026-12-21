type ProjectLink = {
  label: string;
  href: string;
};

type Project = {
  number: string;
  slug: string;
  title: string;
  image: string;
  cardImage?: string;
  cardImageFit?: "cover" | "contain";
  imageCaption?: string;
  imageAlt?: string;
  summary: string;
  tags: string[];
  problem: string;
  approach: string;
  result: string;
  links?: ProjectLink[];
};

type Experience = {
  range: string;
  role: string;
  org: string;
  body: string;
  logo?: string;
  logoAlt?: string;
};

export const profile = {
  name: "Apurva Aggarwal",
  initials: "AA",
  title: "Apurva Aggarwal",
  eyebrow: "CS + BUSINESS @ MSU",
  location: "East Lansing, MI / Palo Alto, CA",
  summary:
    "I build data products, full-stack platforms, and applied AI tools that turn messy workflows into useful software.",
  availability:
    "Targeting new-grad roles in software engineering, data engineering, and AI engineering.",
  resume: "/documents/Apurva Aggarwal - Resume.pdf",
  social: {
    github: "https://www.github.com/apurva0510",
    linkedin: "https://www.linkedin.com/in/apurva0510/",
    instagram: "https://instagram.com/apurva_guitar",
    twitter: "https://twitter.com/apurva_0510"
  }
};

export const navLinks = [
  { href: "#about", label: "About" },
  { href: "#experience", label: "Work" },
  { href: "#projects", label: "Projects" },
  { href: "#skills", label: "Skills" },
  { href: "#contact", label: "Contact" }
];

export const about = {
  eyebrow: "About",
  title: "I turn complex workflows into software people use.",
  paragraphs: [
    "I’m a Computer Science student with a Business minor at Michigan State University, graduating in May 2027.",
    "My projects usually start with someone needing a better way to get something done. I built Argus to help my dad research the AI infrastructure market. At MSU, I’ve built platforms for the International Students Association and SpartaHack, connecting public websites with event registration, funding, and organizer workflows.",
    "Previously, I interned in Tesla’s Residential Energy team, working on data quality, a Power Apps CRM, reporting automation, and internal AI tools. Before that, I worked in technology consulting at EY on enterprise data migration and validation.",
    "I enjoy figuring out what people need, turning that into working software, and improving it through their feedback. I’m interested in data engineering, software engineering, and applied AI roles where I can keep doing that.",
    "Outside of work and school, I play guitar, lift, cycle, and spend plenty of time with games, cars, and watches."
  ]
};

export const highlights = [
  {
    value: "Data Engineering",
    label:
      "Pipelines, matching logic, validation workflows, warehouse-backed tools, and repeatable automation"
  },
  {
    value: "Analytics",
    label:
      "KPI logic, dashboarding, benchmarking, reporting systems, and decision-ready analysis"
  },
  {
    value: "AI + Software",
    label:
      "GenAI workflows, applied ML projects, backend services, APIs, and user-facing technical systems"
  },
  {
    value: "Business Context",
    label:
      "Technical work framed around operations, reliability, stakeholders, and practical usefulness"
  },
  {
    value: "Ownership",
    label:
      "Comfortable creating structure, taking over ambiguous workstreams, and driving follow-through"
  }
];

export const experience: Experience[] = [
  {
    range: "Jan 2026 - Aug 2026",
    role: "Data Analyst Intern",
    org: "Tesla",
    logo: "/logos/organizations/tesla-symbol.jpg",
    logoAlt: "Tesla logo",
    body:
      "Built an entity-resolution pipeline for a 35K-account installer network and replaced manual Excel workflows with a Power Apps CRM for 70+ Account Managers and Sales Ops users. Developed GenAI tools supporting 100+ users across 20 workflows and executive-facing solar analytics."
  },
  {
    range: "May 2025 - Aug 2025",
    role: "Technology Consulting Intern",
    org: "EY",
    logo: "/logos/organizations/ey.png",
    logoAlt: "EY logo",
    body:
      "Supported a $13M enterprise migration by validating 10K+ records, automating SQL Server checks, assisting Azure Blob Storage migration, and triaging defects in Azure DevOps."
  },
  {
    range: "May 2026 - Present",
    role: "Co-Director",
    org: "SpartaHack",
    logo: "/logos/organizations/spartahack.png",
    logoAlt: "SpartaHack logo",
    body:
      "Co-lead planning and execution for MSU's 600+ attendee student-run hackathon, overseeing Tech, Marketing, and Logistics while building the live platform for participant and organizer workflows."
  },
  {
    range: "Apr 2026 - Present",
    role: "Director of Technical Affairs",
    org: "International Students Association",
    logo: "/logos/organizations/isa.jpeg",
    logoAlt: "International Students Association logo",
    body:
      "Led ISA's Next.js and Supabase platform from planning through production release, bringing its public website, event registration, affiliate attendance, funding, and staff workflows together."
  },
  {
    range: "Aug 2024 - Dec 2024",
    role: "Data Analytics Fellow",
    org: "The Global Career Accelerator",
    logo: "/logos/organizations/global-career-accelerator.jpeg",
    logoAlt: "Global Career Accelerator logo",
    body:
      "Analyzed 30M+ engagement records, evaluated Grammy.com KPIs, designed A/B experiments, and evaluated engagement differences at 95% confidence. Built SQL/Tableau dashboards and modeled regional energy readiness for Intel-sponsored data center analysis."
  },
  {
    range: "Aug 2024 - Present",
    role: "Resident Assistant",
    org: "Michigan State University",
    logo: "/logos/organizations/msu.webp",
    logoAlt: "Michigan State University logo",
    body:
      "Support 80+ residents through conflict management, community programming, crisis response, and day-to-day community support."
  }
];

export const education: Experience[] = [
  {
    range: "Aug 2023 - Present",
    role: "B.S. Computer Science, Business Minor",
    org: "Michigan State University",
    logo: "/logos/organizations/msu.webp",
    logoAlt: "Michigan State University logo",
    body:
      "3.95 GPA, with five semesters on the Dean’s List. I study algorithms, software design, AI and machine learning, big data, cloud development, and autonomous vehicles, along with business coursework for my minor."
  },
  {
    range: "Jul 2021 - Jun 2023",
    role: "International Baccalaureate Diploma Programme",
    org: "Singapore",
    logo: "/logos/organizations/ib.png",
    logoAlt: "International Baccalaureate logo",
    body: "Higher Level subjects: Physics, Chemistry, and Mathematics: Analysis and Approaches. My Physics Extended Essay investigated how dust buildup affects solar-cell efficiency."
  }
];

export const projects: Project[] = [
  {
    number: "01",
    slug: "argus",
    title: "Argus",
    image: "/images/projects/argus-dashboard.webp",
    summary:
      "A Streamlit/PostgreSQL market intelligence platform for company scoring, valuation, catalysts, and investment thesis tracking. Its AI companion, Argus Friend Brief, turns company research into plain-language, evidence-linked briefs using local Gemma.",
    tags: [
      "Python",
      "Streamlit",
      "PostgreSQL",
      "ETL",
      "SQLAlchemy",
      "GitHub Actions"
    ],
    problem:
      "AI infrastructure research was scattered across market data, SEC filings, news, catalysts, watchlists, and investment notes, making it difficult to evaluate companies and themes consistently.",
    approach:
      "Built scheduled ingestion pipelines and a 33-table PostgreSQL data model for company research, valuation, thesis tracking, and catalyst analysis. The AI companion runs Gemma locally through Ollama, validates citation IDs against a bounded evidence catalog, and rejects invalid responses after one repair attempt.",
    result:
      "Created a research platform tracking 53 companies, used daily by my dad and refined through his feedback. It combines explainable scoring and 5-, 20-, and 60-day backtests with plain-language research briefs, supported by behavioral tests and PostgreSQL-backed CI.",
    links: [
      { label: "GitHub", href: "https://github.com/apurva0510/argus" },
      { label: "Friend Brief Demo", href: "https://argus-friend-brief.streamlit.app/" }
    ]
  },
  {
    number: "02",
    slug: "spartahack-platform",
    title: "SpartaHack Platform",
    image: "/images/projects/spartahack-platform-2026-12-02.webp",
    summary:
      "A Next.js and Convex platform for SpartaHack's student-run events, connecting participant workflows with organizer operations.",
    tags: [
      "Next.js",
      "TypeScript",
      "Convex",
      "Vercel",
      "CI/CD"
    ],
    problem:
      "A student-run hackathon designed for 600+ attendees needs more than a landing page: participants and organizers need reliable registration, scheduling, judging, check-in, communication, and administrative workflows.",
    approach:
      "Independently built participant applications, teams, project submissions, check-in, judging, and organizer workflows. Added backend event isolation, department-scoped staff permissions, and durable communication jobs with retries and duplicate-safe recovery.",
    result:
      "Published the live platform for participant registration, check-in, and organizer operations ahead of SpartaHack 12.",
    links: [{ label: "Website", href: "https://spartahack.com" }]
  },
  {
    number: "03",
    slug: "msu-isa-platform",
    title: "MSU ISA Platform",
    image: "/images/projects/msu-isa-2026-10-30.webp",
    summary:
      "A production Next.js and Supabase platform for public events, registration, affiliate operations, attendance, funding requests, and staff administration.",
    tags: [
      "Next.js",
      "TypeScript",
      "Supabase",
      "PostgreSQL",
      "CI/CD"
    ],
    problem:
      "ISA needs a more structured way to manage affiliate organizations, track participation, and handle funding request workflows.",
    approach:
      "Built public and staff workflows with server-enforced permissions, organization isolation, conflict-of-interest rules, and audit records. Tested duplicate-safe operations and automated releases and PostgreSQL migrations through CI/CD.",
    result:
      "Launched msuisa.org, bringing ISA's event registration, affiliate attendance, funding requests, and staff administration into one platform with protected access and traceable operations.",
    links: [{ label: "Website", href: "https://msuisa.org" }]
  },
  {
    number: "04",
    slug: "medical-image-classification",
    title: "Medical Image Classification",
    image: "/images/projects/medical-image-classification.webp",
    imageAlt: "Sample 28 by 28 training images grouped into Chest X-ray, Retinal scans, and Microscopy rows.",
    imageCaption: "Sample 28 × 28 training images across the three routed sources: chest X-rays, retinal scans, and microscopy.",
    summary:
      "A routed four-model PyTorch hierarchy combining a custom residual CNN router, native 28 × 28 chest CNN, and 112 × 112 ResNet-18 specialists across 320,464 training images.",
    tags: [
      "Python",
      "PyTorch",
      "ResNet-18",
      "CNN",
      "Computer Vision"
    ],
    problem:
      "Classify 320,464 training images across chest X-rays, retinal scans, and microscopy into 14 coded labels at 28 × 28 resolution, where our 10-model team ensemble projected ~23 hours on a Mac for Swin-Small specialists alone.",
    approach:
      "Built a four-model routed hierarchy: a custom residual CNN source router and native 28 × 28 chest CNN paired with ImageNet-initialized ResNet-18 retinal and microscopy specialists at 112 × 112, caching decoded PNGs once and resizing on GPU.",
    result:
      "Placed third out of 18 teams on Kaggle’s final public leaderboard with 78.31% accuracy after a 1h 44m run, ahead of our ten-model ensemble’s 78.18%."
  },
  {
    number: "05",
    slug: "traffic-aware-turtlebot",
    title: "Traffic-Aware TurtleBot",
    image: "/images/projects/turtlebot-lane-course.webp",
    cardImageFit: "contain",
    imageAlt: "TurtleBot 4 inside a green-tape lane, with a miniature stop sign and a cardboard box ahead.",
    imageCaption: "The physical test course, with two tape boundaries, a roadside stop sign, and a centered box.",
    summary: "A TurtleBot 4 follows a taped lane, holds for a stop sign, and resumes when an obstacle clears, with recorded telemetry explaining its decisions.",
    tags: [
      "ROS 2",
      "Computer Vision",
      "Python",
      "Robotics"
    ],
    problem: "Follow a narrow tape course while coordinating lane geometry, stop signs, and obstacles.",
    approach: "Combined tape segmentation, ground projection, odometry-based boundary association, pure pursuit, and a behavior supervisor.",
    result: "Completed final practice passes in both course directions with the same launch and settings."
  },
  {
    number: "06",
    slug: "spartys-boots",
    title: "Sparty's Boots",
    image: "/images/projects/spartys-boots.webp",
    summary: "A C++17/wxWidgets logic-circuit game inspired by Rocky’s Boots and rethemed with Spartan spirit. Built in a five-person team, it has players wire sensors and gates to make Sparty kick the correct products off a conveyor.",
    tags: ["C++17", "wxWidgets", "Object-Oriented Design", "GoogleTest", "CMake"],
    problem: "Turn digital logic into a playable puzzle: detect products on a conveyor, combine their properties through a circuit, and trigger Sparty's kick at the right moment.",
    approach: "Implemented view integration, virtual coordinates, pin wiring, SR and D flip-flops, and circuit-editing tools. Helped coordinate six sprints through task scoping, shared-file ownership, design updates, and peer review in a five-person team.",
    result: "Completed and submitted eight playable levels with the team, including two team-created levels. Final checks included Windows animation and a clean-checkout build; the November 2 test run reported 88 passing tests.",
    links: [{ label: "Gameplay Video", href: "https://youtu.be/gOyZ8aiECxw" }]
  },
];

// Retain published stories when they leave the featured lineup.
export const archivedProjects: Project[] = [
  {
    number: "07",
    slug: "canadian-experience-machine",
    "title": "Canadian Experience",
    "image": "/images/projects/canadian-experience.webp",
    "imageAlt": "Canadian Experience desktop editor showing Harold, Sparty holding a Spartan flag, two SpartySnow 1000 machines, and the animation timeline below.",
    "imageCaption": "Canadian Experience: Harold, Sparty with the MSU flag, and both SpartySnow 1000 machines sharing the timeline.",
    "summary": "A C++17 and wxWidgets animation studio integrated with two pulley-driven snow machines for a 30-second scene.",
    "tags": [
      "C++17",
      "wxWidgets",
      "Animation",
      "Object-Oriented Design"
    ],
    "problem": "Build an interactive 2D character animation studio and integrate two independent mechanical snow-machine simulations without tightly coupling the two C++ libraries.",
    "approach": "Implemented Observer-synced views, hierarchical rotated transforms, linear keyframe tweening, and drawable adapters across a narrow machine interface with deterministic backward seeking and XML persistence.",
    "result": "Completed the 30-second Yellow Snow Surprise animation across 40 keyframe times with 50 passing tests across both libraries.",
    "links": [{ "label": "Animation Video", "href": "https://youtu.be/52TREg6TCmo" }]
  },
  {
    number: "08",
    slug: "farmx",
    title: "FarmX - Sustainable Agriculture",
    image: "/images/projects/farmx-mhacks-2024.webp",
    cardImage: "/images/projects/farmx.webp",
    imageCaption: "Celebrating FarmX’s Best Sustainability Track win at MHacks 2024.",
    imageAlt: "Two FarmX team members holding the Sustainability Winner prize at MHacks 2024.",
    summary:
      "An MHacks-winning Streamlit platform for optimal nitrogen prediction, crop yield projection, and farmer-facing soil resources.",
    tags: [
      "Python",
      "scikit-learn",
      "Random Forest",
      "Streamlit",
      "Pandas",
      "NumPy"
    ],
    problem:
      "Farmers need more personalized guidance around soil health, fertilizer use, and crop selection, especially when fertilizer costs and overuse create practical and environmental tradeoffs.",
    approach:
      "Worked on the Streamlit frontend and ML models, using crop and soil datasets with temperature, humidity, pH, rainfall, crop weight, moisture, crop type, and harvested area features.",
    result:
      "Won Best Sustainability Track at MHacks 2024 with a 24-hour prototype for nitrogen recommendations, crop yield comparison, and farmer resource access.",
    links: [
      { label: "Demo", href: "https://farmxneo.streamlit.app" },
      { label: "GitHub", href: "https://github.com/apurva0510/FarmX" },
      { label: "Devpost", href: "https://devpost.com/software/farmx-zpw0yq" }
    ]
  },
  {
    number: "09",
    slug: "micro-foods-market",
    title: "Micro Foods Market",
    image: "/images/projects/micro-foods-architecture.webp",
    summary:
      "A Dockerized Flask microservices backend for a food marketplace, with REST APIs, JWT authentication, SQLite, and service orchestration.",
    tags: [
      "Python",
      "Flask",
      "SQLite",
      "Docker",
      "REST APIs",
      "JWT"
    ],
    problem:
      "A distributed marketplace backend needs clear service boundaries for authentication, orders, search, logging, and product management.",
    approach:
      "Built 5 Flask microservices with REST endpoints, JWT-based authentication, SQLite persistence, Docker Compose networking, and separated transaction workflows.",
    result:
      "Created a cloud-deployment-ready backend foundation that strengthened service orchestration, authentication, and reusable architecture patterns.",
    links: [{ label: "GitHub", href: "https://github.com/apurva0510/MicroFoodMarket" }]
  },
  {
    "number": "10",
    "slug": "intel-sustainability",
    "title": "Intel Sustainability Analysis",
    "image": "/images/projects/intel-energy-analysis.webp",
    "imageAlt": "Tableau workbook showing energy generated by source across 2022, with region and period filters.",
    "imageCaption": "Energy generated by source across 2022, explored in my Tableau workbook.",
    "summary": "A Tableau analysis comparing regional electricity generation, demand, and renewable supply for a data center location recommendation.",
    "tags": [
        "Tableau",
        "Energy Data",
        "Data Visualization"
    ],
    "problem": "Compare regional energy availability and sustainability for a potential data center.",
    "approach": "Analyzed net production, supply and demand, generation sources, and time-based patterns in Tableau.",
    "result": "Recommended the Northwest based on the supplied energy data and its combination of surplus and renewable generation."
},
  {
    "number": "11",
    "slug": "grammy-web-analytics",
    "title": "Grammy.com Web Analytics",
    "image": "/images/projects/grammy-web-analytics.webp",
    "imageAlt": "Recording Academy Grammy Awards web analytics project overview.",
    "imageCaption": "The Recording Academy project brief: evaluating the split between Grammy.com and RecordingAcademy.com.",
    "summary": "An Excel analysis of visitor behavior, engagement metrics, and mobile traffic after the Recording Academy split its websites.",
    "tags": [
        "Excel",
        "PivotTables",
        "XLOOKUP",
        "Web Analytics"
    ],
    "problem": "Assess whether Grammy.com and RecordingAcademy.com should remain separate websites.",
    "approach": "Compared pages per session, bounce rate, duration, ceremony traffic, and device share using the supplied workbook.",
    "result": "Recommended keeping the sites separate while acknowledging mixed session-duration results and the limits of a before-and-after comparison."
},

  {
    "number": "12",
    "slug": "airplane-rush",
    "title": "Airplane Rush",
    "image": "/images/projects/airplane-rush.webp",
    "imageAlt": "Airplane Rush landing page with crew name and room-code controls.",
    "imageCaption": "Airplane Rush: create a flight or join your friends with a room code.",
    "summary": "A cooperative cabin-service game for 2–6 players, with shared flights, expanding airplane layouts, and persistent crew progression.",
    "tags": [
        "React",
        "TypeScript",
        "Cloudflare",
        "D1",
        "Multiplayer"
    ],
    "problem": "Make a browser game that friends can join from separate devices, understand quickly, and play cooperatively.",
    "approach": "Directed the game concept, movement and tray interactions, round pacing, cabin progression, and cosmetic rewards, with coding assistance for implementation.",
    "result": "Published a playable room-code multiplayer game with server-managed flight state, persistent rewards, and global scores.",
    "links": [
        {
            "label": "Play",
            "href": "https://airplane-rush.apurva0510.chatgpt.site"
        },
        {
            "label": "GitHub",
            "href": "https://github.com/apurva0510/airplane-rush"
        },
        {
            "label": "Challenge",
            "href": "https://app.joinhandshake.com/learn/create-a-multiplayer-game-8d7d59b5/mission_step_cms91q9ip000h21qxfce1a5f0"
        }
    ]
},
  {
    number: "13",
    slug: "celebrity-face-recognition",
    title: "Celebrity Face Recognition",
    image: "/images/projects/alexnet.webp",
    summary:
      "A PyTorch computer vision project that fine-tuned AlexNet to classify a 17-class celebrity face dataset.",
    tags: [
      "Python",
      "PyTorch",
      "AlexNet",
      "Transfer Learning",
      "Computer Vision"
    ],
    problem:
      "Image classification models need to distinguish between visually similar faces while handling variation in lighting, pose, and image quality.",
    approach:
      "Fine-tuned an AlexNet-based model using transfer learning, data augmentation, dropout regularization, k-fold cross-validation, and confusion-matrix error analysis.",
    result:
      "Achieved 57.35% classification accuracy across 17 celebrity classes, using confusion-matrix analysis to inspect errors.",
    links: [{ label: "GitHub", href: "https://github.com/apurva0510/celeb-face-rec" }]
  }
];

export const skillGroups = [
  {
    title: "Data Engineering",
    skills: [
      "Python",
      "SQL",
      "PostgreSQL",
      "SQLAlchemy",
      "ETL Pipelines",
      "Data Validation",
      "Entity Resolution",
      "GitHub Actions"
    ]
  },
  {
    title: "Analytics Engineering",
    skills: [
      "Pandas",
      "NumPy",
      "Power BI",
      "Tableau",
      "Excel",
      "KPI Design",
      "A/B Testing",
      "Reporting Systems"
    ]
  },
  {
    title: "AI + ML",
    skills: [
      "GenAI Workflows",
      "MCP",
      "Local LLMs",
      "scikit-learn",
      "PyTorch",
      "Random Forest",
      "Transfer Learning",
      "Computer Vision",
      "Model Evaluation"
    ]
  },
  {
    title: "Software + Cloud",
    skills: [
      "TypeScript / JavaScript",
      "Next.js",
      "React",
      "Supabase",
      "Convex",
      "Server-side Authorization",
      "C/C++",
      "Azure",
      "Docker",
      "REST APIs",
      "Flask",
      "CI/CD",
      "Git"
    ]
  }
];
