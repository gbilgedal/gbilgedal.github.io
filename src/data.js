export const profile = {
  name: "G. Bilge Dal",
  role: "cyber security engineer, foss enthusiast.",
  location: "based in istanbul, turkey.",
  tagline: "the universe believes in encryption",
  email: "gbilgedal@gmail.com",
  github: "https://github.com/gbilgedal/",
  linkedin: "https://www.linkedin.com/in/gbilge/",
  resume: `${import.meta.env.BASE_URL}resume.pdf`,
};

export const rotating = [
  "security engineer",
  "threat hunter",
  "incident responder",
  "cti practitioner",
  "foss enthusiast",
];

export const about = [
  "Hey there - I am Bilge. I work as a Security Engineer at Trendyol, mostly in the quiet hours of alerts: detection, response, and hunting across hybrid cloud and on-prem. Curiosity about how systems work beneath the surface is still the thing that pulls me in.",
  "Before this I spent years in threat intelligence at PRODAFT - HUMINT and OSINT, client-facing research, writing for both operators and executives. Earlier still: malware analysis at Prisma CSI, reverse engineering, unpacking, and the long apprenticeship of CTFs.",
  "I care about cryptography (including the post-quantum kind), cloud security, Linux internals, and communities that teach in the open. I still build things with my hands when I can - robots, sensors, YARA pipelines. The line on this site is not decoration: the universe believes in encryption.",
];

export const experience = [
  {
    org: "Trendyol Group",
    place: "Istanbul",
    title: "Security Engineer",
    dates: "02/2024 - present",
    note: "Associate Security Engineer until 07/2025, then Security Engineer.",
    points: [
      "Detection and response across hybrid cloud and on-premises environments.",
      "Investigate alerts with Splunk, SOAR, CrowdStrike Falcon, Vectra, and cloud-native logs - correlating sources to confirm and scope incidents.",
      "Proactive threat hunting on endpoint, network, and cloud telemetry, mapping findings to MITRE ATT&CK to close detection gaps.",
    ],
  },
  {
    org: "PRODAFT",
    place: "Istanbul",
    title: "Threat Intelligence Analyst",
    dates: "08/2021 - 01/2024",
    points: [
      "Proactive threat intelligence through HUMINT and OSINT, surfacing threats before they were widely exploited.",
      "Primary point of contact for client engagements: scoping intelligence requirements and coordinating research.",
      "Wrote and briefed research for technical practitioners and executive stakeholders.",
    ],
  },
  {
    org: "Prisma CSI",
    place: "Istanbul",
    title: "Malware Analysis Intern",
    dates: "02/2021 - 08/2021",
    points: [
      "Static and dynamic analysis, Windows internals, malware network traffic, unpacking, decryption, deobfuscation, anti-debug / anti-VM.",
      "Cyber threat intelligence research on existing APT groups.",
    ],
  },
];

export const homeProjects = [
  { name: "Tardiff - YARA rule generator", to: "/projects" },
  { name: "Cycloduck - wide-range depth camera", to: "/projects" },
  { name: "SULJAK - suicide prevention platform", to: "/projects" },
  { name: "Peer-to-peer energy trading (smart contracts)", to: "/projects" },
];

export const homeWriting = [
  {
    name: "P2P energy trading with price forecasting",
    to: "/blogposts",
  },
  {
    name: "Information extraction from radiology reports",
    to: "/blogposts",
  },
  {
    name: "Talks: static & dynamic malware analysis",
    to: "/blogposts",
  },
];

