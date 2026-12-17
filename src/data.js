// ============================================================
//  ALL YOUR PORTFOLIO CONTENT LIVES IN THIS FILE.
//  To change any text on the site later, edit only this file.
// ============================================================

export const profile = {
  name: "Ch Sajid Mansoor",
  initials: "SM",
  roles: [
    "MERN Stack Developer",
    "Healthcare Software Builder",
    "MLT Student @ NIH Islamabad",
  ],
  tagline:
    "I trained in a microbiology lab and I build software for labs. My final-year project, Hospital LIMS, takes a test from patient order to an approved PDF report, following the workflow of a real diagnostic lab.",
  location: "Rawalpindi, Pakistan",
  email: "chaudharysajid007@gmail.com",
  resume: "/resume.pdf", // put resume.pdf inside the public folder
  photo: "/sajid.jpg", // your photo inside the public folder
  github: "https://github.com/chaudharysajid007",
  linkedin: "https://www.linkedin.com/in/chaudharysajid007",
};

export const about = {
  text: [
    "I'm a 6th semester Medical Laboratory Technology (MLT) student at CMLT, National Institute of Health (NIH), Islamabad, and a self-taught full stack developer.",
    "I spent 15 months as a volunteer intern in NIH's Public Health Microbiology Lab, so I know how samples, results and approvals really move. I build software for that world with MongoDB, Express, React and Node.js, and I take security seriously: role-based access, encryption and rate limiting.",
  ],
  // Only real numbers here. Recruiters check.
  stats: [
    { value: "15", label: "Months of lab internship at NIH" },
    { value: "3", label: "User roles in Hospital LIMS" },
    { value: "2020", label: "Building for clients since" },
  ],
};

// "icon" must be one of: react, js, html, css, tailwind, bootstrap, node, express,
// api, jwt, mongo, mongoose, sql, pwa, vercel, cloud, git, python, kotlin
export const skills = [
  {
    group: "Frontend",
    items: [
      { name: "React (Vite)", icon: "react" },
      { name: "JavaScript", icon: "js" },
      { name: "HTML", icon: "html" },
      { name: "CSS", icon: "css" },
      { name: "Tailwind", icon: "tailwind" },
      { name: "PWA", icon: "pwa" },
    ],
  },
  {
    group: "Backend",
    items: [
      { name: "Node.js", icon: "node" },
      { name: "Express", icon: "express" },
      { name: "REST APIs", icon: "api" },
      { name: "JWT Auth", icon: "jwt" },
      { name: "Python", icon: "python" },
    ],
  },
  {
    group: "Database & Deploy",
    items: [
      { name: "MongoDB Atlas", icon: "mongo" },
      { name: "Mongoose", icon: "mongoose" },
      { name: "SQL", icon: "sql" },
      { name: "Vercel", icon: "vercel" },
      { name: "Heroku", icon: "cloud" },
      { name: "Git & GitHub", icon: "git" },
    ],
  },
  {
    group: "Security in my apps",
    items: [
      { name: "Role-based access (JWT)", icon: "jwt" },
      { name: "Password hashing", icon: "shield" },
      { name: "AES-256 encryption", icon: "shield" },
      { name: "Rate limiting", icon: "shield" },
    ],
  },
  {
    group: "Laboratory",
    items: [
      { name: "Routine culture", icon: "lab" },
      { name: "Organism ID", icon: "lab" },
      { name: "MALDI-TOF", icon: "pulse" },
      { name: "VITEK", icon: "pulse" },
    ],
  },
];

// category must be one of: "Full Stack", "Frontend", "Backend"
// Put your BEST projects first. The first 6 show by default.
// image: put a screenshot in public/projects/ and write "/projects/name.png"
//        or leave it "" and a gradient cover with the title is shown instead.
// live: leave "" if there is no live link (the button will be hidden).
// highlights: 2 to 4 short lines on the hard problems you solved (shown as a list).
export const projects = [
  {
    title: "Hospital LIMS",
    description:
      "Laboratory Information System covering the full lab workflow: patient order, batch receiving, work queue, results, versioned PDF reports and Super Admin approval before release.",
    category: "Full Stack",
    tags: ["React", "Node", "Express", "MongoDB", "JWT", "PDFKit"],
    highlights: [
      "Three roles (receptionist, technician, Super Admin) plus a protected owner account, with JWT access control",
      "Stops stale or double saves when two people work on the same result",
      "Every reject or amendment creates a new report version with an audit trail",
      "Critical values flagged, with separate normal ranges for children",
    ],
    image: "/projects/hospital-lims.jpg",
    live: "https://hospital-lims-green.vercel.app",
    code: "https://github.com/chaudharysajid007/Hospital-lims",
  },
  {
    title: "Meri Diary — Expense & Udhaar Tracker",
    description:
      "Private, offline-first PWA for diary, expenses and udhaar ledgers, with fingerprint lock, monthly PDFs and AES-256 encryption at rest.",
    category: "Full Stack",
    tags: ["Node", "Express", "MongoDB", "PWA", "Encryption"],
    highlights: [
      "Works offline and syncs when the phone is back online",
      "AES-256-GCM encryption at rest and rate-limited PIN login",
      "Type ** or ## inside a note to add an expense or udhaar entry",
    ],
    image: "/projects/meri-diary.jpg",
    // A personal one-user app, so there is no public demo. Add a link here once you host a demo copy.
    live: "",
    code: "https://github.com/chaudharysajid007/Expense-tracker",
  },
];

// Education and journey timeline. Leave as [] to hide the section.
export const experience = [
  {
    role: "Volunteer Intern, Public Health Microbiology Lab",
    company: "National Institute of Health (NIH), Islamabad",
    period: "Nov 2024 – Feb 2026",
    points: [
      "Routine cultures and organism identification with MALDI-TOF and VITEK, supervised by a microbiologist.",
      "Saw the full sample-to-report workflow that Hospital LIMS is modelled on.",
    ],
  },
  {
    role: "BS Medical Laboratory Technology (6th semester)",
    company: "CMLT, National Institute of Health (NIH), Islamabad",
    period: "Present",
    points: [
      "Final-year project: Hospital LIMS, a full lab workflow system built with the MERN stack.",
    ],
  },
  {
    role: "Freelance Web & Python Developer",
    company: "Fiverr / Online",
    period: "2020 – 2022",
    points: [
      "Built websites for clients, sold Python Telegram bots, and fixed code for other developers.",
    ],
  },
];
