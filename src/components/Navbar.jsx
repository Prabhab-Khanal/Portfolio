import React, { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";

// Brand palette
const PALETTE = {
  ink: "#353535",
  teal: "#3C6E71",
  white: "#FFFFFF",
  gray: "#D9D9D9",
  navy: "#284B63",
};

export default function Nav() {
  const location = useLocation();
  const [open, setOpen] = useState(false);
  const [elevated, setElevated] = useState(false);

  // Only three links: Home, Projects, Resume
  const navLinks = [
    { to: "/", label: "Home" },
    { to: "/projects", label: "Projects" },
    ,
  ];

  // add subtle shadow after scrolling a bit
  useEffect(() => {
    const onScroll = () => setElevated(window.scrollY > 6);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // close mobile menu on route change
  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  const isActive = (to) =>
    to === "/" ? location.pathname === "/" : location.pathname.startsWith(to);

  return (
    <header
      className={`sticky top-0 z-50 w-full backdrop-blur transition-shadow ${
        elevated ? "shadow-sm" : "shadow-none"
      }`}
      style={{
        background: "rgba(255,255,255,0.9)",
        borderBottom: `1px solid ${PALETTE.gray}`,
      }}
    >
      {/* Top bar */}
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        {/* Logo / brand */}
        <Link
          to="/"
          className="group inline-flex items-center gap-2"
          aria-label="Go to Home"
        >
          {/* simple mark */}
          <span
            className="inline-block h-6 w-6 rounded-md transition-transform group-hover:-rotate-6"
            style={{ background: PALETTE.teal }}
          />
          <span
            className="text-lg font-semibold tracking-tight"
            style={{ color: PALETTE.navy }}
          >
            Prabhab.Dev
          </span>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-6">
          {navLinks.map((link) => {
            const active = isActive(link.to);
            return (
              <Link
                key={link.to}
                to={link.to}
                className="relative text-sm font-medium transition-colors"
                style={{ color: active ? PALETTE.navy : PALETTE.ink }}
              >
                {link.label}
                {/* animated underline */}
                <span
                  className={`absolute -bottom-1 left-0 h-0.5 transition-all duration-300 ${
                    active ? "w-full" : "w-0 group-hover:w-full"
                  }`}
                  style={{ background: PALETTE.teal }}
                />
              </Link>
            );
          })}
        </nav>

        {/* Mobile hamburger */}
        <button
          className="md:hidden relative h-8 w-8"
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle menu"
          aria-expanded={open}
          style={{ color: PALETTE.ink }}
        >
          {/* burger to X */}
          <span
            className={`absolute left-1/2 top-2 block h-0.5 w-6 -translate-x-1/2 transform transition-all ${
              open ? "rotate-45 translate-y-1.5" : ""
            }`}
            style={{ background: PALETTE.navy }}
          />
          <span
            className={`absolute left-1/2 top-1/2 block h-0.5 w-6 -translate-x-1/2 -translate-y-1/2 transform transition-all ${
              open ? "opacity-0" : "opacity-100"
            }`}
            style={{ background: PALETTE.navy }}
          />
          <span
            className={`absolute left-1/2 bottom-2 block h-0.5 w-6 -translate-x-1/2 transform transition-all ${
              open ? "-rotate-45 -translate-y-1.5" : ""
            }`}
            style={{ background: PALETTE.navy }}
          />
        </button>
      </div>

      {/* Mobile menu (animated height) */}
      <div
        className={`md:hidden overflow-hidden transition-[max-height] duration-300 ${
          open ? "max-h-60" : "max-h-0"
        }`}
      >
        <div className="mx-auto max-w-6xl px-4 pb-4">
          <nav className="grid gap-2">
            {navLinks.map((link) => {
              const active = isActive(link.to);
              return (
                <Link
                  key={link.to}
                  to={link.to}
                  className="rounded-lg px-3 py-2 text-sm font-medium transition-colors"
                  style={{
                    color: active ? PALETTE.navy : PALETTE.ink,
                    background: active
                      ? "rgba(60,110,113,0.10)"
                      : "transparent",
                    border: `1px solid ${
                      active ? PALETTE.teal : "transparent"
                    }`,
                  }}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>
        </div>
      </div>
    </header>
  );
}
