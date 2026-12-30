import resumeAsset from "../assets/Rafik_Full_Stack_Resume.pdf";
export const profile = {
  // Put your photo URL here to replace the "RS" initials
  photo: "/profile.jpg", // replace public/profile.jpg with your own photo
  name: "Rafik Ahmad Shaik",
  firstName: "Rafik",
  title: "Frontend / Full-Stack Developer",
  roles: ["Frontend Engineer", "React.js Developer", "MERN Stack Developer", "Full-Stack Builder"],
  tagline:
    "I build responsive, accessible and scalable web apps with React, Redux and the MERN stack.",
  location: "Hyderabad, India",
  phone: "+91 6281798993",
  email: "rafikahmadshaik08@gmail.com",
  linkedin: "https://www.linkedin.com/in/shaik-rafik-ahmad-59aa431b7/",
  github: "https://github.com/RafikAhamad",
  resumeUrl: "Rafik_Full_Stack_Resume.pdf",
  availability: "Immediate Joiner",
  summary: [
    "Full-Stack / MERN developer with nearly 3 years of professional frontend experience specializing in React.js, JavaScript, Redux and REST API integration.",
    "I design and develop high-quality, responsive and scalable web applications, build reusable and modular UI components, and connect them cleanly to backend services. Through full-stack projects I work hands-on with Node.js, Express.js and MongoDB, and I enjoy collaborating with cross-functional teams in Agile environments.",
  ],
};
export const stats = [
  { value: 3, suffix: "", label: "Years building for the web", prefix: "~" },
  { value: 97, suffix: "%", label: "Accessibility compliance (WCAG)", prefix: "" },
  { value: 95, suffix: "%", label: "Unit test coverage with Jest", prefix: "" },
  { value: 40, suffix: "%", label: "Faster API response times", prefix: "" },
];
export const skillGroups = [
  { title: "Frontend", icon: "</>", items: ["React.js", "JavaScript", "Redux", "HTML5", "CSS3"] },
  {
    title: "APIs & Backend",
    icon: "{ }",
    items: ["Node.js", "Express.js", "REST APIs"],
  },
  { title: "Databases", icon: "DB", items: ["MongoDB", "MySQL", "SQL Server"] },
  {
    title: "Tools & Practices",
    icon: "⚙",
    items: ["Git", "Jest", "Agile / Scrum", "Accessibility (WCAG)", "Troubleshooting"],
  },
  {
    title: "Architecture",
    icon: "◫",
    items: ["Component-based design", "Modular architecture", "Data Structures & Algorithms"],
  },
];
export const marqueeSkills = [
  "React.js",
  "JavaScript",
  "Redux",
  "Node.js",
  "Express.js",
  "MongoDB",
  "MySQL",
  "REST APIs",
  "HTML5",
  "CSS3",
  "Jest",
  "Git",
  "WCAG",
  "Agile",
];
export const experience = [
  {
    role: "Career Break — Personal Startup Venture",
    company: "Self-driven",
    period: "Jan 2025 – Present",
    blocks: [
      {
        points: [
          "Explored and worked on a personal startup initiative, focused on planning, research and understanding business requirements.",
          "Sharpened full-stack skills with HTML, CSS, JavaScript, React.js, Node.js, Express.js and MongoDB.",
          "Built hands-on projects covering responsive UI, REST API integration, database management and app functionality.",
        ],
      },
    ],
  },
  {
    role: "Frontend Engineer (React.js)",
    company: "Infosys Limited",
    place: "Hyderabad",
    period: "Apr 2022 – Dec 2024",
    blocks: [
      {
        name: "Apple Store",
        points: [
          "Designed and developed responsive, scalable frontend solutions in React.js for a client-facing enterprise web app.",
          "Used Redux for centralized state management, improving data consistency and efficiency by 20%.",
          "Integrated REST APIs for seamless data exchange between frontend components and backend services.",
          "Reached 97% accessibility compliance with keyboard navigation and screen reader support, aligned with WCAG.",
          "Achieved 95% code coverage in SonarQube scans using the Jest unit testing framework.",
        ],
      },
      {
        name: "PACT",
        points: [
          "Implemented end-to-end system integration, incorporating databases like SQL Server to improve process efficiency.",
          "Applied optimization techniques that cut API response time by 40% while monitoring resources for cost savings.",
          "Led migration of on-premises services to Azure for 5+ business units with CI/CD pipelines — 30% lower infrastructure cost and 99.9% uptime over 12 months.",
          "Engineered an E2E testing framework with Selenium and Jest validating 25+ user workflows, raising release frequency by 50% with defect rates under 1%.",
        ],
      },
    ],
  },
];
export const projects = [
  {
    name: "Fast-Food",
    kind: "Full-Stack MERN · Food Delivery App",
    description:
      "A complete food ordering platform with a customer-facing app, RESTful backend and an admin panel to manage food items, categories and orders.",
    points: [
      "Responsive UI built with React.js, JavaScript, HTML5 and CSS3",
      "Node.js + Express.js APIs for app logic and data processing",
      "MongoDB for efficient data storage and management",
      "Admin panel for items, categories, orders and app data",
    ],
    stack: ["React.js", "Redux", "REST API", "CSS3", "Node.js", "Express.js", "MongoDB"],
    live: "https://fastfood-frontend.netlify.app/",
    code: "https://github.com/RafikAhamad/FastFood",
    accent: "a",
    images: [
      "/projects/FastFood/fast-food-1.jpg",
      "/projects/FastFood/fast-food-2.jpg",
      "/projects/FastFood/fast-food-3.jpg",
    ],

  },
  {
    name: "MovieCone",
    kind: "React.js · Movie Listing & Favourites",
    description:
      "A multi-page, responsive movie discovery app powered by a third-party REST API, with a personal favourites list you can curate.",
    points: [
      "Multi-page routing with React Router v6",
      "Like / dislike to manage a personalized list",
      "Third-party REST API for live movie data",
      "Reusable, accessible and extensible UI",
    ],
    stack: ["React.js", "Redux", "Context API", "React Router", "REST API", "CSS3"],
    live: "https://moviecone.netlify.app/",
    code: "https://github.com/RafikAhamad/movieClone",
    accent: "b",
    // Inside the MovieCone project object:
    images: [
      "/projects/MovieCone/moviecone-1.jpg",
      "/projects/MovieCone/moviecone-2.jpg",
      "/projects/MovieCone/moviecone-3.jpg",
    ],

  },
];
export const education = [
  {
    degree: "B.Tech, Mechanical Engineering",
    school: "Narasaraopeta Engineering College",
    score: "CGPA 6.95",
    year: "2020",
  },
  {
    degree: "Intermediate (MPC)",
    school: "Narayana Junior College",
    score: "92.5%",
    year: "2016",
  },
  { degree: "SSC", school: "Sri Chaitanya Techno School", score: "GPA 9.3", year: "2014" },
];
export const certifications = ["Infosys Certified Front End Web Developer"];
export const navLinks = [
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "education", label: "Education" },
  { id: "contact", label: "Contact" },
];
