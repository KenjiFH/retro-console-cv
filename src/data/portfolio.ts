import coverResearch from "@/assets/work-research.jpg";
import coverApexiel from "@/assets/work-apexiel.jpg";
import coverUw from "@/assets/work-uw.jpg";
import coverSps from "@/assets/work-sps.jpg";
import coverCompliance from "@/assets/proj-compliance.jpg";
import coverResearch from "@/assets/proj-research.jpg";
import coverGreenlog from "@/assets/proj-greenlog.jpg";
import coverRx from "@/assets/proj-rx.jpg";
import rxDemo from "@/assets/rx-demo.mp4";
import rxPoster from "@/assets/rx-poster.jpg";
import rxMockup from "@/assets/rx-mockup.png";
import rxSlide1 from "@/assets/rx-slide-1.jpg";
import rxSlide2 from "@/assets/rx-slide-2.jpg";
import rxSlide3 from "@/assets/rx-slide-3.jpg";
import rxSlide4 from "@/assets/rx-slide-4.jpg";
import rxSlide5 from "@/assets/rx-slide-5.jpg";
import rxSlide6 from "@/assets/rx-slide-6.jpg";
import rxSlide7 from "@/assets/rx-slide-7.jpg";
import rxSlide8 from "@/assets/rx-slide-8.jpg";
import rxSlide9 from "@/assets/rx-slide-9.jpg";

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
        title: "Profile",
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
          degree: "Applied Computing — Computing and Software Systems",
          minor: "Minor in Data Science",
          school: "University of Washington Bothell",
          gpa: "3.6",
          graduation: "Spring 2027",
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
        id: "research-fellow",
        icon: "GraduationCap",
        title: "Undergraduate Research Fellow",
        subtitle: "UW Bothell · Mentor: Dr. Xiahua Wei",
        meta: "UW Bothell · Bothell, WA",
        blurb:
          "Research on Agentic AI governance — built an operating model governance framework and deployed a B2B agent (Azure AI Foundry, Microsoft Agent Framework) as a design science project, based on 'Agentic AI: Risks vs Opportunities' by Dr. Xiahua Wei.",
        bullets: [
          "Designed an operating model governance framework for agentic AI systems",
          "Deployed a B2B agent using Azure AI Foundry and the Microsoft Agent Framework as a design science project",
          "Grounded in 'Agentic AI: Risks vs Opportunities' by faculty mentor Dr. Xiahua Wei",
          "Awarded $1,500 in university grant funding",
          "Accepted to the INFORMS Annual Meeting 2026 — the largest management science conference in the US",
        ],
        tags: ["Agentic AI", "AI Governance", "Azure AI Foundry", "MSFT Agent Framework", "Design Science"],
        game: {
          cover: coverResearch,
          publisher: "UW Bothell",
          released: "2026",
          players: "1 researcher · 1 mentor",
          rating: 5,
          gamerscore: { earned: 1000, total: 1000 },
          achievements: [
            { name: "Grant Secured", desc: "Awarded $1,500 in university research grant funding.", points: 300, unlocked: true },
            { name: "Conference Bound", desc: "Accepted to the INFORMS Annual Meeting 2026.", points: 300, unlocked: true },
            { name: "Framework Architect", desc: "Created an operating model governance framework for agentic AI.", points: 200, unlocked: true },
            { name: "Agent Deployed", desc: "Shipped a B2B agent on Azure AI Foundry + Microsoft Agent Framework.", points: 200, unlocked: true },
          ],
        },
      },
      {
        id: "apexiel",
        icon: "Briefcase",
        title: "Apexiel Inc. SDE",
        subtitle: "Software Development Engineer Intern (iOS Focus)",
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
            src: rxDemo,
            poster: rxPoster,
            label: "RX Telemetry — MVP demo",
          },
          media: [
            { src: rxMockup, caption: "Flow mockup — session, lap record & comparison screens" },
            { src: rxSlide1, caption: "Final report — title" },
            { src: rxSlide2, caption: "Final report — slide 2" },
            { src: rxSlide3, caption: "Final report — slide 3" },
            { src: rxSlide4, caption: "Final report — slide 4" },
            { src: rxSlide5, caption: "Final report — slide 5" },
            { src: rxSlide6, caption: "Final report — slide 6" },
            { src: rxSlide7, caption: "Final report — slide 7" },
            { src: rxSlide8, caption: "Final report — slide 8" },
            { src: rxSlide9, caption: "Final report — slide 9" },
          ],

        },
      },
      {
        id: "uw-research",
        icon: "FlaskConical",
        title: "University of Washington SDE",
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
          publisher: "UW X NASA",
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
        title: "SPS X Avanade Pro bono project",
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
          players: "2 PMs · 2 classrooms",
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
        title: "Vendor Contract Compliance Agent",
        subtitle: "Slack-triggered agentic contract review",
        meta: "Azure OpenAI · Document Intelligence · Slack",
        blurb:
          "A Slack-triggered vendor contract compliance agent. Uploading a PDF contract to Slack runs OCR, RAG policy checks, and liability math; violations escalate to Slack, Trello, and Jira.",
        bullets: [
          "Azure AI Document Intelligence OCR turns uploaded contract PDFs into structured text",
          "RAG policy checks against internal policy corpus using Azure OpenAI chat + embeddings deployments",
          "Liability math computes exposure caps and flags out-of-policy clauses",
          "Slack app wired to the Events API at /slack/events, with an optional incoming webhook for alerts",
          "Violations escalate automatically into Slack threads, Trello cards, and Jira Cloud issues",
        ],
        tags: ["Azure OpenAI", "Document Intelligence", "Slack API", "Trello", "Jira", "RAG"],
        link: { label: "View on GitHub", href: "https://github.com/KenjiFH/compliance_agent_poc" },
        game: {
          cover: coverCompliance,
          publisher: "KenjiFH",
          released: "2026",
          players: "Solo build",
          rating: 4.5,
          gamerscore: { earned: 750, total: 1000 },
          achievements: [
            { name: "Paper Trail", desc: "Ran OCR over uploaded contract PDFs with Document Intelligence.", points: 200, unlocked: true },
            { name: "Policy Check", desc: "Grounded clause review in a RAG policy corpus.", points: 250, unlocked: true },
            { name: "Escalation Path", desc: "Pushed violations to Slack, Trello and Jira.", points: 200, unlocked: true },
            { name: "Liability Math", desc: "Computed exposure caps from contract terms.", points: 100, unlocked: true },
            { name: "Production Ready", desc: "Harden the agent for real enterprise rollout.", points: 250, unlocked: false },
          ],
        },
      },
      {
        id: "research-agents",
        icon: "Database",
        title: "Multi-Agent RAG Document Intelligence",
        subtitle: "Local, stateless LangGraph research agents",
        meta: "LangGraph · Docling · Ollama · LangSmith",
        blurb:
          "A local, stateless multi-agent RAG document intelligence POC. It elevates standard PDF parsing with Document Layout Analysis to preserve tables and images, uses LangGraph for deterministic agent routing, and integrates LangSmith for full-stack observability and automated evaluation.",
        bullets: [
          "IBM Docling bypasses standard OCR limits, tagging tables and visuals as isolated Markdown to prevent vector dilution",
          "Deterministic LangGraph state machine (Researcher → Synthesizer → Evaluator) replaces unpredictable autonomous agents",
          "LangChain CriteriaEvalChain grades Chain-of-Thought output with strict binary Faithfulness and Relevance scores",
          "LangSmith traces node execution and token economics, pushing programmatic feedback to the cloud dashboard",
          "Runs fully local on Ollama (Llama 3, Nomic-Embed-Text) with ChromaDB as the vector store and Streamlit as the UI",
        ],
        tags: ["LangGraph", "LangChain", "Docling", "Ollama", "ChromaDB", "LangSmith", "Streamlit"],
        link: { label: "View on GitHub", href: "https://github.com/KenjiFH/Research_agents_Poc" },
        game: {
          cover: coverResearch,
          publisher: "KenjiFH",
          released: "2026",
          players: "3 agents · 1 graph",
          rating: 4.5,
          gamerscore: { earned: 700, total: 1000 },
          achievements: [
            { name: "Layout Analyst", desc: "Preserved tables and images with IBM Docling.", points: 200, unlocked: true },
            { name: "Deterministic Router", desc: "Built a LangGraph Researcher → Synthesizer → Evaluator flow.", points: 250, unlocked: true },
            { name: "Hallucination Hunter", desc: "Scored faithfulness with CriteriaEvalChain.", points: 150, unlocked: true },
            { name: "Full Trace", desc: "Wired LangSmith observability end to end.", points: 100, unlocked: true },
            { name: "Offline Champion", desc: "Scale the local stack to a full document corpus.", points: 300, unlocked: false },
          ],
        },
      },
      {
        id: "greenlog",
        icon: "Smartphone",
        title: "greenlog",
        subtitle: "Carbon emissions tracking iOS app",
        meta: "UWB HACKS 25 · Swift · CoreMotion",
        blurb:
          "Built for UWB HACKS 25 — a carbon emissions tracking iOS app that uses CoreMotion and CoreLocation for vehicle tracking, AVFoundation for barcode scanning, and UIKit graphs for visualization.",
        bullets: [
          "CoreMotion + CoreLocation detect and log vehicle trips automatically",
          "AVFoundation barcode scanning attributes product footprints to a user's log",
          "UIKit charting visualizes emissions trends over time",
          "Shipped inside a single hackathon weekend",
        ],
        tags: ["Swift", "CoreMotion", "CoreLocation", "AVFoundation", "UIKit"],
        link: { label: "View on GitHub", href: "https://github.com/KenjiFH/UWB_STW_25" },
        game: {
          cover: coverGreenlog,
          publisher: "UWB HACKS 25",
          released: "2025",
          players: "Hackathon team",
          rating: 4,
          gamerscore: { earned: 600, total: 1000 },
          achievements: [
            { name: "Weekend Warrior", desc: "Shipped a working iOS app in one hackathon.", points: 250, unlocked: true },
            { name: "Trip Logger", desc: "Tracked vehicle trips with CoreMotion and CoreLocation.", points: 200, unlocked: true },
            { name: "Scan It", desc: "Added AVFoundation barcode scanning.", points: 150, unlocked: true },
            { name: "Carbon Neutral", desc: "Ship offset recommendations to real users.", points: 400, unlocked: false },
          ],
        },
      },
      {
        id: "rx-05",
        icon: "Layers",
        title: "RX-0.5",
        subtitle: "SwiftUI RallyCross telemetry & turn detection",
        meta: "Swift · CoreLocation · CoreMotion · MapKit",
        blurb:
          "An iOS telemetry application built with SwiftUI that captures GPS and motion data during RallyCross sessions and visualizes driving performance, including automatic turn detection and lap comparison.",
        bullets: [
          "Captures GPS position, heading, speed, accelerometer and gyroscope data as timestamped telemetry points",
          "Automatic turn detection fires when heading change rate, gyro rotation, acceleration and speed cross a confidence threshold, cutting false positives",
          "SwiftUI dashboard with real-time map rendering, color-coded lap overlays and highlighted turns",
          "Evolving toward visual lap comparison, section analysis and data-driven improvement insights",
          "MVVM architecture across CoreLocation, CoreMotion and MapKit",
        ],
        tags: ["SwiftUI", "CoreLocation", "CoreMotion", "MapKit", "MVVM"],
        link: { label: "View on GitHub", href: "https://github.com/KenjiFH/Swift_Turn_detection_Old" },
        game: {
          cover: coverRx,
          publisher: "KenjiFH",
          released: "2025",
          players: "1 driver · 1 phone",
          rating: 4.5,
          gamerscore: { earned: 650, total: 1000 },
          achievements: [
            { name: "Sensor Fusion", desc: "Fused GPS, accelerometer and gyro into one telemetry stream.", points: 200, unlocked: true },
            { name: "Apex Hunter", desc: "Detected turns using a confidence-threshold model.", points: 250, unlocked: true },
            { name: "Overlay Artist", desc: "Rendered color-coded lap overlays on MapKit.", points: 150, unlocked: true },
            { name: "Coach Mode", desc: "Deliver data-driven driving improvement insights.", points: 400, unlocked: false },
          ],
        },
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
