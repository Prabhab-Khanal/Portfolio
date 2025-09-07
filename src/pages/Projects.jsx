// src/pages/Projects.jsx
import React from "react";
import ProjectCard from "../components/ProjectCard"; // card component
import projects from "../data/projects"; // array of projects

const PALETTE = {
  ink: "#353535", // text
  teal: "#3C6E71", // accent
  white: "#FFFFFF", // background
  gray: "#D9D9D9", // border
  navy: "#284B63", // headings
};

export default function Projects() {
  return (
    <main style={{ background: PALETTE.white }}>
      {/* ===== HEADER SECTION ===== */}
      <section className="py-16">
        <div className="mx-auto max-w-6xl px-4 text-center">
          <h1
            className="text-4xl font-bold tracking-tight"
            style={{ color: PALETTE.navy }}
          >
            My Projects
          </h1>
          <p
            className="mt-3 text-lg max-w-2xl mx-auto"
            style={{ color: PALETTE.ink }}
          >
            A showcase of my work — from personal experiments to professional
            builds. Each project includes details about the stack, features, and
            links to explore further.
          </p>
          <div
            className="mt-4 h-1 w-24 mx-auto rounded-full"
            style={{ background: PALETTE.teal }}
          />
        </div>
      </section>

      {/* ===== PROJECTS GRID ===== */}
      <section className="pb-20">
        <div className="mx-auto max-w-6xl px-4">
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {projects.filter(Boolean).map((p) => (
              <ProjectCard key={p.slug || Math.random()} project={p} />
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
