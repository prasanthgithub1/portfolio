export type Project = {
  slug: string;
  title: string;
  category: string;
  summary: string;
  description: string;
  technologies: string[];
  highlights: string[];
  status: string;
  featured: boolean;
  accent: string;
  liveUrl?: string;
  sourceUrl?: string;
};

export const profile = {
  name: "Hari Prasanth A",
  shortName: "Hari Prasanth",
  role: "Aspiring Java Full Stack Developer",
  email: "hariprasanth.ahp@gmail.com",
  phone: "+91 93420 43372",
  phoneHref: "+919342043372",
  location: "Theni, Tamil Nadu, India",
  college: "Jansons Institute of Technology, Coimbatore",
  degree: "B.E. Computer Science Engineering",
  cgpa: "8.1",
  linkedin: "https://www.linkedin.com/in/hariprasanth-ahp/",
  github: "",
  resume: "/resume/Hari_Prasanth_ATS_Resume.pdf",
  introduction:
    "I build scalable and user-friendly web applications using Java, Spring Boot, React.js, REST APIs, and modern database technologies.",
  about: [
    "I am an enthusiastic Computer Science Engineering student with a strong interest in software development, data structures, algorithms, and full-stack application development.",
    "My primary focus is Java Full Stack Development using Java, Spring Boot, React.js, REST APIs, JPA, Hibernate, and relational databases. I enjoy designing secure backend services and connecting them to responsive user interfaces.",
    "Along with full-stack development, I have explored artificial intelligence, machine learning, computer vision, cloud computing, data analytics, and IoT through projects, internships, certifications, and workshops.",
  ],
};

export const roleRotation = [
  "Java Developer",
  "Spring Boot Developer",
  "React Developer",
  "Full Stack Developer",
  "Problem Solver",
];

export const skills = [
  {
    name: "Backend Development",
    code: "BE",
    description: "Secure APIs, layered services, authentication, and database-driven business logic.",
    items: ["Java", "Spring Boot", "Spring Data JPA", "Hibernate", "REST APIs", "JWT", "JDBC", "MVC", "Servlet", "JSP"],
  },
  {
    name: "Frontend Development",
    code: "FE",
    description: "Responsive and accessible interfaces for modern web applications.",
    items: ["React.js", "JavaScript ES6+", "HTML5", "CSS3", "DOM", "Responsive UI"],
  },
  {
    name: "Databases",
    code: "DB",
    description: "Relational and document data modeling with practical CRUD and optimization experience.",
    items: ["MySQL", "MongoDB", "PostgreSQL", "Supabase", "Data Modeling", "Query Optimization"],
  },
  {
    name: "Cloud & Tools",
    code: "CL",
    description: "Development, API testing, version control, build tooling, and cloud fundamentals.",
    items: ["AWS EC2", "AWS S3", "AWS RDS", "Git", "GitHub", "Postman", "Swagger", "Maven", "Gradle", "GitHub Actions"],
  },
  {
    name: "AI & Computer Vision",
    code: "AI",
    description: "Applied experimentation with NLP, image processing, OCR, and predictive workflows.",
    items: ["Python", "OpenCV", "NLP", "TF-IDF", "LLM Integration", "Pandas", "NumPy", "Scikit-learn", "OCR"],
  },
  {
    name: "Core Engineering",
    code: "CS",
    description: "Fundamentals used to create maintainable, reliable, and scalable software.",
    items: ["OOP", "Data Structures", "Algorithms", "Exception Handling", "Multithreading", "Layered Architecture", "Design Patterns"],
  },
];

export const experiences = [
  {
    role: "Frontend Developer Intern",
    company: "Anifin Tech",
    location: "",
    type: "Internship",
    description:
      "Built practical frontend skills through responsive interface development and reusable web application components.",
    skills: ["Frontend Development", "Responsive UI", "JavaScript"],
  },
  {
    role: "Business Analyst Intern",
    company: "Sakthi Veera Green Energy Pvt. Ltd.",
    location: "Chennai",
    type: "Internship",
    description:
      "Contributed to requirement understanding, project analysis, and documentation for a freeze-drying machinery project.",
    skills: ["Requirement Analysis", "Documentation", "Business Process"],
  },
  {
    role: "IoT Intern",
    company: "Iyarkai Tech Lab Pvt. Ltd.",
    location: "Chennai",
    type: "Internship",
    description:
      "Gained hands-on exposure to sensors, connected devices, hardware integration, and real-time IoT communication.",
    skills: ["ESP8266", "MQTT", "Sensor Integration"],
  },
  {
    role: "Data Analytics, AI & ML Intern",
    company: "Novitech R&D Pvt. Ltd.",
    location: "",
    type: "Internship",
    description:
      "Completed practical internship programmes covering data analytics, artificial intelligence, and machine learning applications.",
    skills: ["Data Analytics", "Artificial Intelligence", "Machine Learning"],
  },
];

