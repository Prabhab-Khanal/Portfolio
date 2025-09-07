import React from "react";

const PALETTE = {
  ink: "#353535", // text
  teal: "#3C6E71", // primary accent
  white: "#FFFFFF", // background
  gray: "#D9D9D9", // borders
  navy: "#284B63", // headings
};

export default function Resume() {
  // Simple data blocks so you can edit content quickly
  const experience = [
    {
      role: "Frontend Developer",
      company: "Acme Co.",
      period: "2023 — Present",
      bullets: [
        "Built reusable React components and design system primitives.",
        "Improved Lighthouse performance to 95+ across key pages.",
        "Led accessibility audit; resolved 30+ WCAG issues.",
      ],
    },
    {
      role: "Web Developer",
      company: "Studio XYZ",
      period: "2021 — 2023",
      bullets: [
        "Delivered 12+ responsive marketing sites using React & Tailwind.",
        "Integrated analytics and SEO best practices for organic growth.",
        "Collaborated with designers to ship pixel-perfect UI.",
      ],
    },
  ];

  const education = [
    {
      degree: "B.Sc. in Computer Science",
      school: "Your University",
      period: "2017 — 2021",
      details: ["Coursework: Data Structures, Web Dev, HCI, Databases"],
    },
  ];

  const certifications = [
    "Google Analytics Certification (2024)",
    "WCAG Accessibility Foundations (2023)",
  ];

  const skills = [
    {
      h: "Frontend",
      items: ["React", "TypeScript", "Next.js", "Tailwind", "Vite"],
    },
    { h: "Testing", items: ["Jest", "RTL", "Cypress", "Playwright"] },
    { h: "Tooling", items: ["Vercel", "GitHub Actions", "Figma", "Firebase"] },
  ];

  return (
    <main>
      {/* ===== HEADER ===== */}
      <section className="py-16 bg-white">
        <div className="mx-auto max-w-6xl px-4 text-center">
          <h1 className="text-4xl font-bold" style={{ color: PALETTE.navy }}>
            Resume
          </h1>
          <p className="mt-2 text-lg" style={{ color: PALETTE.ink }}>
            Experience, education, skills, and certifications.
          </p>

          {/* Download button — expects /public/resume.pdf */}
          <div className="mt-6">
            <a
              href="/resume.pdf"
              download
              className="rounded-xl px-4 py-2 text-sm font-medium shadow-sm transition active:translate-y-px"
              style={{ backgroundColor: PALETTE.teal, color: PALETTE.white }}
            >
              Download PDF
            </a>
          </div>
        </div>
      </section>

      {/* ===== CONTENT ===== */}
      <section className="py-10">
        <div className="mx-auto max-w-6xl px-4 grid gap-10 md:grid-cols-3">
          {/* Left rail (contact / quick info) */}
          <aside className="space-y-6 md:col-span-1">
            {/* Contact block */}
            <div
              className="rounded-2xl border p-5"
              style={{ borderColor: PALETTE.gray }}
            >
              <h2
                className="text-lg font-semibold"
                style={{ color: PALETTE.navy }}
              >
                Contact
              </h2>
              <ul
                className="mt-3 space-y-1 text-sm"
                style={{ color: PALETTE.ink }}
              >
                <li>Email: youremail@example.com</li>
                <li>Location: Your City, Country</li>
                <li>GitHub: github.com/yourusername</li>
                <li>LinkedIn: linkedin.com/in/yourusername</li>
              </ul>
            </div>

            {/* Skills summary */}
            <div
              className="rounded-2xl border p-5"
              style={{ borderColor: PALETTE.gray }}
            >
              <h2
                className="text-lg font-semibold"
                style={{ color: PALETTE.navy }}
              >
                Skills
              </h2>
              <div className="mt-3 grid gap-4">
                {skills.map((g) => (
                  <div key={g.h}>
                    <div className="font-medium" style={{ color: PALETTE.ink }}>
                      {g.h}
                    </div>
                    <div className="text-sm" style={{ color: PALETTE.ink }}>
                      {g.items.join(" • ")}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Certifications */}
            <div
              className="rounded-2xl border p-5"
              style={{ borderColor: PALETTE.gray }}
            >
              <h2
                className="text-lg font-semibold"
                style={{ color: PALETTE.navy }}
              >
                Certifications
              </h2>
              <ul
                className="mt-3 list-disc pl-5 text-sm"
                style={{ color: PALETTE.ink }}
              >
                {certifications.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
            </div>
          </aside>

          {/* Main column: Experience + Education */}
          <div className="md:col-span-2 space-y-10">
            {/* Experience timeline */}
            <section>
              <h2
                className="text-2xl font-semibold mb-4"
                style={{ color: PALETTE.navy }}
              >
                Experience
              </h2>
              <div className="space-y-6">
                {experience.map((job, idx) => (
                  <div
                    key={idx}
                    className="rounded-2xl border p-5"
                    style={{
                      borderColor: PALETTE.gray,
                      background: PALETTE.white,
                    }}
                  >
                    {/* Role & company */}
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <div
                        className="text-lg font-semibold"
                        style={{ color: PALETTE.navy }}
                      >
                        {job.role} •{" "}
                        <span
                          className="font-normal"
                          style={{ color: PALETTE.ink }}
                        >
                          {job.company}
                        </span>
                      </div>
                      <div className="text-sm" style={{ color: PALETTE.ink }}>
                        {job.period}
                      </div>
                    </div>
                    {/* Bullets */}
                    <ul
                      className="mt-3 list-disc pl-5 text-sm"
                      style={{ color: PALETTE.ink }}
                    >
                      {job.bullets.map((b, i) => (
                        <li key={i}>{b}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </section>

            {/* Education */}
            <section>
              <h2
                className="text-2xl font-semibold mb-4"
                style={{ color: PALETTE.navy }}
              >
                Education
              </h2>
              <div className="space-y-6">
                {education.map((ed, idx) => (
                  <div
                    key={idx}
                    className="rounded-2xl border p-5"
                    style={{
                      borderColor: PALETTE.gray,
                      background: PALETTE.white,
                    }}
                  >
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <div
                        className="text-lg font-semibold"
                        style={{ color: PALETTE.navy }}
                      >
                        {ed.degree} •{" "}
                        <span
                          className="font-normal"
                          style={{ color: PALETTE.ink }}
                        >
                          {ed.school}
                        </span>
                      </div>
                      <div className="text-sm" style={{ color: PALETTE.ink }}>
                        {ed.period}
                      </div>
                    </div>
                    {ed.details?.length > 0 && (
                      <ul
                        className="mt-3 list-disc pl-5 text-sm"
                        style={{ color: PALETTE.ink }}
                      >
                        {ed.details.map((d, i) => (
                          <li key={i}>{d}</li>
                        ))}
                      </ul>
                    )}
                  </div>
                ))}
              </div>
            </section>
          </div>
        </div>
      </section>
    </main>
  );
}
