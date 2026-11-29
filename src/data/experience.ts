export interface Experience {
  company: string;
  role: string;
  period: string;
  location: string;
  points: string[];
  stack: string[];
}

export interface Education {
  school: string;
  degree: string;
  period: string;
  score: string;
}

export const experience: Experience[] = [
  {
    company: "RxMen",
    role: "Software Development Engineer-1",
    period: "Jul 2026 – Present",
    location: "Delhi",
    points: [
      "Resolved a production MySQL CPU spike (90%+) on the Booking dashboard by replacing 11 correlated subqueries and a JSON_CONTAINS cartesian join with indexed batch lookups, cutting listing latency from 3.5–8s to under 300ms.",
      "Architected a real-time agent availability system spanning 4 microservices (NestJS, Angular) and a shared module, with a cron scheduler, event-driven Busy/Available transitions and complete audit logging.",
      "Engineered a permission-driven dynamic column engine with configurable labels, ordering and column-level access control, rolled out across 17 admin modules.",
      "Implemented Redis-backed slot reservations with a 10-min TTL and Socket.io live sync to prevent double-booking, and fixed a TypeORM capacity bug that showed “0 slots left” on free days across 2 production sites.",
    ],
    stack: ["NestJS", "Angular", "TypeScript", "MySQL", "Redis", "Socket.io", "TypeORM", "Docker"],
  },
  {
    company: "RxMen",
    role: "Software Development Engineer Intern",
    period: "Apr 2026 – Jul 2026",
    location: "Delhi",
    points: [
      "Migrated 81 Angular components across 2 apps from V1 to V2 microservice APIs, authoring 20 typed services covering 109 endpoints, and consolidated 139 TypeORM entities into a shared module for 6 NestJS services.",
      "Architected a CRM telephony platform integrating CallerDesk Click-to-Call APIs with an Express.js webhook pipeline processing 350+ daily calls and 1,400+ webhook events.",
      "Replaced polling with Socket.io event streaming to push live call status to 30 agents with sub-second latency, cutting polling overhead by ~90%.",
    ],
    stack: ["Angular", "NestJS", "Express.js", "TypeORM", "Socket.io", "MySQL"],
  },
  {
    company: "Mercato Agency",
    role: "Full Stack Intern",
    period: "May 2025 – Jul 2025",
    location: "Remote",
    points: [
      "Built a responsive e-commerce landing page.",
      "Fixed a payment-tracking bug where Meta purchase events reported expired discount prices, ensuring 0 price mismatches between checkout and Meta for accurate ad revenue attribution.",
    ],
    stack: [],
  },
];

export const education: Education[] = [
  {
    school: "Graphic Era Hill University, Dehradun",
    degree: "B.Tech in Computer Science and Engineering",
    period: "2022 – 2026",
    score: "CGPA 7.0/10",
  },
];
