import React from "react";
import { CgWorkAlt } from "react-icons/cg";
import { FaReact } from "react-icons/fa";
import { LuGraduationCap } from "react-icons/lu";
import corpcommentImg from "@/public/corpcomment.png";
import rmtdevImg from "@/public/rmtdev.png";
import wordanalyticsImg from "@/public/wordanalytics.png";

export const links = [
  {
    name: "Home",
    hash: "#home",
  },
  {
    name: "About",
    hash: "#about",
  },
  {
    name: "Projects",
    hash: "#projects",
  },
  {
    name: "Skills",
    hash: "#skills",
  },
  {
    name: "Experience",
    hash: "#experience",
  },
  {
    name: "Contact",
    hash: "#contact",
  },
] as const;

export const experiencesData = [
  {
    title: "Software Developer",
    location: "Centra Windows & Install Pros \u00b7 Langley, BC",
    description:
      "Full-stack developer on the in-house team building the web systems that run production tracking, service management, forms and company dashboards for a window and door company.",
    points: [
      "Separated Production Tracking from the company calendar project into its own system, rebuilding the architecture, database and UI and improving performance by 50%.",
      "Built the Service Portal, a service management system handling thousands of services from the portal and the company website, and fully replaced Flowfinity (40% more efficient service handling). Later added Site Lockout and Site Inspection modules.",
      "Implemented combined Microsoft and company sign-in so staff can securely use systems from outside the company network.",
      "Restructured the Forms Portal into separate Windows and Doors systems with dedicated forms per team, improving form processing efficiency by 30%.",
      "Built a Shipping Log for the Dragonfly dashboard and cut load times on several dashboards from minutes to seconds by rewriting SQL queries and adding indexes.",
      "Introduced file-system storage for photos, documents and signatures instead of base64 in the database.",
    ],
    icon: React.createElement(CgWorkAlt),
    date: "Jan 2025 - Present",
  },
  {
    title: "Postgraduate Certificate, Computer Software & Database Development",
    location: "Loyalist College \u00b7 Toronto, ON",
    description: "Ontario College Graduate Certificate. Dean's List.",
    points: [],
    icon: React.createElement(LuGraduationCap),
    date: "2023 - 2024",
  },
    {
    title: "Software Engineer",
    location: "DP Infotech (Pvt) Ltd. · Colombo, SL",
    description:
      "Built and improved a water park's booking and management system and parts of an ERP system.",
    points: [
      "Completed the Pearl Bay Water Park Management System with a booking and payment portal, improved UI/UX and 25% better performance (React, Node.js, Redux, Express, MongoDB).",
      "Developed the Management Accounts module of the ERP, designing both backend and frontend (C#, .NET Core, JavaScript, jQuery, Oracle PL/SQL).",
      "Designed a scalable receipt generation system for Water Park ticket purchases with error handling (Node.js, Handlebars, MongoDB).",
      "Led training sessions on coding best practices, reducing team error rates by 20%.",
    ],
    icon: React.createElement(CgWorkAlt),
    date: "Sep 2022 - Jan 2023",
  },
  {
    title: "Associate Software Engineer",
    location: "DP Infotech (Pvt) Ltd. · Colombo, SL",
    description:
      "Built the core of the water park's management system and several modules of the ERP system.",
    points: [
      "Designed and developed core modules of the Pearl Bay Water Park Management System across the full lifecycle: common frontend fields, helpers, auth filters, controllers and models (React, Node.js, Redux, Express, MongoDB, Azure).",
      "Built the ERP Imports module, improving import process efficiency by 35% over the legacy module (C#, .NET Core, jQuery, Oracle PL/SQL).",
      "Developed the ERP Workshop module, reducing user processing time by 40% (C#, .NET Core, jQuery, Oracle PL/SQL).",
      "Created a shared helper/search module with lazy loading to improve performance and user experience (React, Node.js, Redux, MongoDB).",
      "Built an attendance system for remote work check-ins (C#, .NET Core, jQuery, Oracle PL/SQL).",
      "Developed a scheduler to sync data between MongoDB and Oracle DB, improving system efficiency by 60% (Node.js, MongoDB, Oracle PL/SQL).",
      "Implemented a common SMS and email notification endpoint for customer transactions, improving customer engagement by 15% (Node.js, MongoDB).",
    ],
    icon: React.createElement(CgWorkAlt),
    date: "Oct 2020 - Aug 2022",
  },
  {
    title: "Trainee Software Engineer",
    location: "DP Infotech (Pvt) Ltd. · Colombo, SL",
    description:
      "Started as a trainee building and fixing parts of the ERP system.",
    points: [
      "Implemented the Technical module in the ERP system (C#, .NET Core, JavaScript, jQuery, Oracle PL/SQL).",
      "Debugged and integrated legacy Visual Basic systems into the ERP, aligning them with business processes.",
    ],
    icon: React.createElement(CgWorkAlt),
    date: "Nov 2019 - Sep 2020",
  },
  {
    title: "B.Sc. (Hons) in Information Technology",
    location: "Sri Lanka Institute of Information Technology \u00b7 Colombo, SL",
    description: "Specialized in Software Engineering.",
    points: [],
    icon: React.createElement(LuGraduationCap),
    date: "2017 - 2021",
  },
] as const;

