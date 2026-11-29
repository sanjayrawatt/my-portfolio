export interface Achievement {
  platform: string;
  title: string;
  detail: string;
  icon: string;
  url?: string;
}

export const achievements: Achievement[] = [
  {
    platform: "LeetCode",
    title: "Guardian",
    detail: "2150+ rating · Top 1.3% globally",
    icon: "bi-trophy",
    url: "https://leetcode.com/u/daemon_T/",
  },
  {
    platform: "Codeforces",
    title: "Expert",
    detail: "1700+ rating",
    icon: "bi-bar-chart-line",
  },
  {
    platform: "CodeChef",
    title: "4 Star",
    detail: "1850+ rating",
    icon: "bi-stars",
  },
  {
    platform: "Meta Hacker Cup 2025",
    title: "Global Rank 729",
    detail: "Round 2 · among 5,000+ participants",
    icon: "bi-award",
  },
];
