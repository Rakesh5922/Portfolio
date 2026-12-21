export interface EducationEntry {
  degree: string;
  specialization?: string;
  institution: string;
  location: string;
  period: string;
  score: string;
  primary?: boolean;
  highlights?: string[];
}

export interface CertificationEntry {
  title: string;
  issuer: string;
  type: "Certification" | "Virtual Experience";
}

export const education: EducationEntry[] = [
  {
    degree: "Bachelor of Technology (B.Tech)",
    specialization:
      "Computer Science Engineering – Artificial Intelligence & Machine Learning",
    institution: "Swami Vivekananda Institute of Technology",
    location: "Hyderabad, India",
    period: "2022 – 2026",
    score: "CGPA: 7.5",
    primary: true,
    highlights: [
      "Core focus on Python programming, databases (SQL/MySQL), data structures, and applied machine learning.",
      "Built end-to-end academic and personal projects spanning BI analytics, recommender systems, and GenAI apps.",
    ],
  },
  {
    degree: "Intermediate (Class XII)",
    institution: "Sri Chaitanya Junior College",
    location: "Khammam, Telangana",
    period: "2020 – 2022",
    score: "Percentage: 82%",
  },
  {
    degree: "Secondary School Certificate (Class X)",
    institution: "Montfort High School",
    location: "Khammam, Telangana",
    period: "2019 – 2020",
    score: "CGPA: 10.0",
  },
];

export const certifications: CertificationEntry[] = [
  {
    title: "Python 101 for Data Science",
    issuer: "IBM",
    type: "Certification",
  },
  {
    title: "AWS APAC Solutions Architecture Virtual Experience",
    issuer: "Forage",
    type: "Virtual Experience",
  },
];