export const projects = [
  {
    name: "Tardiff",
    award: "Malware Arena Hackathon - first place, Jul 2022",
    desc: "A YARA rule generator fed by samples and bytecode comparison, plus a campaign detector. In a two-day hackathon we designed a further-applicable pipeline and wrapped a business idea around the technical product.",
    href: "",
  },
  {
    name: "Cycloduck",
    award: "INFINIA Software Hackathon - first place, Jun 2023",
    desc: "A wide-range depth camera from a distance sensor and two servo motors on Arduino. Sensor data visualized in Python with Gaussian filtering and bilinear interpolation, with tunable sensitivity.",
    href: "https://github.com/gbilgedal/infinia-software-hackathon-depth-sensor-project",
  },
  {
    name: "SULJAK",
    award: "Re:Coded capstone",
    desc: "A web application for reaching people with suicidal tendencies - instant support and tools to improve mental state. Built with a team at Re:Coded.",
    href: "https://github.com/ReCoded-Org/istanbul-capstone-sdp/",
    live: "https://istanbul-capstone-sdp.netlify.app/",
    image: "sui-prev.png",
  },
  {
    name: "The Quick Brown Fox",
    award: "CSE1142 term project",
    desc: "A slide-the-tile road-connecting game in Java. JavaFX interface and recursive functions for level-end detection. With Gökçen Solmaz.",
    href: "https://github.com/gbilgedal/TheQuickBrownFox",
    image: "tqbf.png",
  },
  {
    name: "To Doer",
    award: "Re:Coded",
    desc: "A to-do app with Firebase, React, and Material UI - an early web project from the front-end bootcamp.",
    href: "https://github.com/gbilgedal/to-doers-0",
    image: "to-doer.png",
  },
  {
    name: "Mad Libs",
    award: "Re:Coded",
    desc: "A phrasal-template word game: players fill blanks, the story mutates. Simple, collaborative, and still a little chaotic.",
    href: "https://github.com/gbilgedal/mad-libs",
    image: "mad-libs.png",
  },
];

export const certs = [
  { name: "eCTHPv2 - Cyber Threat Hunting Professional", org: "INE Security", date: "Aug 2025" },
  { name: "eJPT - Junior Penetration Tester", org: "INE Security", date: "Jun 2025" },
  { name: "CySA+ Cybersecurity Analyst", org: "CompTIA", date: "Dec 2024" },
  { name: "Blue Team Level 1 (BTL1)", org: "Security Blue Team", date: "Aug 2024" },
  { name: "Certified Threat Intelligence Analyst", org: "EC-Council", date: "Dec 2021" },
];

export const education = [
  {
    name: "Marmara University",
    detail: "B.Sc. Computer Science and Engineering",
    dates: "2019 - 2023",
  },
  {
    name: "Re:Coded × Flatiron School",
    detail: "Front End Web Development bootcamp",
    dates: "2020",
  },
];

export const courses = [
  {
    name: "Thematic CERN School of Computing on Security (tCSC'26)",
    dates: "Sep - Nov 2026",
    detail:
      "Security architecture, IAM, and incident response for research infrastructures; SOC, forensics, and cloud/container security.",
  },
  {
    name: "Introduction to Kubernetes and Containers",
    dates: "Feb 2026",
    detail: "Mustafa Akgül Özgür Yazılım Kış Kampı - Docker, Kubernetes, observability, security fundamentals.",
  },
  {
    name: "C, Assembly, and Linux Kernel",
    dates: "Aug 2025",
    detail: "Özgür Yazılım Yaz Kampı - ELF analysis, gdb, introductory eBPF/XDP.",
  },
  {
    name: "International Cyber Security Summer School (HSD), The Hague",
    dates: "Aug 2024",
    detail:
      "Digital forensics, OT, post-quantum cryptography, NATO NCIA tabletop, CTF and cryptocurrency forensics.",
  },
];

export const writing = [
  {
    title: "A Smart Contract Project: Peer-to-Peer Energy Trading with Price Forecasting in Microgrid",
    year: "2022",
    venue:
      "World Academy of Science, Engineering and Technology, International Journal of Energy and Power Engineering",
  },
  {
    title:
      "Information Extraction from Free-Text Radiology Reports Using Named Entity Recognition and Relation Extraction",
    year: "2023",
    venue: "Marmara University, graduation thesis",
  },
];

export const skills = {
  security:
    "Cryptography, web security (OWASP), malware analysis, introductory reverse engineering (Ghidra, gdb, gef, IDA), CTI, OSINT, Volatility, Splunk, MITRE ATT&CK, Wireshark, Falcon, Vectra, SIEM/SOAR, EDR/XDR",
  cloud: "GNU/Linux, Docker, Kubernetes, Helm, YAML, PostgreSQL",
  languages: "Java, C, JavaScript, Python, Bash",
  web: "React, Node.js, Redux, HTML, CSS",
};

export const volunteer = [
  "MUFE Robotics - alumni, former maze-solver team lead.",
  "Sakarya University Cyber Security Club - talks on static and dynamic malware analysis.",
  "MACSEC - former head of inspection & cyber security committee.",
];
