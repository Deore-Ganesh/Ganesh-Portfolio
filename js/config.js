/**
 * ============================================================================
 * GANESH DEORE PORTFOLIO — CENTRALIZED CONFIGURATION
 * Update your personal details, verified links, resume, certificates,
 * experience, research, and achievements in this single file.
 *
 * Fields marked with placeholder text (e.g., "[Add ...]") or `verified: false`
 * are intentionally left blank so no unverified details are ever fabricated.
 * ============================================================================
 */

window.PORTFOLIO_CONFIG = {
  profile: {
    name: "Ganesh Deore",
    monogram: "GD",
    roleLine: "Software Engineering | Data Analytics | Technology Solutions",
    headline: "Building Technology. Solving Problems. Creating Impact.",
    location: "Pune, Maharashtra, India",
    photoPath: "assets/images/portrait-main-cutout.png",
    lookLeftPath: "assets/images/portrait-left-cutout.png",
    blinkPath: "",
    photoAvailable: true,
    introduction:
      "I am a Computer Engineering professional interested in building practical software solutions, working with data and solving real-world business problems. My experience across software development, data analytics and applied AI has helped me develop a problem-solving mindset and an interest in connecting technology with business outcomes."
  },

  contact: {
    email: "ganeshdeore301@gmail.com",
    emailPlaceholder: "[Add Professional Email]",
    phone: "9307568830",
    phonePlaceholder: "[Add Phone Number]",
    location: "Pune, Maharashtra, India",
    github: "https://github.com/Deore-Ganesh",
    linkedin: "https://www.linkedin.com/in/ganesh-deore-512718241/",
    linkedinLabel: "[Add LinkedIn Profile URL]",
    // Free GitHub Pages email delivery straight to ganeshdeore301@gmail.com (click Activate once on the first confirmation email).
    // You can also replace this with a Formspree endpoint URL anytime.
    formspreeEndpoint: "https://formsubmit.co/ajax/ganeshdeore301@gmail.com"
  },

  resume: {
    available: true,
    path: "assets/documents/Ganesh_Deore_Resume.pdf",
    filename: "Ganesh_Deore_Resume.pdf"
  },

  experience: [
    // Verified internships and professional experience will be added here as completed.
  ],

  research: {
    status: "Accepted — Conference Acceptance",
    statusNote: "Accepted at ICITCBT'26 (distinct from final proceedings publication).",
    conference: "ICITCBT'26",
    paperId: "307",
    topicArea: "AI Contract Intelligence & Natural Language Processing",
    title: "[Insert Exact Accepted Paper Title]",
    authors: "[Insert Verified Author List in Publication Order]",
    abstract:
      "[Insert the exact abstract from your accepted ICITCBT'26 paper PDF. This card intentionally avoids generating placeholder claims until the official manuscript is reviewed.]",
    doiUrl: "", // Add official DOI or conference proceedings URL once published
    pdfAvailable: false, // Set to true after adding paper PDF to assets/documents/
    pdfPath: "assets/documents/ICITCBT26_Paper_307.pdf",
    publicationDate: "[Add Conference / Publication Date]"
  },

  certifications: [
    {
      title: "SQL (Advanced)",
      issuer: "HackerRank",
      date: "02 Aug, 2026",
      credentialId: "5EF403A5540E",
      verifyUrl: "https://www.hackerrank.com/certificates/5ef403a5540e",
      filePath: "",
      fileType: "pdf",
      verified: true
    },
    {
      title: "Cyber Security Workshop",
      issuer: "Techfest, IIT Bombay",
      date: "Workshop",
      credentialId: "",
      verifyUrl: "",
      filePath: "",
      fileType: "pdf",
      verified: true
    },
    {
      title: "Fluxus Hackathon — Final Round Shortlist",
      issuer: "IIT Indore",
      date: "Hackathon",
      credentialId: "",
      verifyUrl: "",
      filePath: "",
      fileType: "pdf",
      verified: true
    }
  ],

  achievements: [
    {
      category: "Public Speaking & Debate",
      title: "Winner — Elocution Competition & Best Delegate (NMUN)",
      period: "2024 – 2027",
      description:
        "Recognized for research, negotiation, and public speaking. Awarded by Director Sunita Patil.",
      note: "",
      verified: true,
      icon: "mic"
    },
    {
      category: "Corporate Outreach & Leadership",
      title: "Head of Corporate Outreach — Club SAT 10 AM, SVKM's NMIMS",
      period: "2023 – 2027",
      description:
        "Led a team of 100+ members, directing corporate outreach initiatives, industry relations, and club event coordination.",
      note: "",
      verified: true,
      icon: "users"
    },
    {
      category: "Research Recognition",
      title: "Research Paper Accepted at ICITCBT'26",
      period: "Paper ID: 307",
      description:
        "Research work related to AI Contract Intelligence accepted at the ICITCBT'26 conference (acceptance status distinct from final publication).",
      note: "",
      verified: true,
      icon: "file-text"
    },
    {
      category: "Student Leadership & Documentation",
      title: "Head of Documentation — Atrangi Club",
      period: "MPSTME, NMIMS",
      description:
        "Created and maintained structured written records, reports, and club documentation.",
      note: "",
      verified: true,
      icon: "file-text"
    },
    {
      category: "Developer Community",
      title: "Event Management OC Member — Google Developer Student Clubs (GDSC)",
      period: "MPSTME, NMIMS",
      description:
        "Planned and executed technical sessions and community developer events.",
      note: "",
      verified: true,
      icon: "award"
    },
    {
      category: "Operations & Events",
      title: "Logistics Team Lead — Cultural Events",
      period: "MPSTME, NMIMS",
      description:
        "Coordinated resources, vendor logistics, and event schedules across cultural fests.",
      note: "",
      verified: true,
      icon: "users"
    }
  ],

  education: {
    degree: "B.Tech in Computer Engineering",
    institution: "SVKM's NMIMS University",
    school: "Mukesh Patel School of Technology Management & Engineering (MPSTME)",
    graduationYear: "2023 – 2027",
    location: "Shirpur, Maharashtra, India",
    priorEducation: [
      { level: "Higher Secondary Certificate (HSC)", school: "Y.M.U.M College", period: "2021 – 2022", score: "77.50%" },
      { level: "Secondary School Certificate (SSC)", school: "St. Mary English Medium High School", period: "2019 – 2020", score: "87.40%" }
    ],
    coursework: [
      "Data Structures & Algorithms",
      "Object-Oriented Programming (OOP)",
      "Database Management Systems",
      "Layered Architecture",
      "System Integration",
      "Machine Learning & NLP"
    ]
  }
};
