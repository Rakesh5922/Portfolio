export type ProjectCategory = "All" | "AI & ML" | "Data Analytics" | "Web";

export interface ProjectHighlight {
  label: string;
  value: string;
}

export interface Project {
  id: string;
  title: string;
  subtitle: string;
  year: string;
  category: Exclude<ProjectCategory, "All">;
  featured: boolean;
  description: string;
  details: string[];
  technologies: string[];
  image: string;
  imageAlt: string;
  accentGradient: string;
  /**
   * Verified highlights drawn directly from Vallepu Rakesh's resume.
   * Leave empty (`[]`) if no verified metrics exist yet.
   */
  highlights: ProjectHighlight[];
  /**
   * Editable URL placeholders — replace empty string `""` with your actual
   * repository / deployment URL. When left empty, the UI renders a clean
   * disabled placeholder instead of a fabricated or broken link.
   */
  githubUrl: string;
  liveUrl: string;
  liveLabel?: string;
}

/**
 * To add a new project, append an entry matching the `Project` interface.
 * No component edits are required.
 */
export const projects: Project[] = [
  {
    id: "ecommerce-data-analysis",
    title: "Ecommerce Data Analysis",
    subtitle: "End-to-End Business Intelligence & Star Schema Modeling",
    year: "2025",
    category: "Data Analytics",
    featured: true,
    description:
      "An end-to-end e-commerce analytics project using Python, SQL, and Power BI to clean multi-table data, uncover spending trends, and support data-driven business decisions.",
    details: [
      "Extracted, cleaned, and modeled multi-table e-commerce data using Python and SQL, structuring it into a Star Schema relational model.",
      "Performed exploratory data analysis with Pandas, Matplotlib, and Seaborn to identify peak sales cycles, customer spending patterns, and payment preferences.",
      "Built interactive Power BI dashboards using Power Query and DAX to communicate revenue breakdown and credit card payment dominance clearly.",
    ],
    technologies: [
      "Python",
      "SQL",
      "Power BI",
      "Excel",
      "Pandas",
      "NumPy",
      "DAX",
      "Power Query",
      "Matplotlib",
      "Seaborn",
    ],
    image: "/images/project-ecommerce.jpg",
    imageAlt: "Abstract dark-mode analytics dashboard visualization for E-Commerce Data Analysis",
    accentGradient: "from-emerald-500/20 via-sky-500/10 to-transparent",
    highlights: [
      { label: "Revenue Analyzed", value: "$20.31M" },
      { label: "Orders Processed", value: "98.67K" },
      { label: "Credit Card Share", value: "76.76%" },
    ],
    githubUrl: "https://github.com/Rakesh5922/E-Commerce_Data_Analysis", // TODO: Add your GitHub repo URL, e.g. "https://github.com/Rakesh5922/ecommerce-data-analysis"
    liveUrl: "https://github.com/Rakesh5922/E-Commerce_Data_Analysis/blob/main/dashboard/dashboard_preview.png", // TODO: Add your dashboard preview URL
    liveLabel: "Dashboard Preview",
  },
  {
    id: "cinematch-movie-recommender",
    title: "CineMatch – Movie Recommendation System",
    subtitle: "Dual-Engine Similarity Search with FAISS & SVD",
    year: "2025",
    category: "AI & ML",
    featured: true,
    description:
      "A movie recommendation application that helps users discover films through similarity-based retrieval, combining content metadata with fast approximate nearest neighbor search.",
    details: [
      "Built a dual-engine recommender: Phase 1 using Cosine Similarity (4,800 movies) and Phase 2 combining FAISS with SVD (26K movies).",
      "Accelerated recommendation lookup with FAISS approximate nearest neighbor search and compressed the dataset from 1.5GB down to 22MB via dtype optimization and filtering.",
      "Delivered an interactive Streamlit interface featuring real-time filters, genre-based browsing, and movie posters powered by the TMDB API.",
    ],
    technologies: [
      "Python",
      "Machine Learning",
      "Pandas",
      "NumPy",
      "Scikit-learn",
      "FAISS",
      "Streamlit",
      "TMDB API",
    ],
    image: "/images/project-cinematch.svg",
    imageAlt: "Abstract dark-mode vector similarity graph visual for CineMatch Movie Recommendation System",
    accentGradient: "from-indigo-500/20 via-violet-500/10 to-transparent",
    highlights: [
      { label: "Catalog Scaled", value: "26K Movies" },
      { label: "FAISS Speedup", value: "1000x" },
      { label: "Data Compression", value: "98%" },
    ],
    githubUrl: "https://github.com/Rakesh5922/movie-recommender", // TODO: Add your GitHub repo URL, e.g. "https://github.com/Rakesh5922/cinematch"
    liveUrl: "https://movie-recommender-nngwuk6maziystb4wgrkny.streamlit.app/", // TODO: Add your Streamlit Cloud live URL
    liveLabel: "Live App",
  },
  {
    id: "ai-travel-planner",
    title: "AI Travel Planner",
    subtitle: "Budget-Aware Personalized Itinerary Generator",
    year: "2026",
    category: "AI & ML",
    featured: true,
    description:
      "An AI-powered travel planning application that generates personalized day-by-day itineraries based on destination, budget, group size, trip duration, and preferences.",
    details: [
      "Developed a FastAPI REST backend paired with an intuitive Streamlit frontend for capturing trip inputs and rendering structured plans.",
      "Integrated LangChain with Groq's Llama 3.1 model to generate tailored recommendations for destinations, food, activities, and travel tips.",
      "Implemented budget-aware planning covering estimated costs across transportation, accommodation, activities, and dining.",
    ],
    technologies: [
      "Python",
      "FastAPI",
      "Streamlit",
      "LangChain",
      "Groq API",
      "Llama 3.1",
      "REST API",
    ],
    image: "/images/project-travel.jpg",
    imageAlt: "Abstract dark-mode global route visualization for AI Travel Planner",
    accentGradient: "from-cyan-500/20 via-indigo-500/10 to-transparent",
    highlights: [
      { label: "Architecture", value: "FastAPI + UI" },
      { label: "LLM Engine", value: "Llama 3.1" },
      { label: "Planning Mode", value: "Budget-Aware" },
    ],
    githubUrl: "https://github.com/Rakesh5922/Agentic_AI_Travel_Planer", // TODO: Add your GitHub repo URL, e.g. "https://github.com/Rakesh5922/ai-travel-planner"
    liveUrl: "https://agenticaitravelplaner-fpwjmhfvzhefsuv398a2nx.streamlit.app/", // TODO: Add your deployed live URL
    liveLabel: "Live App",
  },
  {
    id: "sportsmatrix-cricket-app",
    title: "SportsMatrix – Cricket Information Web App",
    subtitle: "Responsive Multi-Page Cricket Stats & ICC Archive",
    year: "2025",
    category: "Web",
    featured: false,
    description:
      "A responsive multi-page web platform built with HTML5, CSS3, and JavaScript providing player stats, match schedules, and an interactive ICC Trophy Gallery.",
    details: [
      "Engineered a responsive multi-page experience presenting structured cricket player statistics and format breakdowns.",
      "Implemented dynamic category filtering inside the Trophy Gallery for ICC ODI, T20, and U-19 tournament wins.",
      "Designed an interactive tab-based match interface organizing schedules across Test, ODI, and T20 formats.",
    ],
    technologies: ["HTML5", "CSS3", "JavaScript"],
    image: "/images/project-sportsmatrix.jpg",
    imageAlt: "Abstract dark-mode cricket stadium trajectory visualization for SportsMatrix",
    accentGradient: "from-emerald-500/15 via-slate-500/10 to-transparent",
    highlights: [
      { label: "Formats", value: "Test · ODI · T20" },
      { label: "Trophy Filter", value: "ODI · T20 · U-19" },
    ],
    githubUrl: "", // TODO: Add your GitHub repo URL
    liveUrl: "", // TODO: Add your live demo URL
    liveLabel: "Live Demo",
  },
];

export const projectCategories: ProjectCategory[] = [
  "All",
  "AI & ML",
  "Data Analytics",
  "Web",
];
