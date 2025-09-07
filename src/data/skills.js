// src/data/skills.js
// Structured skill data for a tree-style SkillsSection (no slider).
// NOTE: Contains only the items you approved—no extras added.

export const SKILLS_SECTIONS = [
  {
    title: "Programming Languages",
    items: ["Python", "Java", "JavaScript", "C#"],
  },
  {
    title: "Frontend",
    items: ["HTML5", "CSS3", "React", "Next.js", "Blazor", ".NET MAUI"],
  },
  {
    title: "Backend",
    items: ["Django (Python)", "ASP.NET Core Web API (.NET/C#)", "REST APIs"],
  },
  {
    title: "Databases",
    children: [
      {
        title: "Relational",
        items: ["MySQL", "PostgreSQL", "Oracle", "SQL (queries, joins, indexing)"],
      },
      {
        title: "NoSQL",
        items: ["MongoDB"],
      },
    ],
  },
  {
    title: "Data & ML — Tools/Libraries",
    items: ["pandas", "NumPy", "SciPy", "scikit-learn", "XGBoost", "TensorFlow", "Keras", "PyTorch", "OpenCV"],
  },
  {
    title: "Data & ML — Algorithms",
    children: [
      {
        title: "Supervised",
        children: [
          {
            title: "Classification",
            items: ["Logistic Regression", "Decision Tree", "Random Forest", "Gradient Boosting (XGBoost)", "SVM", "k-NN", "Naive Bayes"],
          },
          {
            title: "Regression",
            items: ["Linear Regression", "Decision Tree", "Random Forest", "Gradient Boosting (XGBoost)"],
          },
        ],
      },
      {
        title: "Unsupervised",
        children: [
          {
            title: "Clustering",
            items: ["k-means"],
          },
        ],
      },
    ],
  },
  {
    title: "QA & Testing",
    items: [
      "Manual Testing",
      "Unit Testing (pytest / JUnit)",
      "Integration (Cypress)",
      "API Testing (Postman)",
      "Performance Testing (JMeter)",
    ],
  },
  {
    title: "SDLC & Process",
    items: [
      "Agile",
      "Waterfall",
      "Scrum",
      "XP",
      "FDD",
      "Kanban",
      "Spiral",
      "Iterative",
      "Incremental",
      "Prototyping",
      "RAD",
      "RUP",
      
      
    ],
  },
  {
    title: "System Design",
    items: [
      "Requirements & User Stories",
      "Database Design & Normalization",
      "Data Modeling",
      "High-Level Architecture",
      "Use Case ",
      "DFD", //DFD / Sequence / Collaboration (Communication) Diagrams"
      "Flowchart",
      "Sequence",
      "Collaboration (Communication)",
      "ERD",
      "CI/CD (GitHub Actions)",
      "Documentation",
    ],
  },
  {
    title: "Architecture",
    items: ["Microservices", "Client-Server"],
  },
  {
    title: "UI / UX",
    items: ["Wireframing (Balsamiq)", "Prototyping (Figma)"],
  },
  {
    title: "Embedded / IoT",
    items: ["Arduino", "ESP32"],
  },
];

export default SKILLS_SECTIONS;
