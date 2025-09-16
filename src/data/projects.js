// src/data/projects.js

// ==== Audee ====
import a1 from "../assets/projects/audee/a1.png";
import a2 from "../assets/projects/audee/a2.png";
import a3 from "../assets/projects/audee/a3.png";

// ==== Diamond ====
import d1 from "../assets/projects/diamond/d1.png";
import d2 from "../assets/projects/diamond/d2.png";
import d3 from "../assets/projects/diamond/d3.png";
import d4 from "../assets/projects/diamond/d4.png";
import d5 from "../assets/projects/diamond/d5.png";
import d6 from "../assets/projects/diamond/d6.png";
import d7 from "../assets/projects/diamond/d7.png";
import d8 from "../assets/projects/diamond/d8.png";

// ==== Euro ====
import e1 from "../assets/projects/euro/e1.png";
import e2 from "../assets/projects/euro/e2.png";

// ==== Outspire ====
import o1 from "../assets/projects/outspire/o1.png";
import o2 from "../assets/projects/outspire/o2.png";
import o3 from "../assets/projects/outspire/o3.png";
import o4 from "../assets/projects/outspire/o4.png";
import o5 from "../assets/projects/outspire/o5.png";
import o6 from "../assets/projects/outspire/o6.png";
import o7 from "../assets/projects/outspire/o7.png";
import o8 from "../assets/projects/outspire/o8.png";
import o9 from "../assets/projects/outspire/o9.png";
import o10 from "../assets/projects/outspire/o10.png";
import o11 from "../assets/projects/outspire/o11.png";

// ==== Pustak (Bookstore) ====
import p1 from "../assets/projects/pustak/p1.png";
import p2 from "../assets/projects/pustak/p2.png";
import p3 from "../assets/projects/pustak/p3.png";
import p4 from "../assets/projects/pustak/p4.png";
import p5 from "../assets/projects/pustak/p5.png";
import p6 from "../assets/projects/pustak/p6.png";
import p7 from "../assets/projects/pustak/p7.png";
import p8 from "../assets/projects/pustak/p8.png";

// ==== Tanvi Tech ====
import t1 from "../assets/projects/tanvi/t1.png";
import t2 from "../assets/projects/tanvi/t2.png";

// ==== Task Management System ====
import tsk1 from "../assets/projects/task/t1.png";
import tsk2 from "../assets/projects/task/t2.png";
import tsk3 from "../assets/projects/task/t3.png";
import tsk4 from "../assets/projects/task/t4.png";
import tsk5 from "../assets/projects/task/t5.png";
import tsk6 from "../assets/projects/task/t6.png";

// ==== Finance Tracker ====
import f1 from "../assets/projects/fin/f1.png";
import f2 from "../assets/projects/fin/f2.png";
import f3 from "../assets/projects/fin/f3.png";
import f4 from "../assets/projects/fin/f4.png";
import f5 from "../assets/projects/fin/f5.png";


