export interface SkillCategory {
  id: string;
  title: string;
  subtitle: string;
  icon: "code" | "analytics" | "chart" | "brain" | "server" | "wrench";
  accent: string;
  skills: string[];
}

/**
 * Organized cleanly by discipline without arbitrary proficiency percentages.
 * Add or remove skills here and the UI updates automatically.
 */
export const skillCategories: SkillCategory[] = [
  {
    id: "programming",
    title: "Programming & Web",
    subtitle: "Core languages for scripting, querying, and web interfaces",
    icon: "code",
    accent: "from-indigo-500/20 to-blue-500/10",
    skills: ["Python", "SQL", "JavaScript", "HTML", "CSS"],
  },
  {
    id: "data-analytics",
    title: "Data Analytics",
    subtitle: "Preparing, modeling, and extracting insights from raw data",
    icon: "analytics",
    accent: "from-emerald-500/20 to-teal-500/10",
    skills: [
      "Pandas",
      "NumPy",
      "Microsoft Excel",
      "Data Cleaning",
      "Exploratory Data Analysis",
      "ETL / ELT",
    ],
  },
  {
    id: "visualization",
    title: "Data Visualization & BI",
    subtitle: "Communicating trends clearly through dashboards and plots",
    icon: "chart",
    accent: "from-cyan-500/20 to-sky-500/10",
    skills: ["Power BI", "Tableau", "Matplotlib", "Seaborn"],
  },
  {
    id: "ai-ml",
    title: "AI & Machine Learning",
    subtitle: "Modeling, similarity search, and applied generative AI",
    icon: "brain",
    accent: "from-violet-500/20 to-purple-500/10",
    skills: [
      "Machine Learning",
      "Scikit-learn",
      "PyTorch",
      "Regression",
      "Classification",
      "Clustering",
      "Random Forest",
      "Recommendation Systems",
      "Model Evaluation",
    ],
  },
  {
    id: "backend",
    title: "Backend & APIs",
    subtitle: "Serving models, data pipelines, and interactive applications",
    icon: "server",
    accent: "from-amber-500/20 to-orange-500/10",
    skills: ["FastAPI (Basic)", "REST APIs", "Streamlit", "LangChain"],
  },
  {
    id: "tools",
    title: "Databases & Tools",
    subtitle: "Version control, notebooks, and everyday development tooling",
    icon: "wrench",
    accent: "from-rose-500/20 to-pink-500/10",
    skills: [
      "MySQL",
      "Git",
      "GitHub",
      "VS Code",
      "Jupyter Notebook",
      "Google Colab",
    ],
  },
];
