import React from "react";

const PALETTE = {
  ink: "#353535", // text
  teal: "#3C6E71", // button / accent
  white: "#FFFFFF", // background
  gray: "#D9D9D9", // border
  navy: "#284B63", // headings
};

export default function Contact() {
  return (
    <main>
      {/* ===== HEADER ===== */}
      <section className="py-16 bg-white">
        <div className="mx-auto max-w-6xl px-4 text-center">
          <h1 className="text-4xl font-bold" style={{ color: PALETTE.navy }}>
            Contact Me
          </h1>
          <p className="mt-2 text-lg" style={{ color: PALETTE.ink }}>
            Have a question or a project idea? Let’s talk.
          </p>
        </div>
      </section>

      {/* ===== FORM & CONTACT INFO ===== */}
      <section className="py-16">
        <div className="mx-auto grid max-w-6xl gap-12 px-4 md:grid-cols-2">
          {/* Left: Contact form */}
          <form
            className="space-y-4"
            onSubmit={(e) => {
              e.preventDefault();
              alert("Form submission is not yet connected.");
            }}
          >
            {/* Name field */}
            <div>
              <label
                className="block text-sm mb-1"
                style={{ color: PALETTE.navy }}
              >
                Name
              </label>
              <input
                type="text"
                placeholder="Your name"
                required
                className="w-full rounded-xl border p-3"
                style={{ borderColor: PALETTE.gray }}
              />
            </div>

            {/* Email field */}
            <div>
              <label
                className="block text-sm mb-1"
                style={{ color: PALETTE.navy }}
              >
                Email
              </label>
              <input
                type="email"
                placeholder="you@example.com"
                required
                className="w-full rounded-xl border p-3"
                style={{ borderColor: PALETTE.gray }}
              />
            </div>

            {/* Message field */}
            <div>
              <label
                className="block text-sm mb-1"
                style={{ color: PALETTE.navy }}
              >
                Message
              </label>
              <textarea
                rows="6"
                placeholder="Your message"
                required
                className="w-full rounded-xl border p-3"
                style={{ borderColor: PALETTE.gray }}
              />
            </div>

            {/* Submit button */}
            <button
              type="submit"
              className="rounded-xl px-4 py-2 text-sm font-medium shadow-sm transition active:translate-y-px"
              style={{ backgroundColor: PALETTE.teal, color: PALETTE.white }}
            >
              Send Message
            </button>
          </form>

          {/* Right: Contact info / socials */}
          <div>
            <h2
              className="text-2xl font-semibold"
              style={{ color: PALETTE.navy }}
            >
              Other ways to reach me
            </h2>
            <p className="mt-2 text-sm" style={{ color: PALETTE.ink }}>
              You can also connect with me directly:
            </p>

            <ul
              className="mt-6 space-y-3 text-sm"
              style={{ color: PALETTE.ink }}
            >
              <li>
                📧{" "}
                <a
                  href="mailto:youremail@example.com"
                  className="hover:underline"
                  style={{ color: PALETTE.teal }}
                >
                  youremail@example.com
                </a>
              </li>
              <li>
                💼{" "}
                <a
                  href="https://linkedin.com/in/yourusername"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:underline"
                  style={{ color: PALETTE.teal }}
                >
                  LinkedIn
                </a>
              </li>
              <li>
                🖥️{" "}
                <a
                  href="https://github.com/yourusername"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:underline"
                  style={{ color: PALETTE.teal }}
                >
                  GitHub
                </a>
              </li>
            </ul>
          </div>
        </div>
      </section>
    </main>
  );
}
