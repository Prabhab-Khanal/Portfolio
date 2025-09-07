import React from "react";
import { Link } from "react-router-dom";
import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa"; // ✅ icons

// Same palette for consistent branding
const PALETTE = {
  ink: "#353535", // text color
  teal: "#3C6E71", // accent
  white: "#FFFFFF", // background
  gray: "#D9D9D9", // borders
  navy: "#284B63", // headings / strong links
};

export default function Footer() {
  return (
    <footer
      className="mt-10 border-t py-8"
      style={{ borderColor: PALETTE.gray, background: PALETTE.white }}
    >
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-4 md:flex-row">
        {/* Left side: Logo + copyright */}
        <div className="flex items-center gap-3">
          {/* Replace with your actual logo file */}

          <span className="text-sm" style={{ color: PALETTE.ink }}>
            © {new Date().getFullYear()} Prabhab Khanal. All rights reserved.
          </span>
        </div>

        {/* Right side: Nav + Social Icons */}
        <div className="flex items-center gap-6">
          {/* Internal page link */}

          {/* GitHub Icon */}
          <a
            href="https://github.com/Prabhab-Khanal"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:opacity-70 transition"
            style={{ color: PALETTE.navy }}
          >
            <FaGithub size={20} />
          </a>

          {/* LinkedIn Icon */}
          <a
            href="https://www.linkedin.com/in/prabhab-khanal/"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:opacity-70 transition"
            style={{ color: PALETTE.navy }}
          >
            <FaLinkedin size={20} />
          </a>

          {/* Email Icon */}
          <a
            href="mailto:khanalprabhab8@gmail.com"
            className="hover:opacity-70 transition"
            style={{ color: PALETTE.navy }}
          >
            <FaEnvelope size={20} />
          </a>
        </div>
      </div>
    </footer>
  );
}
