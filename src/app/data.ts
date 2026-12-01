
// Edit this file to update your portfolio content.

export interface SkillGroup {
  title: string;
  icon: string;
  items: string[];
  learning?: string[];
  plain?: boolean;
}

export interface Job {
  role: string;
  company: string;
  period: string;
  tags: string[];
  points: string[];
}

export interface Study {
  title: string;
  school: string;
  period: string;
}

export interface Cert {
  name: string;
  issuer?: string;
  date?: string;
  id?: string;
  status?: string;
}

export interface CertGroup {
  title: string;
  items: Cert[];
}

export const profile = {
  name: "Firdaus Samad",
  title: "Senior Angular Developer | Front-End Engineer",
  tagline: "Building scalable enterprise web applications with Angular.",
  location: "Bandar Country Homes, Rawang, Malaysia",
  phone: "+6012-9565630",
  email: "mfirdausabdsamad@gmail.com",
  linkedin: "",
  github: "",
  resumeUrl: "",
};

// Main technologies displayed in the hero section.
export const heroTech: string[] = [
  "Angular",
  "AngularJS",
  "TypeScript",
  "JavaScript ES6+",
  "HTML5",
  "CSS3 / SCSS",
  "Liferay DXP",
  "React",
  "Bootstrap",
  "Tailwind CSS",
  "Tricentis Tosca",
  "Git / CI/CD",
];

export const stats = [
  { value: "11+", label: "years of web development experience" },
  { value: "7+", label: "enterprise client organisations" },
  { value: "2", label: "modern full-stack applications built" },
];

export const summary =
  "Senior Front-End Developer with 11 years of experience designing, developing and maintaining responsive enterprise web applications. Strong professional experience in Angular, AngularJS, TypeScript, JavaScript, HTML5, CSS3 and SCSS, with extensive experience in Liferay enterprise CMS platforms. Experienced in developing and maintaining Angular-based interfaces, implementing reusable UI components, translating Figma and Adobe XD designs into production-ready applications, debugging front-end issues and collaborating with backend developers on API integration. Contributed to enterprise solutions for financial institutions, government organisations and international clients including Bank Negara Malaysia, PayNet, Canon Singapore, Allianz and Energy Market Company Singapore. Also have hands-on experience building React and Node.js full-stack applications, alongside automated web testing using Tricentis Tosca.";

export const skillGroups: SkillGroup[] = [
  {
    title: "Angular & Front-End Development",
    icon: "bi-code-slash",
    items: [
      "Angular",
      "AngularJS",
      "TypeScript",
      "JavaScript ES6+",
      "HTML5",
      "CSS3",
      "SCSS",
      "Component-based Development",
      "Responsive Web Design",
      "DOM Manipulation",
      "jQuery",
      "Bootstrap",
      "React",
    ],
  },
  {
    title: "UI Development & Integration",
    icon: "bi-window",
    items: [
      "Figma to HTML",
      "Adobe XD to HTML",
      "Reusable UI Components",
      "API Integration",
      "REST API Concepts",
      "Cross-browser Compatibility",
      "UI Debugging",
      "Front-End Troubleshooting",
    ],
  },
  {
    title: "Enterprise CMS & Platforms",
    icon: "bi-layers",
    items: [
      "Liferay 6.x / 7.x",
      "Liferay DXP",
      "Liferay CE / EE",
      "Magnolia CMS",
      "WordPress",
      "Valamis LMS",
      "Plesk",
    ],
  },
  {
    title: "Back-End & Database",
    icon: "bi-server",
    items: [
      "Node.js",
      "Express.js",
      "PostgreSQL",
      "Neon Database",
      "JWT Authentication",
      "Python (Basic)",
    ],
  },
  {
    title: "Testing & Quality Assurance",
    icon: "bi-bug",
    items: [
      "Tricentis Tosca",
      "Web Test Automation",
      "Test Case Design",
      "Functional Testing",
      "Regression Testing",
      "Static Testing",
      "Manual Testing",
      "UAT",
      "Defect Reporting",
      "Apache JMeter",
    ],
  },
  {
    title: "Version Control & DevOps",
    icon: "bi-git",
    items: [
      "Git",
      "GitHub",
      "GitLab",
      "GitHub Actions",
      "CI/CD Workflows",
      "Vercel",
      "Render",
      "Docker Fundamentals",
    ],
  },
  {
    title: "Professional Skills",
    icon: "bi-people",
    items: [
      "Enterprise Application Development",
      "Cross-functional Collaboration",
      "Requirements Analysis",
      "Technical Problem-solving",
      "Stakeholder Communication",
      "SDLC",
      "Agile Development",
    ],
    plain: true,
  },
];

