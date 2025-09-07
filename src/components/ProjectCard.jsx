// src/components/ProjectCard.jsx
import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";

const PALETTE = {
  ink: "#353535",
  teal: "#3C6E71",
  white: "#FFFFFF",
  gray: "#D9D9D9",
  navy: "#284B63",
};

const PLACEHOLDER =
  "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=1200&auto=format&fit=crop";

export default function ProjectCard({ project }) {
  if (!project) return null;

  const imgs =
    Array.isArray(project.images) && project.images.length > 0
      ? project.images
      : project.cover
      ? [project.cover]
      : [PLACEHOLDER];

  const [index, setIndex] = useState(0);

  // Auto-slide every 3s
  useEffect(() => {
    if (imgs.length <= 1) return;
    const interval = setInterval(() => {
      setIndex((i) => (i + 1) % imgs.length);
    }, 3000);
    return () => clearInterval(interval);
  }, [imgs.length]);

  return (
    <article
      className="rounded-2xl border bg-white shadow-sm hover:shadow-md transition overflow-hidden"
      style={{ borderColor: PALETTE.gray }}
    >
      {/* Auto slideshow */}
      <div className="relative w-full h-48 overflow-hidden bg-gray-100">
        {imgs.map((src, i) => (
          <img
            key={i}
            src={src}
            alt={`${project.title || "Project"} screenshot ${i + 1}`}
            className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ${
              i === index ? "opacity-100" : "opacity-0"
            }`}
          />
        ))}

        {/* Dots */}
        {imgs.length > 1 && (
          <div className="absolute bottom-2 left-1/2 -translate-x-1/2 flex gap-1">
            {imgs.map((_, i) => (
              <span
                key={i}
                className={`h-2 w-2 rounded-full transition ${
                  i === index ? "bg-teal-600" : "bg-gray-300"
                }`}
              />
            ))}
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-4">
        <h3
          className="text-lg font-semibold mb-1"
          style={{ color: PALETTE.navy }}
        >
          {project.title || "Untitled Project"}
        </h3>
        <p className="text-sm mb-3 line-clamp-3" style={{ color: PALETTE.ink }}>
          {project.summary || "—"}
        </p>

        <div className="flex flex-wrap gap-1 mb-3">
          {(project.tags || []).map((tag) => (
            <span
              key={tag}
              className="px-2 py-0.5 text-xs rounded-full"
              style={{ background: PALETTE.gray, color: PALETTE.navy }}
            >
              {tag}
            </span>
          ))}
        </div>

        {project.slug ? (
          <Link
            to={`/projects/${project.slug}`}
            className="inline-block mt-2 text-sm font-medium hover:underline"
            style={{ color: PALETTE.teal }}
          >
            View Project →
          </Link>
        ) : null}
      </div>
    </article>
  );
}