export const projects: Project[] = [
  {
    slug: "movie-ticket-booking",
    title: "Movie Ticket Booking System",
    category: "Java Full Stack Application",
    summary:
      "End-to-end booking system with authentication, movie browsing, showtime selection, live seat selection, and ticket confirmation.",
    description:
      "A complete full-stack cinema booking workflow that demonstrates secure authentication, frontend and backend integration, database management, seat availability, booking confirmation, and responsive UI development.",
    technologies: ["Java", "Spring Boot", "React.js", "MySQL", "REST APIs", "JWT", "JPA", "Hibernate"],
    highlights: [
      "User registration and JWT-based authentication",
      "Movie and showtime browsing",
      "Interactive live seat selection",
      "Booking confirmation and ticket flow",
      "Layered Spring Boot backend architecture",
    ],
    status: "Full Stack",
    featured: true,
    accent: "violet",
  },
  {
    slug: "ai-resume-screening",
    title: "AI Resume Screening System",
    category: "Java + NLP Application",
    summary:
      "Spring Boot application that parses resumes and evaluates candidates against job descriptions using NLP-based scoring.",
    description:
      "A resume screening platform with secure REST APIs for resume uploads, job management, candidate ranking, and documentation. The scoring workflow explores TF-IDF and LLM-assisted matching.",
    technologies: ["Java", "Spring Boot", "MongoDB", "REST APIs", "NLP", "TF-IDF", "LLM Integration", "Swagger", "JWT"],
    highlights: [
      "Resume upload and parsing workflow",
      "Job description management APIs",
      "Candidate ranking using NLP-based scoring",
      "JWT authentication and protected endpoints",
      "Swagger-based API documentation",
    ],
    status: "AI Enabled",
    featured: true,
    accent: "cyan",
  },
  {
    slug: "expense-tracker",
    title: "Expense Tracker System",
    category: "Financial Management Application",
    summary:
      "Secure expense management system for tracking income, expenses, budgets, reports, and savings insights.",
    description:
      "A scalable backend-focused financial management system built using Spring Boot and relational databases. It supports user authentication, CRUD APIs, category reports, budget tracking, and savings calculations.",
    technologies: ["Java", "Spring Boot", "Spring Data JPA", "Hibernate", "MySQL", "PostgreSQL", "JWT", "REST APIs", "Swagger"],
    highlights: [
      "Income, expense, and budget management",
      "JWT-based authentication",
      "Category-wise reports",
      "Savings calculations and financial insights",
      "Clean layered architecture",
    ],
    status: "Secure APIs",
    featured: true,
    accent: "blue",
  },
  {
    slug: "zoiko-esim",
    title: "ZOIKO-eSIM",
    category: "Travel and eSIM Platform",
    summary:
      "Responsive travel-focused eSIM platform for exploring plans and services through a clean user experience.",
    description:
      "A responsive React.js interface designed around travel connectivity and eSIM plan exploration. The project focuses on clear presentation, reusable frontend components, and mobile-friendly interaction.",
    technologies: ["React.js", "JavaScript", "HTML5", "CSS3", "Responsive Web Design"],
    highlights: [
      "Responsive travel-focused interface",
      "Reusable React components",
      "Mobile-first layout",
      "Plan browsing experience",
    ],
    status: "Responsive UI",
    featured: true,
    accent: "indigo",
  },
  {
    slug: "ai-article-summarizer",
    title: "AI-Powered Web Scraper & Article Summarizer",
    category: "Python + NLP",
    summary:
      "Scrapes articles, creates AI-based summaries, stores structured data in Supabase, and displays results in a simple frontend.",
    description:
      "An end-to-end Python application for collecting article content from news and blog websites, generating concise AI-assisted summaries, storing structured records, and presenting the results through a simple web interface.",
    technologies: ["Python", "Web Scraping", "AI/NLP", "Supabase", "HTML", "CSS"],
    highlights: ["Article extraction", "AI-assisted summarization", "Supabase storage", "Simple frontend display"],
    status: "NLP",
    featured: false,
    accent: "cyan",
  },
  {
    slug: "license-plate-recognition",
    title: "License Plate Recognition System",
    category: "Computer Vision",
    summary:
      "Automatic number-plate recognition using OpenCV, Canny edge detection, contour filtering, and Pytesseract OCR.",
    description:
      "An image-processing pipeline that identifies a license plate region and extracts vehicle registration text from images and video feeds.",
    technologies: ["Python", "OpenCV", "Canny Edge Detection", "Pytesseract", "OCR"],
    highlights: ["ROI extraction", "Contour filtering", "OCR text recognition", "Image and video input"],
    status: "Vision",
    featured: false,
    accent: "blue",
  },
  {
    slug: "face-recognition",
    title: "Face Recognition System",
    category: "Computer Vision",
    summary:
      "Real-time face detection and recognition workflow using OpenCV and Haar Cascade classification.",
    description:
      "A real-time computer vision project using frame-by-frame processing, grayscale conversion, and Haar Cascade features for facial detection under varied conditions.",
    technologies: ["Python", "OpenCV", "Haar Cascade", "Computer Vision"],
    highlights: ["Real-time frame processing", "Grayscale conversion", "Face localization", "Lighting-aware testing"],
    status: "Vision",
    featured: false,
    accent: "violet",
  },
  {
    slug: "moving-object-detection",
    title: "Moving Object Detection",
    category: "Computer Vision",
    summary:
      "Real-time motion detection using frame differencing, background subtraction, thresholding, and contour tracking.",
    description:
      "A motion detection pipeline that reduces noise and identifies moving regions in live video using thresholding, contour detection, and bounding boxes.",
    technologies: ["Python", "OpenCV", "Computer Vision", "Image Processing"],
    highlights: ["Frame differencing", "Background subtraction", "Noise reduction", "Bounding-box tracking"],
    status: "Vision",
    featured: false,
    accent: "indigo",
  },
  {
    slug: "home-automation",
    title: "Home Automation",
    category: "Internet of Things",
    summary:
      "Smart appliance control using ESP8266, relay modules, MQTT, Wi-Fi, Blynk, and voice-control integration.",
    description:
      "A cost-effective IoT automation solution for remotely controlling lighting and appliances through real-time device-to-cloud communication.",
    technologies: ["ESP8266", "Relay Module", "MQTT", "Wi-Fi", "IoT", "Blynk"],
    highlights: ["Remote switching", "MQTT communication", "Low-latency control", "Scalable device integration"],
    status: "IoT",
    featured: false,
    accent: "cyan",
  },
];