export const experience: Job[] = [
  {
    role: "Senior Front-End Developer",
    company: "Cxrus Solutions, Malaysia",
    period: "Sep 2019 – Nov 2026",
    tags: [
      "Angular",
      "AngularJS",
      "TypeScript",
      "JavaScript",
      "SCSS",
      "Liferay DXP",
      "Magnolia CMS",
    ],
    points: [
      "Designed, developed and maintained enterprise front-end applications, corporate websites, portals and microsites using HTML5, CSS3, JavaScript, TypeScript, Angular and AngularJS.",
      "Implemented responsive user interfaces and reusable front-end components based on Figma and Adobe XD design specifications.",
      "Worked with Angular and AngularJS applications to enhance existing components, resolve UI issues, debug front-end behaviour and maintain application functionality.",
      "Collaborated with backend developers on application integration, API connectivity, data presentation and front-end enhancements following backend implementation.",
      "Developed and maintained enterprise websites and microsites using Liferay DXP, including Bank Negara Malaysia corporate website, Anti-Money Laundering and Islamic Finance microsites.",
      "Contributed to Energy Market Company Singapore projects using Liferay DXP and AngularJS, including PowerSelect SG and EMC Internal Portal.",
      "Delivered enterprise front-end solutions for PayNet Newsletter Portal, Canon Singapore, SGInnovate, Certis Singapore, Allianz Cancer Portal and Allianz Insurance Portal.",
      "Developed the Lee Kuan Yew School of Public Policy Alumni Portal using HTML, CSS and JavaScript.",
      "Maintained the Cxrus Solutions corporate website using Magnolia CMS.",
      "Created and executed automated web test cases using Tricentis Tosca and prepared test documentation and UAT materials for the EMC portal revamp.",
      "Worked with backend developers, QA teams and stakeholders throughout the SDLC, including requirements clarification, defect resolution, regression verification and release validation.",
    ],
  },
  {
    role: "Web Developer",
    company: "Skali, Kuala Lumpur",
    period: "Aug 2017 – Sep 2019",
    tags: [
      "Liferay 6.2 EE",
      "Liferay 7.0",
      "Liferay 7.1",
      "HTML",
      "CSS",
      "JavaScript",
      "WordPress",
    ],
    points: [
      "Developed enterprise front-end implementations and custom Liferay themes for corporate websites and business portals.",
      "Implemented responsive page layouts, navigation components, UI elements and front-end customisations.",
      "Developed SKALI corporate website using Liferay 6.2 EE.",
      "Worked on RinggitWise by Financial Education Network using Liferay 7.0.",
      "Contributed to Board of Engineers Malaysia portal using Liferay 6.2 EE.",
      "Developed Bursa Malaysia Business Continuity Management portal using Liferay 7.1.",
      "Performed front-end troubleshooting, browser compatibility checks and functional verification before releases.",
    ],
  },
  {
    role: "Front-End Developer",
    company: "Digital Pinnacle Sdn Bhd, Bangsar",
    period: "Aug 2016 – Aug 2017",
    tags: [
      "HTML5",
      "CSS3",
      "JavaScript",
      "Responsive UI",
    ],
    points: [
      "Designed and implemented interactive web interfaces using HTML, CSS and JavaScript.",
      "Developed front-end scripts and interactive functionality to improve website usability and user experience.",
      "Built and validated website features for Etiqa.com.my, Superkids.my, Aibay and a Vehicle Tracking System.",
    ],
  },
  {
    role: "System Analyst and Developer",
    company: "Skali, Kuala Lumpur",
    period: "Feb 2015 – Aug 2016",
    tags: [
      "Liferay 6.0 CE",
      "Liferay 6.2 CE/EE",
      "Valamis",
      "System Analysis",
    ],
    points: [
      "Developed enterprise and government portals using Liferay, including SKALI.net, SUK Pahang, Perbadanan Labuan and Royal Selangor Golf Club.",
      "Developed P1 Learning Management System using Liferay 6.2 EE and Valamis.",
      "Worked as System Analyst for the SPAD Licensing Board system, supporting system requirements and development activities.",
    ],
  },
];