export const projectsData = [
  {
    title: "Adv. Legal Document Analysis Tool",
    description:
      "Created a tool to help legal professionals to analyze, clarify points, provide summarizations from the legal documents.",
    tags: ["React", "Node.js", "Python", "Flask", "RAG", "GPT-4", "MongoDB", "Azure"],
    // imageUrl: corpcommentImg,
    githubUrl: "https://github.com/Thamaltw97/Advanced-Legal-Document-Analysis-Tool",
    exploreUrl: "https://thamal1997.wixsite.com/codebreakers",
  },
  {
    title: "Mahaweli Agricultural App",
    description:
      "Developed an Intelligent System for Agriculture in Sri Lanka as a research project, provided healthiness levels using image capturing to help farmers and relevant parties.",
    tags: ["Android", "Java", "Python", "Machine Learning", "TensorFlow", "Image Classification", "MS SQL"],
    githubUrl: "https://github.com/Thamaltw97/Mahaweli-Agricultural-App",
    exploreUrl: "",
  },
  {
    title: "Lucy Crypt",
    description:
      "Developed an app that includes Blockchain connection, MetaMask pairing, Smart contract interaction to send Ethereum with solidity code.",
    tags: ["React", "Web 3.0", "Blockchain", "Solidity", "Smart Contract"],
    githubUrl: "https://github.com/Thamaltw97/Lucy-Crypt-Web3.0",
    exploreUrl: "https://luci-crypt.netlify.app/",
  },
  {
    title: "Parcel Delivery Application",
    description:
      "Implemented an Android app for a parcel delivery system that can be used by senders, drivers, and admins with specific roles.",
    tags: ["Android", "Java", "Spring Boot"],
    githubUrl: "https://github.com/Thamaltw97/Parcel-Delivery-App",
    exploreUrl: "",
  },
  {
    title: "Fire Alarm Monitoring System",
    description:
      "Developed a fire alarm monitoring system prototype for an undergrad project, including the web client, desktop client for admins.",
    tags: ["React", "Node.js", "RMI", "C#", "Java"],
    githubUrl: "https://github.com/Thamaltw97/Fire-Alarm-Monitoring-System-SLIIT",
    exploreUrl: "https://www.youtube.com/watch?v=Bx7n9zJnrBs&t=385s",
  },
] as const;

export const skillsData = [
  "React",
  "Next.js",
  "TypeScript",
  "JavaScript",
  "Redux",
  "HTML",
  "CSS",
  "C#",
  ".NET",
  "Node.js",
  "Express",
  "REST APIs",
  "SQL Server",
  "Oracle",
  "MySQL",
  "MongoDB",
  "Python",
  "Java",
  "Azure",
  "AWS",
  "Git",
  "GitHub",
  "Bitbucket",
  "CI/CD",
  "Jenkins",
  "JIRA",
  "Nginx",
  "Agile",
] as const;
