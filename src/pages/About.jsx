import React from "react";
import { Link } from "react-router-dom";

const PALETTE = {
  ink: "#353535", // main text
  teal: "#3C6E71", // highlight
  white: "#FFFFFF", // background
  gray: "#D9D9D9", // border
  navy: "#284B63", // headings
};

export default function About() {
  return (
    <main>
      {/* ===== HEADER SECTION ===== */}
      <section className="py-16 bg-white">
        <div className="mx-auto max-w-6xl px-4 text-center">
          <h1 className="text-4xl font-bold" style={{ color: PALETTE.navy }}>
            About Me
          </h1>
          <p className="mt-2 text-lg" style={{ color: PALETTE.ink }}>
            Learn more about who I am, what I do, and what drives me.
          </p>
        </div>
      </section>

      {/* ===== MAIN BIO SECTION ===== */}
      <section className="py-16">
        <div className="mx-auto grid max-w-6xl items-start gap-10 px-4 md:grid-cols-2">
          {/* Left column: photo */}
          <div className="relative">
            <div
              className="absolute -left-6 -top-6 h-64 w-64 rounded-full"
              style={{ background: PALETTE.teal, opacity: 0.15 }}
            />
            <img
              src="https://images.unsplash.com/photo-1527980965255-d3b416303d12?w=800&auto=format&fit=crop"
              alt="Your portrait"
              className="relative z-10 rounded-3xl shadow-lg"
            />
          </div>

          {/* Right column: bio text */}
          <div>
            <h2
              className="text-2xl font-semibold"
              style={{ color: PALETTE.navy }}
            >
              Hello! I’m [Your Name]
            </h2>
            <p className="mt-4 leading-7" style={{ color: PALETTE.ink }}>
              I’m a frontend developer passionate about crafting fast,
              accessible, and visually appealing digital experiences. With a
              background in React, Tailwind, and modern JavaScript frameworks, I
              specialize in building products that blend design and engineering.
            </p>
            <p className="mt-4 leading-7" style={{ color: PALETTE.ink }}>
              Outside of coding, I enjoy exploring design systems, contributing
              to open-source, and experimenting with new tools that push the web
              forward. I believe technology should serve people and be
              delightful to use.
            </p>

            {/* Highlight box */}
            <div
              className="mt-6 rounded-2xl p-5"
              style={{ background: PALETTE.gray }}
            >
              <h3
                className="font-semibold text-lg"
                style={{ color: PALETTE.navy }}
              >
                Quick Facts
              </h3>
              <ul
                className="mt-2 list-disc pl-5 text-sm"
                style={{ color: PALETTE.ink }}
              >
                <li>🌍 Based in [Your City]</li>
                <li>💼 3+ years professional experience</li>
                <li>🎓 Graduate in [Your Degree / Field]</li>
                <li>⚡ Loves design systems & accessibility</li>
              </ul>
            </div>

            {/* CTA buttons */}
            <div className="mt-6 flex gap-3">
              <Link
                to="/resume"
                className="rounded-xl px-4 py-2 text-sm font-medium shadow-sm transition active:translate-y-px"
                style={{ backgroundColor: PALETTE.teal, color: PALETTE.white }}
              >
                View Resume
              </Link>
              <Link
                to="/contact"
                className="rounded-xl px-4 py-2 text-sm font-medium shadow-sm transition active:translate-y-px"
                style={{
                  backgroundColor: PALETTE.white,
                  color: PALETTE.navy,
                  border: `1px solid ${PALETTE.gray}`,
                }}
              >
                Contact Me
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
