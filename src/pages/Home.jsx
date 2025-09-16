import React from "react";
import { Link } from "react-router-dom";
import ProjectCard from "../components/ProjectCard"; // our project card component

import SkillsSection from "../components/SkillsSection";
import CertificationsSection from "../components/CertificationsSection";

import projects from "../data/projects"; // project data (array of objects)
import { certifications } from "../data/certifications";
import { awards } from "../data/awards";

import profileImg from "../assets/profile/MUN1.png";

// Local palette (you can move this to CSS vars or Tailwind config later)
const PALETTE = {
  ink: "#353535",
  teal: "#3C6E71",
  white: "#FFFFFF",
  gray: "#D9D9D9",
  navy: "#284B63",
};

export default function Home() {
  return (
    <main>
      {/* ===== HERO SECTION ===== */}
      <section className="py-8">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 md:grid-cols-2">
          {/* Left side: intro text */}
          <div>
            <span
              className="inline-block rounded-full border px-3 py-1 text-sm"
              style={{ color: PALETTE.ink, borderColor: PALETTE.teal }}
            >
              Available for work
            </span>

            <h1
              className="mt-4 text-4xl font-extrabold leading-tight md:text-5xl"
              style={{ color: PALETTE.navy }}
            >
              Hello, I’m{" "}
              <span style={{ color: PALETTE.teal }}>Prabhab Khanal</span>
            </h1>

            <p className="mt-3 text-lg" style={{ color: PALETTE.ink }}>
              I’m a motivated problem-solver who enjoys turning ideas into
              clear, usable results. I work carefully, communicate well, and
              keep learning to improve my craft. Here you’ll find selected work
              that shows my process, attention to detail, and commitment to
              delivering quality.
            </p>

            <div className="mt-6 flex gap-3">
              {/* Button → Contact page */}
              <Link
                to="/contact"
                className="rounded-xl px-4 py-2 text-sm font-medium shadow-sm transition active:translate-y-px"
                style={{ backgroundColor: PALETTE.teal, color: PALETTE.white }}
              >
                Contact Me
              </Link>

              {/* Button → Projects page */}
              <Link
                to="/projects"
                className="rounded-xl px-4 py-2 text-sm font-medium shadow-sm transition active:translate-x-px"
                style={{
                  backgroundColor: PALETTE.white,
                  color: PALETTE.navy,
                  border: `1px solid ${PALETTE.gray}`,
                }}
              >
                View Projects
              </Link>
            </div>
          </div>

          {/* Right side: profile image */}
          <div className="relative">
            <div
              className="absolute -left-0 -bottom-10  h-72 w-72 rounded-full"
              style={{ background: PALETTE.teal, opacity: 0.2 }}
            />
            {/* Decorative teal circle */}
            <div
              className="absolute -right-0 -bottom-10 h-72 w-72 rounded-full"
              style={{ background: PALETTE.navy, opacity: 0.5 }}
            />
            <div
              className="absolute -left-0 -top-0  h-72 w-72 rounded-full"
              style={{ background: PALETTE.gray, opacity: 0.8 }}
            />
            {/* Decorative teal circle */}
            <div
              className="absolute -right-0 -top-0 h-72 w-72 rounded-full"
              style={{ background: PALETTE.ink, opacity: 0.5 }}
            />
            {/* Replace with your own image */}
            <img
              src={profileImg}
              alt="Profile"
              className="relative rounded-3xl "
            />
          </div>
        </div>
      </section>

      {/* ===== PROJECTS PREVIEW ===== */}
      <section className="py-16" style={{ background: PALETTE.white }}>
        <div className="mx-auto max-w-6xl px-4">
          <h2
            className="text-4xl font-extrabold text-center"
            style={{ color: PALETTE.navy }}
          >
            Featured Projects
          </h2>
          <p
            className="mt-1 text-center font-bold text-2xl"
            style={{ color: PALETTE.ink }}
          >
            A quick look at some of my work
          </p>

          <div className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {/* Show first 3 projects in compact mode */}
            {projects.slice(0, 3).map((p) => (
              <ProjectCard key={p.slug} project={p} compact />
            ))}
          </div>

          <div className="mt-6 flex justify-center ">
            <Link
              to="/projects"
              className="rounded-xl px-4 py-2 text-sm font-medium shadow-sm transition active:translate-y-px justify-center"
              style={{
                backgroundColor: PALETTE.white,
                color: PALETTE.navy,
                border: `1px solid ${PALETTE.gray}`,
              }}
            >
              See All Projects →
            </Link>
          </div>
        </div>
      </section>

      {/* ===== ABOUT PREVIEW ===== */}
      <section className="py-16 " id="about">
        <div className="mx-auto max-w-6xl px-4">
          <h2
            className="text-4xl font-extrabold text-center"
            style={{ color: PALETTE.navy }}
          >
            About Me
          </h2>
          <p
            className="mt-1 text-center font-bold text-2xl"
            style={{ color: PALETTE.ink }}
          >
            A little introduction
          </p>

          <p className="mt-6 leading-7" style={{ color: PALETTE.ink }}>
            I am a passionate software developer with hands-on experience in
            building full-stack web and mobile applications. My expertise spans
            Python (Django), React, React Native, and data-driven solutions, and
            I enjoy creating projects that are both user-friendly and impactful.
            I have also worked on machine learning models and content management
            systems during academic and internship projects. Beyond coding, I
            value continuous learning, collaboration, and solving real-world
            problems through technology.
          </p>

          <div className="mt-6">
            {/* <Link
              to="/about"
              className="rounded-xl px-4 py-2 text-sm font-medium shadow-sm transition active:translate-y-px"
              style={{
                backgroundColor: PALETTE.white,
                color: PALETTE.navy,
                border: `1px solid ${PALETTE.gray}`,
              }}
            >
              Read More →
            </Link> */}
          </div>
        </div>
      </section>

      {/* ===== SKILLS SECTION ===== */}
      <section
        className="py-16"
        id="skills"
        style={{ background: PALETTE.white }}
      >
        <div className="mx-auto max-w-6xl px-4">
          <h2
            className="text-4xl font-extrabold text-center"
            style={{ color: PALETTE.navy }}
          >
            Skills
          </h2>
          <p
            className="mt-1 text-center font-bold text-2xl"
            style={{ color: PALETTE.ink }}
          >
            Technologies I work with
          </p>

          {/* Skills grid */}
          <SkillsSection palette={PALETTE} />
        </div>
      </section>

      {/* ===== CERTIFICATIONS SECTION ===== */}
      <section
        className="py-16"
        id="certifications"
        style={{ background: PALETTE.white }}
      >
        <div className="mx-auto max-w-6xl px-4">
          <h2
            className="text-4xl font-extrabold text-center"
            style={{ color: PALETTE.navy }}
          >
            Certifications
          </h2>
          <p
            className="mt-1 text-center font-bold text-2xl"
            style={{ color: PALETTE.ink }}
          >
            Proof of my skills and learning
          </p>

          <CertificationsSection
            palette={PALETTE}
            certifications={certifications}
          />
        </div>
      </section>

      {/* ===== AWARDS & ACHIEVEMENTS SECTION ===== */}
      <section
        className="py-20 relative"
        id="awards"
        style={{ background: PALETTE.white }}
      >
        <div className="mx-auto max-w-6xl px-4">
          {/* Heading */}
          <div className="text-center">
            <h2
              className="text-4xl font-extrabold tracking-tight"
              style={{ color: PALETTE.navy }}
            >
              Awards & Achievements
            </h2>
            <p
              className="mt-2 text-lg font-medium"
              style={{ color: PALETTE.ink }}
            >
              Recognitions I’ve earned along the way
            </p>
            <div
              className="mt-3 w-24 h-1 mx-auto rounded-full"
              style={{ background: PALETTE.teal }}
            />
          </div>

          {/* Grid of Awards */}
          <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-2">
            {awards.map((award, idx) => (
              <article
                key={award.id}
                className="group relative rounded-2xl border bg-white p-6 shadow-md hover:shadow-lg transition transform hover:-translate-y-1"
                style={{ borderColor: PALETTE.gray }}
              >
                {/* Subtle glow on hover */}
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-tr from-transparent to-[rgba(15,163,177,0.08)] opacity-0 group-hover:opacity-100 transition" />

                {/* Logo */}
                <div className="flex justify-center">
                  <img
                    src={award.image}
                    alt={award.title}
                    className="h-20 object-contain"
                  />
                </div>

                {/* Title */}
                <h3
                  className="mt-4 text-xl font-semibold text-center"
                  style={{ color: PALETTE.navy }}
                >
                  {award.title}
                </h3>

                {/* Issuer & Date */}
                <p
                  className="mt-1 text-sm text-center italic"
                  style={{ color: PALETTE.ink }}
                >
                  {award.issuer} • {award.date}
                </p>

                {/* Description */}
                <p
                  className="mt-3 text-sm text-center leading-relaxed"
                  style={{ color: PALETTE.ink }}
                >
                  {award.description}
                </p>

                {/* Learn More / Link */}
                {award.link && (
                  <div className="mt-4 flex justify-center">
                    <a
                      href={award.link}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-block rounded-lg border px-4 py-1.5 text-sm font-medium transition hover:scale-105"
                      style={{
                        borderColor: PALETTE.teal,
                        color: PALETTE.teal,
                        background: PALETTE.white,
                      }}
                    >
                      View Details →
                    </a>
                  </div>
                )}
              </article>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