const projects = [
  {
    slug: "outspire",
    title: "Outspire",
    summary:
      "A social platform for outdoor enthusiasts with trails, posts, chat, and SOS features.",
    images: [o1, o2, o3, o4, o5, o6, o7, o8, o9, o10, o11],
    tags: ["React Native", "Django", "Websockets", "Postgres", "React" ],
    year: 2025,
    stack: ["React Native", "Django REST", "PostgreSQL", "React" ,"Websockets", "Redis"],
    body: `
      Outspire connects hikers and adventurers. Features include trail creation, post sharing, real-time chat, SOS alerts, notifications, and premium membership. Built as a full-stack mobile app with React Native and Django.
    `,
    links: {
      demo: "",
      code: "https://github.com/yourusername/outspire",
    },
  },
  {
    slug: "audee-home-appliances",
    title: "Audee Home Appliances",
    summary: "An ecommerce platform for electronic and home appliances.",
    images: [a1, a2, a3],
    tags: [ "Ecommerce", "Content Management System"],
    year: 2024,
    stack: ["Next JS", "Django", "MySQL", "cPanel", "SCRUM"],
    body: `
    An ecommerce website to browse, filter, and view appliances. Also a content management system where the admin can change all the content that is show in the website.`,
    links: {
      demo: "https://audeehome.com",
      code: "",
    },
  },
  // {
  //   slug: "farmers-loan-calculation",
  //   title: "Farmers Loan Calculation",
  //   summary: "A calculator app to assist farmers in planning and managing loans.",
  //   images: [], // add your screenshots here later
  //   tags: ["Finance", "Web App"],
  //   year: 2024,
  //   stack: ["React", "Express", "MySQL"],
  //   body: `
  //     A financial calculator tailored for farmers to simulate loan repayment schedules,
  //     interest calculations, and subsidy benefits.
  //   `,
  //   links: {
  //     demo: "",
  //     code: "https://github.com/yourusername/farmers-loan-calculation",
  //   },
  // },
  {
    slug: "pustak-bookstore",
    title: "Pustak Bookstore",
    summary: "An online bookstore to browse, buy, and review books.",
    images: [p1, p2, p3, p4, p5, p6, p7, p8],
    tags: ["Ecommerce", "Books"],
    year: 2023,
    stack: ["ASP.NET Core", "PostgresSQL", "React", "Prototype Model" ],
    body: `
      A full-stack bookstore project with user authentication, product catalog, cart, checkout,  admin and staff dashboard for inventory management.
    `,
    links: {
      demo: "",
      code: "https://github.com/Prabhab-Khanal/Book-Store",
    },
  },
  {
    slug: "finance-tracker",
    title: "Finance Tracker",
    summary: "Track income, expenses, and debts with charts and filters.",
    images: [f1,f2,f3,f4,f5], // add local images when ready
    tags: ["Blazor", "Finance"],
    year: 2025,
    stack: [".NET MAUI Blazor", "C#", "SQLite", "SCRUM"],
    body: `
      A cross-platform Blazor hybrid app to manage inflows, outflows, debts,
      and generate insights with tag filtering and reports.
    `,
    links: {
      demo: "",
      code: "https://github.com/Prabhab-Khanal/FinanceTracker",
    },
  },
  // {
  //   slug: "graphics-card-ecommerce",
  //   title: "Graphics Card Ecommerce",
  //   summary: "A niche ecommerce platform dedicated to selling GPUs.",
  //   images: [], // add local images when ready
  //   tags: ["Ecommerce", "Electronics"],
  //   year: 2023,
  //   stack: ["React", "Node.js", "MongoDB"],
  //   body: `
  //     A specialized ecommerce site for purchasing graphics cards with 
  //     product comparisons, reviews, and secure payments.
  //   `,
  //   links: {
  //     demo: "",
  //     code: "https://github.com/yourusername/graphics-card-ecommerce",
  //   },
  // },
  {
    slug: "diamond-price-prediction",
    title: "Diamond Price Prediction",
    summary: "A machine learning model to predict diamond prices.",
    images: [d1, d2, d3, d4, d5, d6, d7, d8],
    tags: ["ML", "Python", "Prediction"],
    year: 2024,
    stack: ["Python", "Pandas", "Scikit-learn"],
    body: `
      Built regression and ensemble models to predict diamond prices
      based on attributes like carat, cut, color, and clarity.
    `,
    links: {
      demo: "",
      code: "https://github.com/Prabhab-Khanal/Diamond-Price-Prediction",
    },
  },
  {
    slug: "task-management-system",
    title: "Task Management System",
    summary: "A kanban-style system for organizing tasks with drag-and-drop.",
    images: [tsk1, tsk2, tsk3, tsk4, tsk5, tsk6],
    tags: ["Tasks", "WinForms"],
    year: 2025,
    stack: ["Windows Forms", "Database", "Normalization", "Oracle", "SQL Developer", "SQL Modeller"],
    body: `
      A full task management app where users can create boards, add tasks,
      and move them between columns with drag-and-drop functionality.
    `,
    links: {
      demo: "",
      code: "",
    },
  },
  {
    slug: "euro-tours-travels",
    title: "Euro Tours and Travels",
    summary: "A travel agency platform for booking tours and managing itineraries.",
    images: [e1, e2],
    tags: ["Travel", "Booking"],
    year: 2024,
    stack: ["React", "Tailwind", "Django", "HTML"],
    body: `
      A web platform to browse European travel packages, book trips, and manage 
      itineraries with integrated payment options.
    `,
    links: {
      demo: "https://eurotourstravel.com",
      code: "",
    },
  },
  {
    slug: "tanvi-tech",
    title: "Tanvi Tech",
    summary: "A corporate website for Tanvi Tech showcasing services and portfolio.",
    images: [t1, t2],
    tags: ["Corporate", "Website"],
    year: 2023,
    stack: ["React", "Tailwind", "cPanel"],
    body: `
      Designed and developed the official site for Tanvi Tech. Includes company 
      profile, services, and contact pages with a modern, responsive design.
    `,
    links: {
      demo: "https://tanvitech.com.np",
      code: "",
    },
  },
];

export default projects;
