import reactLogo from "../assets/img/react-logo.svg";
import angularLogo from "../assets/img/angular-logo.svg";
import nodeLogo from "../assets/img/nodejs-logo.svg";
import nestjsLogo from "../assets/img/nestjs-logo.svg";
import expressLogo from "../assets/img/express-logo.svg";
import nextjsLogo from "../assets/img/nextjs-logo.svg";
import tsLogo from "../assets/img/typescript-logo.svg";
import jsLogo from "../assets/img/javascript-logo.svg";
import cLogo from "../assets/img/c-logo.svg";
import cppLogo from "../assets/img/c++-logo.svg";
import pythonLogo from "../assets/img/python-logo.svg";
import fastapiLogo from "../assets/img/fastapi-logo.svg";
import socketioLogo from "../assets/img/socketio-logo.svg";
import mysqlLogo from "../assets/img/mysql-logo.svg";
import postgresLogo from "../assets/img/postgresql-logo.svg";
import mongodbLogo from "../assets/img/mongodb-logo.svg";
import redisLogo from "../assets/img/redis-logo.svg";
import dockerLogo from "../assets/img/docker-logo.svg";
import awsLogo from "../assets/img/aws-logo.svg";
import jestLogo from "../assets/img/jest-logo.svg";
import githubLogo from "../assets/img/github-logo.svg";
import postmanLogo from "../assets/img/postman-logo.svg";

export interface Skill {
  name: string;
  logo: string;
}

export interface SkillGroup {
  title: string;
  items: string[];
}

export const skills: Skill[] = [
  { name: "TypeScript", logo: tsLogo },
  { name: "Node.js", logo: nodeLogo },
  { name: "NestJS", logo: nestjsLogo },
  { name: "Angular", logo: angularLogo },
  { name: "React.js", logo: reactLogo },
  { name: "Next.js", logo: nextjsLogo },
  { name: "Express.js", logo: expressLogo },
  { name: "Socket.io", logo: socketioLogo },
  { name: "MySQL", logo: mysqlLogo },
  { name: "PostgreSQL", logo: postgresLogo },
  { name: "MongoDB", logo: mongodbLogo },
  { name: "Redis", logo: redisLogo },
  { name: "Docker", logo: dockerLogo },
  { name: "AWS", logo: awsLogo },
  { name: "C++", logo: cppLogo },
  { name: "C", logo: cLogo },
  { name: "Python", logo: pythonLogo },
  { name: "FastAPI", logo: fastapiLogo },
  { name: "JavaScript", logo: jsLogo },
  { name: "Jest", logo: jestLogo },
  { name: "GitHub", logo: githubLogo },
  { name: "Postman", logo: postmanLogo },
];

export const skillGroups: SkillGroup[] = [
  { title: "Languages", items: ["C", "C++", "Python", "JavaScript", "TypeScript"] },
  {
    title: "Development",
    items: [
      "Node.js",
      "Express.js",
      "NestJS",
      "FastAPI",
      "Angular",
      "React.js",
      "Next.js",
      "Socket.io",
      "TypeORM",
      "REST APIs",
      "JWT",
      "Swagger",
    ],
  },
  { title: "Databases", items: ["MySQL", "PostgreSQL", "MongoDB", "Redis"] },
  { title: "Cloud & DevOps", items: ["AWS (Lambda, S3)", "Docker", "Git", "GitHub", "Postman"] },
  { title: "Testing", items: ["Jest", "Unit Testing", "Integration Testing"] },
  { title: "AI & ML", items: ["OpenAI API", "Gemini API", "Scikit-learn", "XGBoost", "Pandas", "NumPy"] },
  {
    title: "Core Concepts",
    items: ["DSA", "OOP", "System Design", "Database Design", "Operating Systems", "Computer Networks"],
  },
];
