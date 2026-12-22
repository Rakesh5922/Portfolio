export interface SocialLink {
  label: string;
  href: string;
  handle: string;
  icon: "github" | "linkedin" | "mail" | "phone";
}

export interface ProfileData {
  name: string;
  displayName: string;
  initials: string;
  title: string;
  roles: string[];
  location: string;
  email: string;
  phone: string;
  availability: string;
  heroIntro: string;
  summary: string;
  aboutParagraphs: string[];
  focusAreas: {
    title: string;
    description: string;
    icon: "code" | "chart" | "brain" | "rocket";
  }[];
  /**
   * Place your actual headshot at `public/images/profile.jpg` (or `.png`)
   * and update `avatarImage` below. Keep `null` to display the minimalist
   * monogram placeholder frame.
   */
  avatarImage: string | null;
  /**
   * Place your resume PDF at `public/resume.pdf` to enable direct PDF
   * download and inline preview.
   */
  resumePdfPath: string;
  socials: SocialLink[];
}

export const profile: ProfileData = {
  name: "Vallepu Rakesh",
  displayName: "Rakesh Vallepu",
  initials: "VR",
  title: "Python Developer | Data Analyst | AI & ML Enthusiast",
  roles: ["Python Developer", "Data Analyst", "AI & ML Enthusiast"],
  location: "Hyderabad, India",
  email: "rakeshvallepu599@gmail.com",
  phone: "+91 6302919275",
  availability: "Open to entry-level opportunities in Python, Data Analytics & AI/ML",
  heroIntro:
    "I build intelligent applications, explore data, and transform ideas into practical technology solutions.",
  summary:
    "Computer Science Engineering graduate specializing in Artificial Intelligence and Machine Learning, with hands-on experience in Python, SQL, Excel, Power BI, and Machine Learning. Seeking roles in Python Development, Data Analytics, Data Science, or AI/ML.",
  aboutParagraphs: [
    "I'm a Computer Science Engineering graduate specializing in Artificial Intelligence and Machine Learning from Swami Vivekananda Institute of Technology, Hyderabad (2022–2026). My academic foundation sits at the intersection of software engineering, statistical analysis, and applied machine learning.",
    "Through practical projects—from a dual-engine movie recommendation system and an LLM-powered travel planner to multi-table e-commerce analytics—I focus on writing clean Python code, uncovering clear business insights with SQL and Power BI, and building usable applications with FastAPI and Streamlit.",
    "I enjoy breaking down complex, real-world problems into structured, reliable solutions. I'm continuously sharpening my engineering and analytical fundamentals and look forward to contributing to a technology-driven team where I can deliver measurable value while growing as a developer and data professional.",
  ],
  focusAreas: [
    {
      title: "Python Development",
      description:
        "Writing clean, maintainable Python code, building REST APIs with FastAPI, and deploying interactive web tools using Streamlit.",
      icon: "code",
    },
    {
      title: "Data Analytics & BI",
      description:
        "Cleaning multi-table datasets, designing star schemas in SQL, running EDA, and translating patterns into Power BI dashboards.",
      icon: "chart",
    },
    {
      title: "Applied AI & ML",
      description:
        "Developing similarity-based recommenders, classic ML models with Scikit-learn, and LLM workflows with LangChain and Groq.",
      icon: "brain",
    },
    {
      title: "Problem Solving",
      description:
        "Turning open-ended ideas into working end-to-end prototypes while prioritizing clarity, usability, and continuous learning.",
      icon: "rocket",
    },
  ],
  avatarImage: "/images/profile.jpg",
  resumePdfPath: "/resume.pdf",
  socials: [
    {
      label: "GitHub",
      href: "https://github.com/Rakesh5922",
      handle: "github.com/Rakesh5922",
      icon: "github",
    },
    {
      label: "LinkedIn",
      href: "https://linkedin.com/in/vallepu-rakesh",
      handle: "linkedin.com/in/vallepu-rakesh",
      icon: "linkedin",
    },
    {
      label: "Email",
      href: "mailto:rakeshvallepu599@gmail.com",
      handle: "rakeshvallepu599@gmail.com",
      icon: "mail",
    },
    {
      label: "Phone",
      href: "tel:+916302919275",
      handle: "+91 6302919275",
      icon: "phone",
    },
  ],
};
