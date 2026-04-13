import { 
  Code2, 
  Cpu, 
  Globe, 
  Monitor, 
  Smartphone, 
  Cloud,
  Terminal,
  Layers,
  Award,
  BookOpen,
  Award as Trophy
} from 'lucide-react';

export const PERSONAL_INFO = {
  name: "Harish Karthikaya B R",
  title: "B.E. ECE | Software Development Engineer",
  location: "Coimbatore, India",
  email: "harishkarthikaya@gmail.com",
  phone: "+91 9176221610",
  github: "https://github.com/HARISH-KARTHIKAYA",
  linkedin: "https://linkedin.com/in/harish-karthikaya-b-r-29b634289",
  leetcode: "https://leetcode.com/u/xNG96CYLoS/",
  about: "I am an Electronics and Communication Engineering undergraduate with a strong interest in software development and basic cloud computing concepts. I have intermediate proficiency in C and Java, basic knowledge of Python, and practical exposure to Git and Linux (basic). I have hands-on experience with AI- and IoT-based academic projects, a project-oriented mindset, and a strong willingness to learn.",
  languages: ["English (Professional)", "Kannada (Native)", "Tamil (Native)", "Japanese (Beginner)"]
};

export const SKILLS = [
  {
    category: "Languages",
    skills: ["C", "C++", "Java", "Python", "HTML", "CSS", "JavaScript (Basics)"],
    icon: Code2
  },
  {
    category: "AI & IoT",
    skills: ["OpenCV (Basics)", "Speech Recognition", "Embedded Systems", "MATLAB"],
    icon: Cpu
  },
  {
    category: "Developer Tools",
    skills: ["Git", "GitHub", "VS Code", "Arduino IDE", "Multisim", "Zoho Creator"],
    icon: Terminal
  },
  {
    category: "Cloud",
    skills: ["AWS (EC2, S3, IAM)"],
    icon: Cloud
  }
];

export const PROJECTS = [
  {
    title: "AI Desktop Assistant",
    description: "Voice-controlled assistant for task automation using Speech Recognition and Text-to-Speech.",
    tech: ["Python", "Speech Recognition"],
    icon: Monitor
  },
  {
    title: "Cloud-Integrated Facility Automation",
    description: "Remote monitoring system using IoT and AWS for facility operation automation.",
    tech: ["AWS", "Arduino", "Python", "IoT"],
    icon: Cloud
  },
  {
    title: "Autonomous Path Tracking Robot",
    description: "Robot that follows a predefined path using IR sensors and motor driver modules.",
    tech: ["Arduino", "Embedded C", "Sensors"],
    icon: Smartphone
  },
  {
    title: "Haptic Feedback Wearable System",
    description: "Assistive device for blind and deaf users providing vibration-based feedback.",
    tech: ["Arduino", "Sensors", "Haptic Actuators"],
    icon: Layers
  },
  {
    title: "AI-Driven Oceanographic Platform",
    description: "AI platform for fisheries and biodiversity monitoring, analyzing oceanographic data.",
    tech: ["Python", "AI/ML", "Data Analytics"],
    icon: Globe
  }
];

export const EXPERIENCE = [
  {
    role: "Embedded Systems & IoT Intern",
    company: "Durga Technologies",
    period: "Jul 1, 2025 - Jul 14, 2025",
    location: "Erode",
    description: "Gained foundational knowledge in embedded systems and IoT. Performed hands-on practice with basic embedded and IoT applications."
  },
  {
    role: "Antenna Design & Fabrication Intern",
    company: "KPRIET",
    period: "Jan 8, 2025 - Jan 25, 2025",
    location: "Coimbatore",
    description: "Learned the fundamentals of antenna design and fabrication. Designed simple antennas and fabricated a rectangular patch antenna."
  }
];

export const EDUCATION = [
  {
    institution: "KPR Institute of Engineering and Technology (KPRIET)",
    degree: "Bachelor of Engineering – Electronics and Communication Engineering (ECE)",
    minor: "Minor in Software Development Engineering",
    period: "Sept 2023 - Present",
    location: "Coimbatore, India",
    grade: "CGPA: 8.4"
  },
  {
    institution: "SSM Lakshmi Ammal Matric Hr Sec School",
    degree: "High School Education",
    period: "2021 - 2023",
    location: "Coimbatore",
    grade: "Percentage: 92.6%"
  }
];

export const ACHIEVEMENTS = [
  { title: "Paper Presentation - ICAWCNS-26", org: "Cloud Integrated Facility Automation", icon: BookOpen },
  { title: "Robo Tracer - 2nd Place", org: "CIT, Coimbatore", icon: Trophy },
  { title: "Project Presentation - 2nd Place", org: "GCT, Coimbatore", icon: Award },
  { title: "NPTEL Certifications", org: "Industry 4.0, GIS", icon: BookOpen },
  { title: "HackerRank Certifications", org: "Python, Java, Problem Solving", icon: Code2 },
  { title: "AWS Skill Builder", org: "Cloud Basics", icon: Cloud }
];
