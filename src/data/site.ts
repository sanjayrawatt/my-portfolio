export const site = {
  name: "Sanjay Singh Rawat",
  email: "sanjaysinghrawatk@gmail.com",
  url: "https://sanjay-singh-rawat-portfolio.netlify.app/",
  resumeUrl: "https://drive.google.com/file/d/17RdBmrbctWkaTUOYmF5jLwesQMsE1_Pu/view?usp=sharing",
  links: {
    linkedin: "https://www.linkedin.com/in/sanjay-singh-rawat-2483471a6/",
    github: "https://github.com/sanjayrawatt",
    githubRepos: "https://github.com/sanjayrawatt?tab=repositories",
    leetcode: "https://leetcode.com/u/daemon_T/",
  },
} as const;

export type SectionId = "home" | "skills" | "experience" | "projects" | "connect";

export const navSections: ReadonlyArray<{ id: SectionId; label: string }> = [
  { id: "home", label: "Home" },
  { id: "skills", label: "Skills" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
];
