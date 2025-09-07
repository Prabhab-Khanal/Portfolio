// src/pages/ProjectDetail.jsx
import React, { useEffect, useMemo, useRef, useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import projects from "../data/projects";

const PALETTE = {
  ink: "#353535",
  teal: "#3C6E71",
  white: "#FFFFFF",
  gray: "#D9D9D9",
  navy: "#284B63",
};

const PLACEHOLDER =
  "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=1200&auto=format&fit=crop";

export default function ProjectDetail() {
  const { slug } = useParams();
  const navigate = useNavigate();

  const project = projects.find((p) => p?.slug === slug);

  if (!project) {
    return (
      <main className="py-16">
        <div className="mx-auto max-w-6xl px-4 text-center">
          <h1 className="text-3xl font-bold" style={{ color: PALETTE.navy }}>
            Project not found
          </h1>
          <button
            onClick={() => navigate(-1)}
            className="mt-6 rounded-xl px-4 py-2 text-sm font-medium shadow-sm transition active:translate-y-px"
            style={{
              backgroundColor: PALETTE.white,
              color: PALETTE.navy,
              border: `1px solid ${PALETTE.gray}`,
            }}
          >
            Go Back
          </button>
        </div>
      </main>
    );
  }

  // Build robust images list
  const images = useMemo(() => {
    if (Array.isArray(project.images) && project.images.length > 0)
      return project.images;
    if (project.cover) return [project.cover];
    return [PLACEHOLDER];
  }, [project]);

  return (
    <main style={{ background: PALETTE.white }}>
      {/* ===== HEADER ===== */}
      <section className="py-16">
        <div className="mx-auto max-w-6xl px-4 text-center">
          <h1
            className="text-4xl font-bold tracking-tight"
            style={{ color: PALETTE.navy }}
          >
            {project.title}
          </h1>
          <p className="mt-2 text-lg" style={{ color: PALETTE.ink }}>
            {(project.tags || []).join(" • ")}{" "}
            {project.year ? `| ${project.year}` : ""}
          </p>
          <div
            className="mt-4 h-1 w-24 mx-auto rounded-full"
            style={{ background: PALETTE.teal }}
          />
        </div>
      </section>

      {/* ===== MAIN CONTENT ===== */}
      <section className="pb-20">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 md:grid-cols-3">
          {/* Left: gallery + description */}
          <div className="md:col-span-2">
            <Gallery images={images} palette={PALETTE} title={project.title} />

            {/* Description */}
            {project.body ? (
              <article className="prose mt-6 max-w-none">
                <p
                  style={{
                    color: PALETTE.ink,
                    lineHeight: 1.8,
                    whiteSpace: "pre-wrap",
                  }}
                >
                  {project.body}
                </p>
              </article>
            ) : null}
          </div>

          {/* Right: details */}
          <aside className="space-y-6">
            {/* Links */}
            {(project.links?.demo || project.links?.code) && (
              <div
                className="rounded-2xl border p-4"
                style={{ borderColor: PALETTE.gray }}
              >
                <h3 className="font-semibold" style={{ color: PALETTE.navy }}>
                  Links
                </h3>
                <div className="mt-3 flex flex-wrap gap-3">
                  {project.links?.demo && (
                    <a
                      href={project.links.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="rounded-xl px-4 py-2 text-sm font-medium shadow-sm transition active:translate-y-px"
                      style={{
                        backgroundColor: PALETTE.teal,
                        color: PALETTE.white,
                      }}
                    >
                      Live
                    </a>
                  )}
                  {project.links?.code && (
                    <a
                      href={project.links.code}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="rounded-xl px-4 py-2 text-sm font-medium shadow-sm transition active:translate-y-px"
                      style={{
                        backgroundColor: PALETTE.white,
                        color: PALETTE.navy,
                        border: `1px solid ${PALETTE.gray}`,
                      }}
                    >
                      Code
                    </a>
                  )}
                </div>
              </div>
            )}

            {/* Stack */}
            {Array.isArray(project.stack) && project.stack.length > 0 && (
              <div
                className="rounded-2xl border p-4"
                style={{ borderColor: PALETTE.gray }}
              >
                <h3 className="font-semibold" style={{ color: PALETTE.navy }}>
                  Tech Stack
                </h3>
                <ul
                  className="mt-3 list-disc pl-5 text-sm"
                  style={{ color: PALETTE.ink }}
                >
                  {project.stack.map((tech) => (
                    <li key={tech}>{tech}</li>
                  ))}
                </ul>
              </div>
            )}

            {/* Back button */}
            <div>
              <Link
                to="/projects"
                className="rounded-xl px-4 py-2 text-sm font-medium shadow-sm transition active:translate-y-px"
                style={{
                  backgroundColor: PALETTE.white,
                  color: PALETTE.navy,
                  border: `1px solid ${PALETTE.gray}`,
                }}
              >
                ← Back to Projects
              </Link>
            </div>
          </aside>
        </div>
      </section>
    </main>
  );
}

/* ---------- Gallery component ---------- */
function Gallery({ images, palette, title }) {
  const [idx, setIdx] = useState(0);
  const [paused, setPaused] = useState(false);
  const mainRef = useRef(null);

  // Auto-advance every 3.5s
  useEffect(() => {
    if (images.length <= 1 || paused) return;
    const t = setInterval(() => setIdx((i) => (i + 1) % images.length), 3500);
    return () => clearInterval(t);
  }, [images.length, paused]);

  // Keyboard navigation
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "ArrowRight") setIdx((i) => (i + 1) % images.length);
      if (e.key === "ArrowLeft")
        setIdx((i) => (i - 1 + images.length) % images.length);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [images.length]);

  // Swipe support
  const drag = useRef({ active: false, startX: 0, delta: 0 });
  const start = (x) => {
    drag.current = { active: true, startX: x, delta: 0 };
  };
  const move = (x) => {
    if (!drag.current.active) return;
    drag.current.delta = x - drag.current.startX;
  };
  const end = () => {
    if (!drag.current.active) return;
    const d = drag.current.delta;
    drag.current.active = false;
    const threshold = 40;
    if (d < -threshold) setIdx((i) => (i + 1) % images.length);
    if (d > threshold) setIdx((i) => (i - 1 + images.length) % images.length);
  };

  return (
    <div className="w-full">
      {/* Main image area */}
      <div
        ref={mainRef}
        className="relative w-full overflow-hidden rounded-3xl border bg-[rgb(248,248,248)]"
        style={{ borderColor: palette.gray }}
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        onPointerDown={(e) => start(e.clientX)}
        onPointerMove={(e) => move(e.clientX)}
        onPointerUp={end}
        onPointerCancel={end}
        onPointerLeave={end}
      >
        <div className="relative h-[360px] sm:h-[440px] lg:h-[520px]">
          {images.map((src, i) => (
            <img
              key={i}
              src={src}
              alt={`${title || "Project"} image ${i + 1}`}
              className={`absolute inset-0 h-full w-full object-contain transition-opacity duration-700 ${
                i === idx ? "opacity-100" : "opacity-0"
              }`}
            />
          ))}
        </div>

        {/* gradient ring */}
        <span
          aria-hidden
          className="pointer-events-none absolute inset-0 rounded-3xl ring-1 ring-black/5"
        />

        {/* Dots */}
        {images.length > 1 && (
          <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-1.5">
            {images.map((_, i) => (
              <button
                key={i}
                onClick={() => setIdx(i)}
                aria-label={`Go to image ${i + 1}`}
                className="h-2.5 w-2.5 rounded-full transition"
                style={{
                  background: i === idx ? palette.teal : palette.gray,
                  opacity: i === idx ? 1 : 0.85,
                }}
              />
            ))}
          </div>
        )}
      </div>

      {/* Thumbnails */}
      {images.length > 1 && (
        <div className="mt-4 grid grid-cols-4 sm:grid-cols-6 md:grid-cols-8 gap-2">
          {images.map((src, i) => (
            <button
              key={i}
              onClick={() => setIdx(i)}
              className="relative aspect-[4/3] overflow-hidden rounded-lg border"
              style={{
                borderColor: i === idx ? palette.teal : palette.gray,
                boxShadow:
                  i === idx ? `0 0 0 2px ${palette.teal} inset` : "none",
              }}
            >
              <img
                src={src}
                alt={`${title || "Project"} thumbnail ${i + 1}`}
                className="h-full w-full object-cover"
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
