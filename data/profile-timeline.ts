import { tailCachePublication } from "@/data/tailcache";
import { cv } from "./cv";

export type ProfileMilestone = {
  id: string;
  compact?: boolean;
  academic?: { dates: string; title: string; summary: string; highlights?: string[] };
  year: string;
  title: string;
  aside: string;
  highlight: string;
  chapter: string;
  paragraphs: string[];
  proof: { label: string; href: string }[];
  preview?: { src: string; alt: string; caption: string };
  secondaryPreview?: { src: string; alt: string; caption: string };
  artifact?: { src: string; alt: string; caption: string };
  secondaryArtifact?: { src: string; alt: string; caption: string };
  evidenceLabel?: string;
  tone: "yellow" | "blue" | "green" | "pink" | "lilac";
  doodle: "spark" | "brackets" | "wireless" | "route" | "clock" | "graph" | "house" | "pencil";
};

/** The short cards state what happened; their notes keep the longer story and proof. */
export const profileMilestones: ProfileMilestone[] = [
  {
    id: "recognition", year: "2013", title: "Earned school merit; attended DST INSPIRE", aside: "Curiosity got its first stamp.", chapter: "The curious years",
    highlight: "School merit and a place at the DST INSPIRE science camp.", tone: "yellow", doodle: "spark",
    preview: { src: "/profile/kv-ceremony-2014.webp", alt: "Asu Singh receiving a school recognition plaque at a Kendriya Vidyalaya ceremony in February 2014", caption: "KV ceremony · Feb 2014" },
    paragraphs: [
      "A Kendriya Vidyalaya Certificate of Merit recognised A1 grades across every subject in the 2013 CBSE secondary examination. The same year, a DST INSPIRE fellowship brought me to a science camp at Kirori Mal College, University of Delhi.",
      "The useful part was the invitation to ask how things worked. That curiosity eventually found its way into software, research, and production engineering.",
    ],
    proof: [
      { label: "School merit certificate", href: "https://drive.google.com/file/d/10PW4yXqo32Vf_mNwf2IZDXAqxivURHhW/view?usp=sharing" },
      { label: "DST INSPIRE certificate", href: "https://drive.google.com/file/d/1c_SQwB4BwVROMEjaj3iV-DW1NYgHSiUr/view?usp=sharing" },
    ],
  },
  {
    academic: {
      dates: "Aug 2016 – Sep 2020",
      title: "B.Tech in Computer Science and Engineering",
      summary: "Maharaja Agrasen Institute of Technology, Guru Gobind Singh Indraprastha University, Delhi. First Division with a CGPA of 8.25/10.",
    },
    id: "degree", year: "2016", title: "Started computer science at MAIT", aside: "The syllabus was only the beginning.", chapter: "A foundation",
    highlight: "Began a B.Tech in Computer Science and Engineering in Delhi.", tone: "blue", doodle: "brackets",
    preview: { src: "/profile/degree-illustration.svg", alt: "Illustration of a graduation cap and computer science course notes", caption: "CSE at MAIT · illustration" },
    paragraphs: [
      "At Maharaja Agrasen Institute of Technology, affiliated with GGSIPU, I began a four-year Computer Science and Engineering degree. I graduated in 2020 with an 8.25/10 CGPA.",
      "The degree gave structure to a curiosity that increasingly moved outside lectures and into building tools of my own.",
    ],
    proof: [{ label: "Check on LinkedIn", href: cv.linkedin }],
  },
  {
    id: "vide", year: "2017–18", title: "Built vIDE and Injectorist", aside: "From editor tabs to wireless packets.", chapter: "Learning by making",
    highlight: "Built an IDE and a wireless-card testing script while exploring systems.", tone: "green", doodle: "wireless",
    paragraphs: [
      "I started programming in earnest and built vIDE, a personal C++ and Python editor shaped by the quick compile-and-run loop I wanted while learning. Its public repository is still a snapshot of that early instinct to make my own tools.",
      "Injectorist was another early experiment: a Bash script that checks connected wireless cards for packet injection capability. It grew out of my exploration of networking and cybersecurity, alongside a brief spell of competitive programming.",
    ],
    artifact: { src: "/profile/vide-ide.png", alt: "Screenshot of the vIDE editor from its GitHub repository", caption: "A screenshot kept in the vIDE repository." },
    preview: { src: "/profile/vide-ide.png", alt: "vIDE editor screenshot from its GitHub repository", caption: "vIDE · editor screenshot" },
    secondaryPreview: { src: "/profile/injectorist-readme-capture.webp", alt: "Capture of the Injectorist GitHub README describing its wireless-card packet injection check", caption: "Injectorist · GitHub README/source view" },
    secondaryArtifact: { src: "/profile/injectorist-readme-capture.webp", alt: "Capture of the Injectorist GitHub README", caption: "Injectorist · public GitHub README. View the linked repository for the source." },
    proof: [
      { label: "vIDE · GitHub", href: "https://github.com/Enixes/vIDE" },
      { label: "Injectorist · GitHub", href: "https://github.com/Enixes/Injectorist" },
    ],
  },
  {
    academic: {
      dates: "Jun – Sep 2019",
      title: "Software Development Intern · Holisol Logistics",
      summary: "I built and deployed a Django app that generated daily delivery run sheets. I took it from requirements to a demo for the founder, who approved it for live use in Delhi.",
    },
    id: "holisol", year: "2019", title: "Shipped Holisol’s daily run-sheet tool", aside: "The code got a real shift.", chapter: "First production delivery",
    highlight: "Built a Django delivery tool approved for daily operations.", tone: "pink", doodle: "route",
    preview: { src: "/profile/holisol-official-logo.png", alt: "Official Holisol Logistics logo", caption: "Holisol · official logo" },
    secondaryPreview: { src: "/profile/holisol-route-illustration.svg", alt: "Illustration of a daily run sheet and delivery route", caption: "Daily run sheet · illustration" },
    paragraphs: [
      "During a software development internship at Holisol Logistics, I took a Daily Run Sheet Generator from requirements through a Django frontend to deployment. It helped plan logistics deliveries and was approved by the founder for live daily operations.",
      "It was the first time the outcome of my code depended on people using it at work, every day. That changed what delivery meant to me.",
    ],
    evidenceLabel: "Proprietary work",
    proof: [],
  },
  {
    id: "graduation", compact: true, year: "2020", title: "Graduated from MAIT", aside: "The foundation was built.", chapter: "Computer science",
    highlight: "B.Tech in Computer Science and Engineering · 8.25/10 CGPA.", tone: "blue", doodle: "brackets",
    preview: { src: "/profile/degree-illustration.svg", alt: "Illustration of a graduation cap and computer science course notes", caption: "MAIT · illustration" },
    paragraphs: [],
    proof: [{ label: "Check on LinkedIn", href: cv.linkedin }],
  },
  {
    academic: {
      dates: "Aug 2020 – present",
      title: "Senior Software Development Engineer · ION Group",
      summary: "In Noida, I develop and support XTP, a real-time back-office system for trading firms and banks.",
      highlights: [
        "I worked with traders to redesign end-of-day processing. The multithreaded Java implementation increased throughput 20× with no production incidents.",
        "My persistent off-heap cache removed inter-process calls and made supported XTP workflows up to 50× faster.",
        "I used linear regression to cut daily historical data cleanup from 5–10 hours to 30–45 minutes while banking systems stayed online.",
        "I built Alazium, a Python tool that analyses over 100 GB of logs and cut incident triage time by 30%.",
        "Automating recovery after end-of-day processing stalls cut downtime by 90% and eliminated after-hours calls for that workflow.",
        "Caching build dependencies in parallel cut build times by up to 40% and monthly AWS costs by 35%.",
      ],
    },
    id: "ion", year: "2020–now", title: "Joined ION to work on trading systems", aside: "The edge cases had a clock.", chapter: "Production systems",
    highlight: "Working on real-time trading workflows, recovery, and throughput.", tone: "lilac", doodle: "clock",
    preview: { src: "/profile/ion-official-logo.png", alt: "Official ION Group logo", caption: "ION · official logo" },
    secondaryPreview: { src: "/profile/ion-systems-illustration.svg", alt: "Illustration of event streams and live trading system metrics", caption: "Trading systems · illustration" },
    paragraphs: [
      "At ION I work on XTP, a real-time back-office trading product used by major financial firms. The work crosses Java concurrency, event-driven processing, Oracle, production incidents, and client delivery.",
      "The journey has included a 20× trade-processing throughput improvement, a 90% cut in downtime through automatic recovery, and an IONathon-winning off-heap cache. The Systems board opens up the engineering behind those results.",
    ],
    proof: [
      { label: "Explore the Systems board", href: "#work-board" },
      { label: "IONathon recognition", href: "https://lnkd.in/p/g48cHXEA" },
      { label: "Career history · LinkedIn", href: "https://linkedin.com/in/asusingh" },
    ],
    evidenceLabel: "Production metrics · proprietary work",
  },
  {
    id: "paper", year: "2021", title: "Published first-author optimisation research", aside: "The question left the notebook.", chapter: "Research",
    highlight: "A feature-selection study appeared in Cognitive Computation.", tone: "blue", doodle: "graph",
    preview: { src: "/profile/research-illustration.svg", alt: "Illustration of feature selection and an optimisation graph", caption: "Feature selection · illustration" },
    paragraphs: [
      "I developed Hybrid Social Group Optimization to improve exploration in a machine-learning feature-selection task. Paired with a support vector classifier, the published chest X-ray study reported 99.65% accuracy on its study dataset.",
      "The paper was published online in 2021 in Cognitive Computation. It taught me to be precise about what a measured result does, and does not, say.",
    ],
    proof: [{ label: "Read the published paper", href: "https://link.springer.com/article/10.1007/s12559-021-09848-3" }],
  },
  {
    academic: {
      dates: "Dec 2024 – present",
      title: "Co-founder and Technical Director · Boxy Buildcon",
      summary: "I lead home automation in Noida alongside my work at ION. I translate client requirements into system designs, work on installations, handle marketing and supervise selected projects on site.",
    },
    id: "boxy", year: "2024–now", title: "Co-founded Boxy Buildcon", aside: "The systems stepped off-screen.", chapter: "Home automation",
    highlight: "Leading technical work for home-automation projects.", tone: "green", doodle: "house",
    paragraphs: [
      "As co-founder and Technical Director for Home Automation at Boxy Buildcon, I translate client requirements into system designs, contribute hands-on technical work, and occasionally supervise on-site execution.",
      "The work keeps the same engineering question in view: does the design survive contact with the place and people it was made for?",
    ],
    preview: { src: "/profile/boxy-homepage-capture.webp", alt: "Current Boxy Group homepage with three business worlds: Interiors, Realty and Rentals", caption: "Boxy Group · current homepage" },
    artifact: { src: "/profile/boxy-homepage-capture.webp", alt: "Current Boxy Group homepage showing Interiors, Realty and Rentals", caption: "Boxy Group homepage · captured October 2026" },
    proof: [{ label: "Visit Boxy Group", href: "https://www.boxybuildcon.com/" }, { label: "Career history · LinkedIn", href: "https://linkedin.com/in/asusingh" }],
  },
  {
    id: "football", compact: true, year: "2025", title: "ION Football League · Player of the Tournament", aside: "A win off the clock.", chapter: "Life beyond work",
    highlight: "Recognised for a season on the football pitch.", tone: "green", doodle: "spark",
    preview: { src: "/profile/ion-football-2025.webp", alt: "Asu Singh receiving a football trophy on the pitch at night", caption: "ION Football League · 2025" },
    paragraphs: [], proof: [],
  },
  {
    id: "ionathon", compact: true, year: "2026", title: "Won IONathon XTP 1.0", aside: "The cache made its case.", chapter: "ION work",
    highlight: "An off-heap shared-cache idea won the XTP hackathon.", tone: "lilac", doodle: "graph",
    preview: { src: "/profile/ionathon-xtp-2026.webp", alt: "Asu Singh presenting an off-heap shared-cache design at IONathon XTP 1.0", caption: "IONathon XTP 1.0 · 2026" },
    paragraphs: [], proof: [{ label: "IONathon recognition", href: "https://lnkd.in/p/g48cHXEA" }],
  },
  {
    academic: {
      dates: "2026 – present",
      title: "Independent research · TailCache",
      summary: "Our IONathon prototype led me to study when moving data off the Java heap improves tail latency. I built a benchmark that separates time spent inside a cache operation from the full response time a scheduled request experiences.",
    },
    id: "tailcache-start", year: "2026", title: "Started TailCache", chapter: "Systems research",
    aside: "When does moving a Java cache off-heap make the slowest requests faster?",
    highlight: "I compared Caffeine and Chronicle Map on Java 21, measuring how long the same reads and writes took in each cache.",
    tone: "blue", doodle: "graph",
    paragraphs: [
      "At IONathon, my team built an off-heap cache so several programs could share one copy of a record. I wanted to know when I’d still choose off-heap storage if only one program needed the data.",
      "I built a repeatable benchmark and varied record size, memory pressure, and which keys received updates. I measured the slowest requests as well as the median to see when the choice of cache mattered.",
    ],
    proof: [
      { label: "Read the first field note", href: "/field-notes/tailcache/one-copy-per-machine" },
      { label: "Explore the benchmarks", href: "https://github.com/Enixes/TailCache" },
    ],
  },
  {
    id: "tailcache-preprint", compact: true, year: "26 Nov 2026", title: "TailCache preprint", chapter: "Systems research",
    aside: "Published on Zenodo.", highlight: tailCachePublication.nextStep,
    tone: "lilac", doodle: "pencil", paragraphs: [],
    proof: [{ label: "Read the preprint", href: tailCachePublication.preprintUrl }],
  },
  {
    id: "current", year: "Now", title: "Building a personal AI assistant", aside: "The next chapter is in pencil.", chapter: "Current projects",
    highlight: "An assistant that remembers earlier conversations.", tone: "yellow", doodle: "pencil",
    preview: { src: "/profile/current-projects-illustration.svg", alt: "Illustration of a latency chart beside an assistant conversation", caption: "Current projects · illustration" },
    paragraphs: [
      "A personal assistant project brings together asynchronous Python messaging, NVIDIA models, persistent state, Docker, and Prometheus/Grafana monitoring. It has run across more than 100 sessions with sub-two-second median response and no data loss during a 30-day continuous run.",
      "I keep returning to the same habit: make a useful thing, observe it honestly, and improve what the evidence reveals.",
    ],
    proof: [],
    evidenceLabel: "Assistant build · proprietary work",
  },
];
