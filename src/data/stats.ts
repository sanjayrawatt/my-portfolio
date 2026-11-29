export interface Stat {
  prefix?: string;
  value: number;
  suffix?: string;
  label: string;
}

export const heroStats: Stat[] = [
  { prefix: "<", value: 300, suffix: "ms", label: "Booking listing latency, down from 3.5–8s" },
  { value: 2150, suffix: "+", label: "LeetCode rating · Guardian, Top 1.3%" },
  { value: 17, label: "Admin modules on my dynamic column engine" },
  { value: 350, suffix: "+", label: "Daily calls through the CRM telephony platform" },
];