export const education: Study[] = [
  {
    title: "Bachelor of Science, Computer Software Development",
    school: "Universiti Sultan Zainal Abidin (UniSZA)",
    period: "2011 – 2015",
  },
  {
    title: "Diploma in Electronic Computer Engineering",
    school: "Politeknik Sultan Azlan Shah",
    period: "2008 – 2011",
  },
];

export const certGroups: CertGroup[] = [
  {
    title: "Testing & Quality Assurance",
    items: [
      {
        name: "Tricentis Tosca Fundamentals – Automating Web Application Testing (AS1)",
        issuer: "Tricentis",
        date: "2025",
      },
      {
        name: "Software Testing Fundamentals for ISTQB Exams Prep",
        issuer: "Board Infinity",
        date: "2026",
        id: "5QEY53J6HYCX",
      },
      {
        name: "Essential Testing Techniques in Software Development",
        issuer: "Board Infinity",
        date: "2026",
        id: "UWWFD3AXKKPM",
      },
      {
        name: "Fundamentals of Static Testing",
        issuer: "Board Infinity",
        date: "2026",
        id: "CBUM42NYMS3P",
      },
      {
        name: "Performance Testing with JMeter for Absolute Beginners",
        issuer: "Coursera",
        date: "2026",
        id: "ULGMEJ683D9Q",
      },
    ],
  },
  {
    title: "AI & Emerging Technologies",
    items: [
      {
        name: "Google AI Professional Certificate",
        issuer: "Google",
        date: "Dec 2026",
      },
      {
        name: "AI Fluency: Framework and Foundations",
        issuer: "Anthropic – Claude Academy",
        date: "Nov 2026",
      },
      {
        name: "Copilot Studio",
        issuer: "Coursera",
        date: "2026",
        id: "93LGMAJDCVDL",
      },
    ],
  },
  {
    title: "Programming & Development",
    items: [
      {
        name: "JavaScript Programming Essentials",
        issuer: "IBM",
        date: "Nov 2026",
      },
      {
        name: "Crash Course on Python",
        issuer: "Google",
        date: "2026",
        id: "KJL4ZNCYJYRP",
      },
      {
        name: "JavaScript Algorithms and Data Structures",
      },
      {
        name: "Responsive Web Design",
      },
      {
        name: "Docker Essentials: A Developer Introduction",
      },
      {
        name: "GitLab Solutions Architect Core Verified Associate",
        issuer: "GitLab",
      },
      {
        name: "GitLab Partner Foundations",
        issuer: "GitLab",
      },
      {
        name: "Magnolia for Front-End Developer",
      },
    ],
  },
  {
    title: "Business Analysis & Data",
    items: [
      {
        name: "Introduction to Business Analysis",
        issuer: "IBM",
        date: "2026",
        id: "J5IAK26ADMA7",
      },
      {
        name: "Understanding Digital Transformation",
        issuer: "MyDIGITAL Corporation",
        date: "2026",
        id: "MKKGRHG8LGBA",
      },
      {
        name: "Power BI for Beginners: Interactive Dashboard Fundamentals",
        issuer: "Coursera",
        date: "2026",
        id: "R5TM56GK009E",
      },
    ],
  },
  {
    title: "Systems & Professional Development",
    items: [
      {
        name: "Plesk Obsidian Professional Certification (OBS-2-PRO-EXAM)",
        issuer: "Plesk",
        date: "2025 – Valid until May 2027",
      },
      {
        name: "Infosys Foundation (Java, RDBMS, C Language and Operating Systems)",
        issuer: "Infosys",
      },
      {
        name: "Certiport Internet and Computing Core",
        issuer: "Certiport",
      },
      {
        name: "Certificate of Internet Protocol Association (CIPA)",
      },
      {
        name: "Proficiency in Enterprise Communication",
      },
    ],
  },
  {
    title: "Currently In Progress",
    items: [
      {
        name: "IBM Business Analyst Professional Certificate",
        issuer: "IBM",
        status: "in-progress",
      },
    ],
  },
];
