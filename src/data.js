// ============================================================
//  ALL YOUR PORTFOLIO CONTENT LIVES IN THIS FILE.
//  To change any text on the site later, edit only this file.
// ============================================================

export const profile = {
  name: "Ch Sajid Mansoor",
  initials: "SM",
  roles: [
    "Full Stack Developer",
    "MERN Stack Developer",
    "Healthcare Software Builder",
    "MLT Student @ NIH Islamabad",
  ],
  tagline:
    "Medical Lab Technology student who builds full stack web apps, including a Laboratory Information System that runs the real lab workflow from patient order to approved PDF report.",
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
    "I know how a lab actually works, from sample receiving to result approval, and I build software for it. My core stack is MongoDB, Express, React and Node.js, and I care about security: JWT roles, encryption and rate limiting.",
  ],
  // Only real numbers here. Recruiters check.
  stats: [
    { value: "47", label: "GitHub repos" },
    { value: "155+", label: "Commits on top 2 apps" },
    { value: "6th", label: "Semester MLT" },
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
      { name: "Bootstrap", icon: "bootstrap" },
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
      { name: "Kotlin (learning)", icon: "kotlin" },
    ],
  },
  {
    group: "Security (own systems & labs)",
    items: [
      { name: "Web App Testing", icon: "shield" },
      { name: "Android APK / DEX / smali", icon: "android" },
      { name: "LAN / WAN", icon: "network" },
      { name: "TCP/IP", icon: "network" },
      { name: "NAT & Port Forwarding", icon: "network" },
    ],
  },
];

// category must be one of: "Full Stack", "Frontend", "Backend"
// Put your BEST projects first. The first 6 show by default.
// image: put a screenshot in public/projects/ and write "/projects/name.png"
//        or leave it "" and a gradient cover with the title is shown instead.
// live: leave "" if there is no live link (the button will be hidden).
export const projects = [
  {
    title: "Hospital LIMS",
    description:
      "Laboratory Information System covering the full lab workflow: patient order, batch receiving, work queue, results, versioned PDF reports and Super Admin approval before release.",
    category: "Full Stack",
    tags: ["React", "Node", "Express", "MongoDB", "JWT", "PDFKit"],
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
    image: "/projects/meri-diary.jpg",
    live: "https://used-leela-sflix-0408d7e5.cloud.mistral.run",
    code: "https://github.com/chaudharysajid007/Expense-tracker",
  },
];

// Education and journey timeline. Leave as [] to hide the section.
export const experience = [
  {
    role: "BS Medical Laboratory Technology (6th semester)",
    company: "CMLT, National Institute of Health (NIH), Islamabad",
    period: "Present",
    points: [
      "Final project: Hospital LIMS, a full lab workflow system built with the MERN stack.",
      "Combining real lab knowledge with software development.",
    ],
  },
];