export const education = [
  {
    period: "2022 — Present",
    qualification: "B.E. Computer Science Engineering",
    institution: "Jansons Institute of Technology, Coimbatore",
    result: "CGPA 8.1",
    description:
      "Focused on software development, Java full-stack engineering, data structures, algorithms, databases, cloud computing, and AI.",
  },
  {
    period: "2022",
    qualification: "Higher Secondary Certificate",
    institution: "Scism Matriculation Higher Secondary School, Bodinayakanur, Theni",
    result: "71%",
    description: "Completed higher secondary education with a foundation for engineering studies.",
  },
  {
    period: "2020",
    qualification: "Secondary School Leaving Certificate",
    institution: "Scism Matriculation Higher Secondary School, Bodinayakanur, Theni",
    result: "75%",
    description: "Completed secondary education successfully.",
  },
];

export const achievements = [
  {
    value: "Top 100",
    title: "Hack4Purpose",
    description:
      "Selected among the Top 100 teams in the national-level idea presentation conducted at Anna University, Chennai.",
  },
  {
    value: "2nd Prize",
    title: "Paper Presentation",
    description: "Won second prize in a paper presentation conducted at Karunya University.",
  },
  {
    value: "3rd Prize",
    title: "Paper Presentation",
    description: "Won third prize in a paper presentation at Gobi Arts and Science College.",
  },
  {
    value: "Workshop",
    title: "Drone Technology",
    description: "Completed a comprehensive three-day workshop at Garuda Aerospace Private Limited.",
  },
];

export const certifications = [
  "Java Programming",
  "Python Programming",
  "C Programming",
  "C++ Programming",
  "Cloud Computing with AWS",
  "Data Analytics",
  "Artificial Intelligence",
  "Machine Learning",
  "3D Printing — PMKVY",
  "Java Full Stack Development & Cloud — Ongoing",
];

export const currentlyLearning = [
  "Advanced Java",
  "Spring Security",
  "Microservices Fundamentals",
  "React.js",
  "AWS Cloud",
  "CI/CD",
  "Docker Fundamentals",
  "Data Structures & Algorithms",
  "System Design Basics",
];
