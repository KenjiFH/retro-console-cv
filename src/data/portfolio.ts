import coverApexiel from "@/assets/work-apexiel.jpg";
import coverUw from "@/assets/work-uw.jpg";
import coverSps from "@/assets/work-sps.jpg";
import rxDemo from "@/assets/rx-demo.mp4.asset.json";
import rxPoster from "@/assets/rx-poster.jpg.asset.json";
import rxMockup from "@/assets/rx-mockup.png.asset.json";
import rxSlide1 from "@/assets/rx-slide-1.jpg.asset.json";
import rxSlide2 from "@/assets/rx-slide-2.jpg.asset.json";
import rxSlide3 from "@/assets/rx-slide-3.jpg.asset.json";
import rxSlide4 from "@/assets/rx-slide-4.jpg.asset.json";
import rxSlide5 from "@/assets/rx-slide-5.jpg.asset.json";
import rxSlide6 from "@/assets/rx-slide-6.jpg.asset.json";
import rxSlide7 from "@/assets/rx-slide-7.jpg.asset.json";
import rxSlide8 from "@/assets/rx-slide-8.jpg.asset.json";
import rxSlide9 from "@/assets/rx-slide-9.jpg.asset.json";

export type Achievement = {
  name: string;
  desc: string;
  points: number;
  unlocked: boolean;
};

export type MediaItem = {
  src: string;
  caption: string;
};

export type GameCard = {
  cover: string;
  publisher: string;
  released: string;
  players: string;
  rating: number;
  gamerscore: { earned: number; total: number };
  achievements: Achievement[];
  trailer?: { src: string; poster: string; label: string };
  media?: MediaItem[];
};


export type Course = {
  code: string;
  title: string;
  summary: string;
  lang?: string;
};

export type Study = {
  degree: string;
  minor: string;
  school: string;
  gpa: string;
  graduation: string;
  courses: Course[];
};

export type SkillBadge = {
  id: string;
  name: string;
  desc: string;
  points: number;
  unlocked: boolean;
  group: string;
  /** simple-icons slug rendered from cdn.simpleicons.org */
  iconSlug: string;
};

export type Tile = {
  id: string;
  icon: string;
  title: string;
  subtitle: string;
  meta?: string;
  blurb: string;
  bullets: string[];
  tags?: string[];
  link?: { label: string; href: string };
  game?: GameCard;
  study?: Study;
  skills?: SkillBadge[];
};


export type Category = {
  id: string;
  label: string;
  tiles: Tile[];
};

