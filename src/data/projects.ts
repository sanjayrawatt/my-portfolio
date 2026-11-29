export interface Project {
  title: string;
  date: string;
  summary: string;
  tags: string[];
  stack: string[];
  code: string;
  live?: string;
  featured: boolean;
}

export const projects: Project[] = [
  {
    title: "QuickAI — Full Stack AI SaaS Platform",
    date: "Nov 2025",
    summary:
      "PERN-based AI SaaS with 6+ AI tools (article and image generation, background/object removal, resume analysis), used by 100+ users. Redis caching cuts OpenAI response latency; role-based access with subscription feature gating across 3 tiers, and a tuned PostgreSQL schema and indexes reduced query latency by 40% under concurrent load.",
    tags: ["AI/ML", "SaaS", "Fullstack"],
    stack: ["React", "Node JS", "Express", "PostgreSQL", "Redis", "Clerk", "OpenAI"],
    code: "https://github.com/sanjayrawatt/QuickAI-Full-Stack",
    live: "https://quick-ai-full-stack-lemon.vercel.app/",
    featured: true,
  },
  {
    title: "Full-Stack Job Portal",
    date: "Dec 2025",
    summary:
      "Job marketplace with a normalized MongoDB schema for recruiter and candidate workflows, Clerk authentication, and Sentry integration to speed up production debugging and improve dashboard reliability.",
    tags: ["Fullstack", "Web App"],
    stack: ["React", "Node JS", "Express", "MongoDB", "Clerk", "Sentry"],
    code: "https://github.com/sanjayrawatt/Job-Portal-Fullstack",
    live: "https://job-portal-fullstack-client-rho.vercel.app/",
    featured: true,
  },
  {
    title: "Customer Churn Prediction System",
    date: "Dec 2025",
    summary:
      "Churn prediction model trained on 7,000+ telecom records with feature engineering and preprocessing, reaching 91% accuracy. A FastAPI backend serves real-time and batch predictions with sub-200ms average response time, with a Streamlit UI on top.",
    tags: ["AI/ML", "Data Processing"],
    stack: ["Python", "Scikit-learn", "XGBoost", "FastAPI", "Streamlit"],
    code: "https://github.com/sanjayrawatt/Customer-Churn-Prediction",
    live: "https://customer-churn-prediction-mu7mqjyfcsxzvqqhxztgij.streamlit.app/",
    featured: true,
  },
  {
    title: "AI Resume Builder",
    date: "Nov 2025",
    summary:
      "AI-powered resume builder with real-time editing, professional templates, Gemini-based content enhancement, image optimization and one-click PDF export.",
    tags: ["AI/ML", "Fullstack"],
    stack: ["React", "Node JS", "MongoDB", "Gemini API"],
    code: "https://github.com/sanjayrawatt/AI-Resume-Builder",
    live: "https://ai-resume-builder-rho-snowy.vercel.app",
    featured: false,
  },
  {
    title: "Urvann — Plant Store",
    date: "Aug 2025",
    summary:
      "Production-ready e-commerce platform for plants with catalog, cart and orders: a REST API on Node.js/Express with MongoDB and a responsive React SPA.",
    tags: ["Fullstack", "E-commerce"],
    stack: ["React", "Node JS", "Express", "MongoDB", "Tailwind"],
    code: "https://github.com/sanjayrawatt/urvann-plant-store",
    live: "https://urvann-plant-store-sigma.vercel.app",
    featured: false,
  },
  {
    title: "CloudStore — Secure Cloud Storage",
    date: "Jun 2025",
    summary:
      "Secure cloud file storage to upload, view and manage documents, with S3-style storage APIs, JWT auth and client-side encryption.",
    tags: ["Cloud Storage", "Fullstack"],
    stack: ["React", "Node JS", "Express", "MongoDB", "AWS", "JWT", "CryptoJS"],
    code: "https://github.com/sanjayrawatt/cloud-storage-client",
    live: "https://my-secure-cloud-storage.netlify.app/",
    featured: false,
  },
  {
    title: "AI-Powered Workflow Automation Tool",
    date: "May 2025",
    summary:
      "Automates repetitive data tasks by combining ML models with rule-based pipelines: upload Excel/CSV, auto-preprocess, detect anomalies and generate structured reports.",
    tags: ["AI/ML", "Workflow Automation"],
    stack: ["Python", "Pandas", "Scikit-learn", "Streamlit"],
    code: "https://github.com/sanjayrawatt/ai-workflow-tool",
    live: "https://ai-workflow-tool-ayicuduwnom9ttcknnrv9y.streamlit.app/",
    featured: false,
  },
  {
    title: "MERN CRM Application",
    date: "Jul 2025",
    summary:
      "Customer relationship management app with contacts, deals, activity tracking and analytics dashboards for sales workflows.",
    tags: ["Fullstack", "Web App"],
    stack: ["React", "Node JS", "Express", "MongoDB", "Redux"],
    code: "https://github.com/sanjayrawatt/mern-crm-app",
    featured: false,
  },
];