export const categories: Category[] = [
  {
    id: "about",
    label: "About Me",
    tiles: [
      {
        id: "overview",
        icon: "User",
        title: "Kenji Fahselt",
        subtitle: "Technical Product Manager · Builder",
        blurb:
          "I work where product management meets engineering: user research to validate the problem, prototypes to prove feasibility, and shipped systems that hold up in production.",
        bullets: [
          "Ships MVPs on aggressive timelines — 8 weeks from concept to launch",
          "Comfortable presenting technical findings to executives and NASA sponsors",
          "Upskills fast: SwiftUI in 2 weeks, ROS2 in 2 weeks",
          "Based in Seattle, WA · Kenjif3@uw.edu",
        ],
        tags: ["Product", "Cloud", "iOS", "Research"],
      },
      {
        id: "education",
        icon: "GraduationCap",
        title: "Education",
        subtitle: "University of Washington Bothell",
        blurb:
          "Applied Computing student in Computing and Software Systems, focused on the seam between product strategy and shipped software.",
        bullets: [
          "Data structures & algorithm analysis implemented in C++ (CSS 342/343)",
          "Software engineering lifecycle, QA, verification & testing (CSS 360)",
          "Requirements capture, UML and system design for stakeholders (CSS 370)",
          "Team leadership, decision-making and product/business strategy (CSS 350/371)",
        ],
        tags: ["B.S. Applied Computing", "Minor: Data Science", "GPA 3.6", "2027"],
        study: {
          degree: "B.S., Applied Computing — Computing and Software Systems",
          minor: "Minor in Data Science",
          school: "University of Washington Bothell",
          gpa: "3.6",
          graduation: "\u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0March 2025",
          courses: [
            {
              code: "CSS 342",
              title: "Data Structures, Algorithms & Discrete Math I",
              summary:
                "Algorithm analysis, abstract data types and core data structures built with object-oriented programming.",
              lang: "C++",
            },
            {
              code: "CSS 343",
              title: "Data Structures, Algorithms & Discrete Math II",
              summary:
                "Trees, heaps, priority queues, graphs and hash tables; design patterns, regular expressions and language modeling.",
              lang: "C++",
            },
            {
              code: "CSS 350",
              title: "Management Principles for Computing Professionals",
              summary:
                "Team software project covering leadership, communication and decision-making in engineering teams.",
            },
            {
              code: "CSS 360",
              title: "Software Engineering",
              summary:
                "Lifecycle models, requirements specification, quality assurance, verification, testing and project planning.",
            },
            {
              code: "CSS 370",
              title: "Analysis and Design",
              summary:
                "Data, process and object modeling with UML use cases, class and sequence diagrams to communicate design.",
            },
            {
              code: "CSS 371",
              title: "The Business of Technology",
              summary:
                "Product marketing strategy, customer/management communication and the ethics of shipping technology.",
            },
          ],
        },
      },
      {
        id: "skills",
        icon: "Wrench",
        title: "Skills",
        subtitle: "Engineering & Delivery Toolkit",
        blurb:
          "A hands-on toolkit spanning delivery process, cloud AI platforms, and software engineering.",
        bullets: [
          "Product & Delivery: Agile/Scrum, Jira, Figma, Miro, Trello, Git, Xcode",
          "AI, Data & Cloud: Azure OpenAI, Azure AI Foundry, App Service, LangChain, LangSmith, RAG, Vector DBs, ETL, PyTorch",
          "Languages: Python, Swift (SwiftUI), SQL, Java, C++, React, JavaScript, HTML/CSS",
        ],
        tags: ["Azure", "SwiftUI", "Python"],
        skills: [
          { id: "python-patron", iconSlug: "python", name: "Python Patron", desc: "Shipped production Python for data pipelines, ETL and ML tooling.", points: 50, unlocked: true, group: "Languages" },
          { id: "swift-striker", iconSlug: "swift", name: "Swift Striker", desc: "Built SwiftUI apps with MapKit and Charts from concept to demo.", points: 50, unlocked: true, group: "Languages" },
          { id: "query-crafter", iconSlug: "postgresql", name: "Query Crafter", desc: "Modeled and queried relational data with SQL for analytics work.", points: 30, unlocked: true, group: "Languages" },
          { id: "pointer-pilot", iconSlug: "cplusplus", name: "Pointer Pilot", desc: "Implemented data structures and algorithms in C++ (CSS 342/343).", points: 40, unlocked: true, group: "Languages" },
          { id: "java-journeyman", iconSlug: "openjdk", name: "Java Journeyman", desc: "Object-oriented coursework and projects delivered in Java.", points: 30, unlocked: true, group: "Languages" },
          { id: "component-composer", iconSlug: "react", name: "Component Composer", desc: "Built React interfaces with TypeScript, HTML and CSS.", points: 30, unlocked: true, group: "Languages" },
          { id: "azure-architect", iconSlug: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/azure/azure-original.svg", name: "Azure Architect", desc: "Deployed Azure OpenAI, AI Foundry and App Service workloads.", points: 60, unlocked: true, group: "AI, Data & Cloud" },
          { id: "chain-reaction", iconSlug: "langchain", name: "Chain Reaction", desc: "Orchestrated LLM apps with LangChain and traced them in LangSmith.", points: 50, unlocked: true, group: "AI, Data & Cloud" },
          { id: "retrieval-ranger", iconSlug: "qdrant", name: "Retrieval Ranger", desc: "Designed RAG pipelines backed by vector databases.", points: 50, unlocked: true, group: "AI, Data & Cloud" },
          { id: "tensor-tamer", iconSlug: "pytorch", name: "Tensor Tamer", desc: "Trained and evaluated PyTorch models for object detection.", points: 60, unlocked: true, group: "AI, Data & Cloud" },
          { id: "pipeline-plumber", iconSlug: "apacheairflow", name: "Pipeline Plumber", desc: "Built ETL flows that turned raw telemetry into usable metrics.", points: 40, unlocked: true, group: "AI, Data & Cloud" },
          { id: "sprint-sergeant", iconSlug: "jira", name: "Sprint Sergeant", desc: "Ran Agile/Scrum ceremonies and sprint planning in Jira.", points: 50, unlocked: true, group: "Product & Delivery" },
          { id: "figma-forger", iconSlug: "figma", name: "Figma Forger", desc: "Prototyped flows and mockups in Figma and Miro.", points: 30, unlocked: true, group: "Product & Delivery" },
          { id: "merge-master", iconSlug: "git", name: "Merge Master", desc: "Managed branching, reviews and releases with Git.", points: 30, unlocked: true, group: "Product & Delivery" },
          { id: "xcode-explorer", iconSlug: "xcode", name: "Xcode Explorer", desc: "Shipped and profiled iOS builds through Xcode.", points: 30, unlocked: true, group: "Product & Delivery" },
          { id: "kubernetes-cadet", iconSlug: "kubernetes", name: "Kubernetes Cadet", desc: "Run a containerized service on an orchestrated cluster.", points: 70, unlocked: false, group: "AI, Data & Cloud" },
          { id: "rust-rookie", iconSlug: "rust", name: "Rust Rookie", desc: "Ship a systems-level project written in Rust.", points: 70, unlocked: false, group: "Languages" },
          { id: "pm-prodigy", iconSlug: "notion", name: "PM Prodigy", desc: "Lead a full product from discovery to public launch.", points: 100, unlocked: false, group: "Product & Delivery" },
        ],
      },
      {
        id: "certifications",
        icon: "Award",
        title: "Certifications",
        subtitle: "Microsoft Certified: Azure AI Fundamentals",
        blurb:
          "Formal credentials and ongoing learning that back the work I ship.",
        bullets: [
          "Microsoft Certified: Azure AI Fundamentals",
          "Agile/Scrum delivery practice",
          "Continuous upskilling in cloud AI, mobile, and systems engineering",
        ],
        tags: ["Azure AI Fundamentals"],
        skills: [
          { id: "cert-azure-ai-900", iconSlug: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/azure/azure-original.svg", name: "Azure AI Fundamentals", desc: "Microsoft Certified: AI-900 — core AI, ML and Azure AI service concepts.", points: 100, unlocked: true, group: "Earned" },
          { id: "cert-scrum-practice", iconSlug: "jira", name: "Agile Practitioner", desc: "Hands-on Agile/Scrum delivery: sprint planning, standups and backlog grooming.", points: 50, unlocked: true, group: "Earned" },
          { id: "cert-git-flow", iconSlug: "git", name: "Version Control Pro", desc: "Branching strategy, code review and release management with Git.", points: 30, unlocked: true, group: "Earned" },
          { id: "cert-azure-ai-102", iconSlug: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/azure/azure-original.svg", name: "Azure AI Engineer", desc: "AI-102 — build and deploy AI solutions on Azure. In progress.", points: 150, unlocked: false, group: "In Progress" },
          { id: "cert-aws-cp", iconSlug: "amazonwebservices", name: "AWS Cloud Practitioner", desc: "Foundational AWS cloud concepts, services and pricing.", points: 100, unlocked: false, group: "In Progress" },
          { id: "cert-psm", iconSlug: "scrumalliance", name: "Professional Scrum Master", desc: "Formal PSM I credential for Scrum framework mastery.", points: 120, unlocked: false, group: "In Progress" },
        ],
      },
    ],
  },
  {
    id: "work",
    label: "Work Experience",
    tiles: [
      {
        id: "apexiel",
        icon: "Briefcase",
        title: "Apexiel Inc.",
        subtitle: "Technical Product Manager Intern (iOS Focus)",
        meta: "June 2025 – December 2026 · Seattle, WA",
        blurb:
          "Led end-to-end product management for a first-to-market motorsport data analysis app, balancing executive priorities against engineering tradeoffs.",
        bullets: [
          "Shipped an MVP in 8 weeks, unlocking a new product line for the startup",
          "Owned sprint planning and weekly Agile standups using Jira and Git, translating product decisions into requirements and user stories",
          "Delivered strategy decks and go/no-go recommendations directly to the CEO",
          "Built and demoed SwiftUI proofs of concept iteratively for executive review",
          "Implemented Haversine algorithms to normalize raw GPS data into distance-based metrics feeding MapKit and SwiftUI Charts",
        ],
        tags: ["SwiftUI", "Jira", "Agile", "MapKit"],
        game: {
          cover: coverApexiel,
          publisher: "Apexiel Inc.",
          released: "June 2025",
          players: "1 PM · 4 engineers",
          rating: 5,
          gamerscore: { earned: 850, total: 1000 },
          achievements: [
            { name: "Eight Week Sprint", desc: "Shipped the MVP in 8 weeks, unlocking a new product line.", points: 250, unlocked: true },
            { name: "Executive Briefing", desc: "Delivered go/no-go strategy decks straight to the CEO.", points: 150, unlocked: true },
            { name: "Great Circle", desc: "Implemented Haversine normalization for raw GPS telemetry.", points: 200, unlocked: true },
            { name: "Chart Topper", desc: "Wired MapKit routes into a SwiftUI Charts engine.", points: 250, unlocked: true },
            { name: "App Store Launch", desc: "Take the tracker to public release.", points: 150, unlocked: false },
          ],
          trailer: {
            src: rxDemo.url,
            poster: rxPoster.url,
            label: "RX Telemetry — MVP demo",
          },
          media: [
            { src: rxMockup.url, caption: "Flow mockup — session, lap record & comparison screens" },
            { src: rxSlide1.url, caption: "Final report — title" },
            { src: rxSlide2.url, caption: "Final report — slide 2" },
            { src: rxSlide3.url, caption: "Final report — slide 3" },
            { src: rxSlide4.url, caption: "Final report — slide 4" },
            { src: rxSlide5.url, caption: "Final report — slide 5" },
            { src: rxSlide6.url, caption: "Final report — slide 6" },
            { src: rxSlide7.url, caption: "Final report — slide 7" },
            { src: rxSlide8.url, caption: "Final report — slide 8" },
            { src: rxSlide9.url, caption: "Final report — slide 9" },
          ],

        },
      },
      {
        id: "uw-research",
        icon: "FlaskConical",
        title: "University of Washington",
        subtitle: "Undergraduate Research Assistant",
        meta: "March 2025 – June 2025 · Bothell, WA",
        blurb:
          "Computer vision and autonomous navigation research presented to NASA engineering sponsors.",
        bullets: [
          "Presented a PyTorch + Intel RealSense D435i object detection proof of concept to NASA sponsors, securing buy-in for an autonomous vehicle initiative",
          "Served as the interface between Mechanical, Electrical, and Software teams",
          "Built a digital twin simulation that cut testing costs by $2,500 and accelerated the timeline by two weeks",
          "Upskilled in ROS2 in 2 weeks — XML launch/parameter files, AMCL and Nav2 for SLAM navigation",
        ],
        tags: ["PyTorch", "ROS2", "SLAM", "RealSense"],
        game: {
          cover: coverUw,
          publisher: "University of Washington · NASA sponsored",
          released: "March 2025",
          players: "Cross-functional team of 12",
          rating: 4,
          gamerscore: { earned: 650, total: 1000 },
          achievements: [
            { name: "Sponsor Buy-In", desc: "Presented a detection PoC to NASA engineers and secured go-ahead.", points: 250, unlocked: true },
            { name: "Digital Twin", desc: "Cut testing costs by $2,500 with a simulation rig.", points: 200, unlocked: true },
            { name: "ROS2 Speedrun", desc: "Learned ROS2 launch, AMCL and Nav2 in two weeks.", points: 200, unlocked: true },
            { name: "Full Autonomy", desc: "Complete an untethered outdoor navigation run.", points: 350, unlocked: false },
          ],
        },
      },
      {
        id: "sps",
        icon: "HeartHandshake",
        title: "Seattle Public Schools × Avanade",
        subtitle: "Pro Bono Technical Product Manager · NextGen Scholars",
        meta: "June 2026 · Seattle, WA",
        blurb:
          "Cold-outreach initiated engagement replacing paper-based kindergarten assessment workflows with a low-code canvas app.",
        bullets: [
          "Conducted on-site workflow shadowing and user research to surface a validated problem statement before any architecture decisions",
          "Owned the end-to-end lifecycle of a Power Apps canvas application across 2 classrooms, projected to save 2+ hours weekly",
          "Architected a zero-net-new-cost stack while maintaining FERPA compliance inside the SPS M365 trust boundary",
        ],
        tags: ["Power Apps", "FERPA", "User Research"],
        game: {
          cover: coverSps,
          publisher: "Seattle Public Schools × Avanade",
          released: "June 2026",
          players: "1 PM · 2 classrooms",
          rating: 4.5,
          gamerscore: { earned: 700, total: 1000 },
          achievements: [
            { name: "Cold Open", desc: "Initiated the engagement through cold outreach.", points: 150, unlocked: true },
            { name: "Field Study", desc: "Shadowed on-site workflows before writing a line of spec.", points: 200, unlocked: true },
            { name: "Zero Net-New Cost", desc: "Architected inside the existing M365 trust boundary.", points: 250, unlocked: true },
            { name: "FERPA Clean", desc: "Shipped a compliant assessment workflow.", points: 100, unlocked: true },
            { name: "District Rollout", desc: "Scale the app beyond the pilot classrooms.", points: 300, unlocked: false },
          ],
        },
      },
    ],
  },
  {
    id: "projects",
    label: "Projects",

    tiles: [
      {
        id: "compliance-agent",
        icon: "Bot",
        title: "B2B Vendor Contract Compliance Agent",
        subtitle: "Agentic document intelligence on Azure",
        meta: "Azure OpenAI · LangSmith · Slack API",
        blurb:
          "An end-to-end agentic workflow that ingests vendor contracts, structures them, and flags compliance risk where the team already works.",
        bullets: [
          "Ingests contracts through Azure AI Document Intelligence and transforms them into structured JSON for downstream risk analysis",
          "Prompt-engineered stateless Azure OpenAI pipeline flags compliance risks while minimizing data retention risk",
          "LangSmith for observability, token monitoring, and hallucination prevention",
          "REST integrations (Slack API, JSON payloads) surface findings in Slack and Jira, aligned to enterprise data governance",
        ],
        tags: ["Azure AI", "LangSmith", "RAG", "REST"],
      },
      {
        id: "etl",
        icon: "Database",
        title: "Structured Data Pipelines",
        subtitle: "ETL, vector stores, and observability",
        meta: "Python · LangChain · Vector DBs",
        blurb:
          "The plumbing behind the agent: extraction, normalization, and retrieval that keeps model output grounded.",
        bullets: [
          "Document → JSON transformation layers with schema validation",
          "Vector database retrieval for grounded, citation-backed answers",
          "Token and latency monitoring wired into every pipeline stage",
        ],
        tags: ["Python", "LangChain", "ETL"],
      },
      {

        id: "motorsport",
        icon: "Smartphone",
        title: "Motorsport Tracker",
        subtitle: "SwiftUI telemetry & sensor data pipeline",
        meta: "Swift · MapKit · SwiftUI Charts",
        blurb:
          "A first-to-market motorsport data analysis app turning raw phone GPS into lap-quality distance and pace metrics.",
        bullets: [
          "Haversine-based transformation pipeline normalizes raw GPS into distance metrics",
          "MapKit route rendering paired with a SwiftUI Charts visualization engine",
          "Iterative proof-of-concept builds demoed for executive review before full build-out",
          "SwiftUI framework upskilling completed in under 2 weeks",
        ],
        tags: ["SwiftUI", "MapKit", "Sensors", "Charts"],
      },
      {
        id: "poc",
        icon: "Layers",
        title: "Rapid SwiftUI Prototypes",
        subtitle: "Feasibility spikes for executive review",
        meta: "Xcode · Experiment Design",
        blurb:
          "Short-cycle prototypes used to test technical feasibility and de-risk roadmap bets before committing engineering time.",
        bullets: [
          "Experiment design used to validate feasibility ahead of full build-out",
          "Demo-first culture: every decision backed by something runnable",
          "Findings translated into user stories and sprint scope",
        ],
        tags: ["Xcode", "Prototyping"],
      },
    ],
  },
  {
    id: "contact",
    label: "Contact",
    tiles: [
      {
        id: "email",
        icon: "Mail",
        title: "Get in touch",
        subtitle: "Kenjif3@uw.edu",
        meta: "Seattle, WA",
        blurb:
          "Open to technical product management and software internships and new-grad roles.",
        bullets: [
          "Email: Kenjif3@uw.edu",
          "Based in Seattle, WA",
          "LinkedIn: /in/kenjifahselt",
          "GitHub: github.com/KenjiFH",
        ],
        link: { label: "Send an email", href: "mailto:Kenjif3@uw.edu" },
      },
      {
        id: "linkedin",
        icon: "Linkedin",
        title: "LinkedIn",
        subtitle: "Professional profile",
        meta: "Connect",
        blurb: "Full work history, recommendations, and project write-ups.",
        bullets: ["Experience timeline", "Certifications", "Project highlights"],
        link: { label: "View LinkedIn", href: "https://www.linkedin.com/in/kenjifahselt" },
      },
      {
        id: "github",
        icon: "Github",
        title: "GitHub",
        subtitle: "github.com/KenjiFH",
        meta: "Code & projects",
        blurb: "Source code for the projects above — apps, pipelines, and prototypes.",
        bullets: ["Swift & SwiftUI apps", "Python data and AI pipelines", "Experiments and prototypes"],
        link: { label: "View GitHub", href: "https://github.com/KenjiFH" },
      },

    ],
  },
];
