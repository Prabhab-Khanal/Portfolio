"use client";
// src/components/SkillsSection.jsx
import React, { useMemo, useRef } from "react";
import {
  AnimatePresence,
  motion,
  useInView,
  useReducedMotion,
} from "framer-motion";
import SKILLS_SECTIONS from "../data/skills";

/**
 * Enhanced Tree-style SkillsSection
 * - Larger typography
 * - Proper SVG icons for MANY common skills/tools (no mismatches)
 * - Smooth expand/collapse + reveal-on-scroll animations
 * - Staggered children, respects reduced-motion
 *
 * Usage:
 * <SkillsSection palette={PALETTE} />
 */
export default function SkillsSection({
  palette = {
    navy: "#0B2545",
    teal: "#0FA3B1",
    ink: "#344054",
    gray: "#E5E7EB",
    white: "#FFFFFF",
  },
  title = "Skills",
  subtitle = "Tap a topic to expand the tree",
  initiallySelected = 0, // which top-level topic is open initially
}) {
  const [active, setActive] = React.useState(initiallySelected);
  const prefersReducedMotion = useReducedMotion();

  const sectionRef = useRef(null);
  const sectionInView = useInView(sectionRef, {
    once: true,
    margin: "-10% 0px -10% 0px",
  });

  const containerVariants = useMemo(
    () => ({
      hidden: { opacity: 0, y: 12 },
      show: {
        opacity: 1,
        y: 0,
        transition: {
          duration: prefersReducedMotion ? 0 : 0.45,
          ease: "easeOut",
          when: "beforeChildren",
          staggerChildren: prefersReducedMotion ? 0 : 0.03,
        },
      },
      exit: { opacity: 0, y: -8, transition: { duration: 0.25 } },
    }),
    [prefersReducedMotion]
  );

  const itemVariants = useMemo(
    () => ({
      hidden: { opacity: 0, y: 6 },
      show: {
        opacity: 1,
        y: 0,
        transition: { duration: prefersReducedMotion ? 0 : 0.25 },
      },
    }),
    [prefersReducedMotion]
  );

  return (
    <section
      id="skills"
      className="py-20"
      ref={sectionRef}
      style={{ background: palette.white }}
    >
      <div className="mx-auto max-w-6xl px-4">
        <motion.h2
          className="text-3xl font-bold tracking-tight"
          style={{ color: palette.navy }}
          initial="hidden"
          animate={sectionInView ? "show" : "hidden"}
          variants={itemVariants}
        ></motion.h2>
        {subtitle ? (
          <motion.p
            className="mt-2 text-base"
            style={{ color: palette.ink }}
            initial="hidden"
            animate={sectionInView ? "show" : "hidden"}
            variants={itemVariants}
          ></motion.p>
        ) : null}

        {/* Topic Buttons */}
        <motion.div
          className="mt-6 flex flex-wrap gap-2"
          initial="hidden"
          animate={sectionInView ? "show" : "hidden"}
          variants={containerVariants}
        >
          {SKILLS_SECTIONS.map((sec, idx) => {
            const isActive = active === idx;
            return (
              <motion.button
                key={sec.title}
                type="button"
                onClick={() => setActive(idx)}
                className="rounded-full border px-5 py-2.5 text-sm sm:text-base font-semibold shadow-sm transition hover:shadow"
                style={{
                  borderColor: palette.gray,
                  color: isActive ? palette.white : palette.navy,
                  background: isActive ? palette.teal : palette.white,
                }}
                aria-pressed={isActive}
                variants={itemVariants}
                whileTap={{ scale: prefersReducedMotion ? 1 : 0.98 }}
                whileHover={prefersReducedMotion ? {} : { y: -1 }}
              >
                {sec.title}
              </motion.button>
            );
          })}
        </motion.div>

        {/* Active Tree */}
        <div className="mt-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={SKILLS_SECTIONS[active]?.title || "tree"}
              initial="hidden"
              animate="show"
              exit="exit"
              variants={containerVariants}
              className="rounded-2xl border bg-white p-5 sm:p-6 shadow-sm"
              style={{ borderColor: palette.gray }}
            >
              <BranchTree
                node={SKILLS_SECTIONS[active]}
                level={0}
                palette={palette}
                itemVariants={itemVariants}
                containerVariants={containerVariants}
              />
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}

/* ===================== TREE RENDERER ===================== */

function BranchTree({ node, level, palette, itemVariants, containerVariants }) {
  const hasChildren = Array.isArray(node.children) && node.children.length > 0;
  const hasItems = Array.isArray(node.items) && node.items.length > 0;

  const branchRef = useRef(null);
  const inView = useInView(branchRef, {
    once: true,
    margin: "-10% 0px -10% 0px",
  });

  return (
    <motion.div
      ref={branchRef}
      className={level === 0 ? "" : "pl-6 relative"}
      initial="hidden"
      animate={inView ? "show" : "hidden"}
      variants={containerVariants}
    >
      {/* Branch connector line for nested levels */}
      {level > 0 && (
        <span
          aria-hidden
          className="absolute left-0 top-0 bottom-0 w-px"
          style={{ background: palette.gray, opacity: 0.8 }}
        />
      )}

      {/* Branch title row */}
      {node.title && (
        <motion.div
          className="mb-2 flex items-center gap-2"
          variants={itemVariants}
        >
          <NodeDot color={palette.teal} />
          <h3
            className="text-base sm:text-lg font-semibold"
            style={{ color: palette.navy }}
          >
            {node.title}
          </h3>
        </motion.div>
      )}

      {/* If leaf list */}
      {hasItems && (
        <motion.ul className="mb-2 ml-4 space-y-1" variants={containerVariants}>
          {node.items.map((it, i) => (
            <Leaf
              key={`${node.title}-item-${i}`}
              label={it}
              palette={palette}
              itemVariants={itemVariants}
            />
          ))}
        </motion.ul>
      )}

      {/* If sub-branches */}
      {hasChildren && (
        <div className="ml-4">
          {node.children.map((child, i) => (
            <motion.div
              key={`${child.title}-${i}`}
              className="relative"
              variants={itemVariants}
            >
              {/* elbow connector: ├─ or └─ effect */}
              <Elbow index={i} count={node.children.length} palette={palette} />
              <BranchTree
                node={child}
                level={level + 1}
                palette={palette}
                itemVariants={itemVariants}
                containerVariants={containerVariants}
              />
            </motion.div>
          ))}
        </div>
      )}
    </motion.div>
  );
}

function Leaf({ label, palette, itemVariants }) {
  return (
    <motion.li
      className="relative flex items-center gap-2 pl-6"
      variants={itemVariants}
    >
      {/* horizontal connector from branch to leaf */}
      <span
        aria-hidden
        className="absolute left-0 top-1/2 h-px w-4 -translate-y-1/2"
        style={{ background: palette.gray, opacity: 0.8 }}
      />
      <IconFor label={label} />
      <span className="text-sm sm:text-base" style={{ color: palette.navy }}>
        {label}
      </span>
    </motion.li>
  );
}

/* ===================== CONNECTORS & ICONS ===================== */

function NodeDot({ color }) {
  return (
    <svg width="10" height="10" viewBox="0 0 12 12" aria-hidden>
      <circle cx="6" cy="6" r="5" fill={color} />
    </svg>
  );
}

function Elbow({ index, count, palette }) {
  const isLast = index === count - 1;
  return (
    <>
      {/* vertical line from parent to this child */}
      {!isLast && (
        <span
          aria-hidden
          className="absolute left-0 top-0 bottom-0 w-px"
          style={{ background: palette.gray, opacity: 0.8 }}
        />
      )}
      {/* elbow + horizontal segment */}
      <span
        aria-hidden
        className="absolute left-0 top-3 h-px w-4"
        style={{ background: palette.gray, opacity: 0.8 }}
      />
      <span
        aria-hidden
        className="absolute left-0 top-0 h-3 w-px"
        style={{ background: palette.gray, opacity: 0.8 }}
      />
    </>
  );
}

/**
 * IconFor: clean SVGs for MANY skills.
 * Rules:
 * - Strict keyword checks so we don't mix icons (e.g., Java vs JavaScript)
 * - Minimal, brand-hinting shapes/colors (no trademark logos)
 * - Fallback = neutral diamond
 */
function IconFor({ label }) {
  const size = 18; // slightly bigger
  const c = "#0F172A"; // slate-900-ish
  const textColor = "#1F2937";
  const lc = String(label || "").toLowerCase();
  const includes = (key) => lc.includes(key);
  const eq = (key) => lc.trim() === key;

  /* ================= Languages / Frontend ================= */
  if (includes("typescript") || eq("ts"))
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden>
        <rect x="3" y="3" width="18" height="18" rx="3" fill="#3178C6" />
        <text x="8" y="16" fontSize="9" fontWeight="700" fill="#fff">
          TS
        </text>
      </svg>
    );
  if ((includes("javascript") || eq("js")) && !includes("node"))
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden>
        <rect x="3" y="3" width="18" height="18" rx="3" fill="#F7DF1E" />
        <text x="8" y="16" fontSize="9" fontWeight="700" fill={textColor}>
          JS
        </text>
      </svg>
    );
  if (includes("python"))
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden>
        <rect x="3" y="4" width="10" height="8" rx="2" fill="#3572A5" />
        <rect x="11" y="12" width="10" height="8" rx="2" fill="#FFD43B" />
      </svg>
    );
  if (includes("java") && !includes("javascript"))
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden>
        <path
          d="M12 3c3 3-3 4 0 7 3 3-3 4 0 7"
          stroke={c}
          fill="none"
          strokeWidth="1.5"
        />
        <ellipse cx="12" cy="19" rx="6" ry="2" stroke={c} fill="none" />
      </svg>
    );
  if (
    eq("c#") ||
    includes(".net") ||
    includes("asp.net") ||
    includes("blazor") ||
    includes("maui")
  )
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden>
        <rect x="3" y="3" width="18" height="18" rx="4" fill="#68217A" />
        <text x="7" y="16" fontSize="9" fontWeight="700" fill="#fff">
          C#
        </text>
      </svg>
    );
  if (includes("html"))
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden>
        <path d="M4 4h16l-2 14-6 2-6-2L4 4z" fill="#E34F26" />
      </svg>
    );
  if (includes("css"))
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden>
        <path d="M4 4h16l-2 14-6 2-6-2L4 4z" fill="#1572B6" />
      </svg>
    );
  if (includes("react"))
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden>
        <circle cx="12" cy="12" r="2" fill="#61DAFB" />
        <ellipse cx="12" cy="12" rx="9" ry="3.5" stroke="#61DAFB" fill="none" />
        <ellipse
          cx="12"
          cy="12"
          rx="9"
          ry="3.5"
          transform="rotate(60 12 12)"
          stroke="#61DAFB"
          fill="none"
        />
        <ellipse
          cx="12"
          cy="12"
          rx="9"
          ry="3.5"
          transform="rotate(-60 12 12)"
          stroke="#61DAFB"
          fill="none"
        />
      </svg>
    );
  if (includes("next"))
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden>
        <circle cx="12" cy="12" r="9" fill="none" stroke={c} />
        <path d="M8 8l8 8" stroke={c} />
      </svg>
    );
  if (includes("tailwind"))
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden>
        <path
          d="M4 12c2-6 6-6 8-4 2 2 4 2 8 0-2 6-6 6-8 4s-4-2-8 0z"
          fill="#38BDF8"
        />
      </svg>
    );
  if (includes("bootstrap"))
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden>
        <rect x="4" y="4" width="16" height="16" rx="3" fill="#7952B3" />
        <text x="9" y="16" fontSize="9" fontWeight="700" fill="#fff">
          B
        </text>
      </svg>
    );

  /* ================= Backend / APIs ================= */
  if (includes("node"))
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden>
        <path d="M12 3l8 4.5v9L12 21l-8-4.5v-9L12 3z" fill="#3C873A" />
      </svg>
    );
  if (includes("express"))
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden>
        <circle cx="8" cy="12" r="3.3" fill="none" stroke={c} />
        <path d="M13 9l5 6m0-6l-5 6" stroke={c} />
      </svg>
    );
  if (includes("django"))
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden>
        <rect x="4" y="6" width="16" height="12" rx="2" fill="#092E20" />
        <circle cx="12" cy="12" r="3" fill="#34D399" />
      </svg>
    );
  if (includes("flask"))
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden>
        <path d="M9 4c0 6 6 6 6 12 0 2-2 3-3 3" stroke={c} fill="none" />
      </svg>
    );
  if (includes("fastapi"))
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden>
        <circle cx="12" cy="12" r="9" fill="#059669" />
        <path d="M12 7v10M7 12h10" stroke="#fff" strokeWidth="2" />
      </svg>
    );
  if (includes("graphql"))
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden>
        <polygon
          points="12,3 21,8 21,16 12,21 3,16 3,8"
          fill="none"
          stroke="#E10098"
        />
      </svg>
    );
  if (includes("rest"))
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden>
        <circle cx="6" cy="12" r="3" fill={c} />
        <circle cx="18" cy="12" r="3" fill={c} />
        <rect x="6" y="11.2" width="12" height="1.6" fill={c} />
      </svg>
    );
  if (includes("swagger") || includes("openapi"))
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden>
        <circle cx="12" cy="12" r="8" fill="#85EA2D" />
        <path d="M9 9h6v6H9z" fill="#1F2937" />
      </svg>
    );
  if (includes("postman"))
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden>
        <circle cx="12" cy="12" r="8" fill="#FF6C37" />
        <path d="M9 12h6" stroke="#fff" strokeWidth="2" />
      </svg>
    );

  /* ================= Databases & Caches ================= */
  if (includes("mysql"))
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden>
        <ellipse cx="12" cy="7" rx="7" ry="3" fill="#00758F" />
        <path
          d="M5 7v7c0 1.7 3.1 3 7 3s7-1.3 7-3V7"
          fill="none"
          stroke="#00758F"
        />
      </svg>
    );
  if (includes("postgres"))
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden>
        <ellipse cx="12" cy="7" rx="7" ry="3" fill="#336791" />
        <path
          d="M5 7v7c0 1.7 3.1 3 7 3s7-1.3 7-3V7"
          fill="none"
          stroke="#336791"
        />
      </svg>
    );
  if (includes("sqlite"))
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden>
        <rect x="5" y="5" width="14" height="14" rx="2" fill="#0D9488" />
        <path d="M8 16l8-8" stroke="#fff" />
      </svg>
    );
  if (includes("oracle"))
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden>
        <rect x="4" y="7" width="16" height="10" rx="2" fill="#F80000" />
      </svg>
    );
  if (includes("mongo"))
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden>
        <path d="M12 21c3-4 3-7 3-9a6 6 0 10-6 0c0 2 0 5 3 9z" fill="#47A248" />
      </svg>
    );
  if (includes("redis"))
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden>
        <polygon points="12,4 21,8 12,12 3,8" fill="#D82C20" />
        <polygon points="12,12 21,16 12,20 3,16" fill="#C92A20" />
      </svg>
    );
  if (includes("firebase"))
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden>
        <path d="M6 18l6-12 6 12-6 3-6-3z" fill="#FFCA28" />
        <path d="M12 6l6 12" stroke="#F57F17" />
      </svg>
    );
  if (includes("sql"))
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden>
        <ellipse cx="12" cy="7" rx="7" ry="3" fill="none" stroke={c} />
        <path d="M5 7v7c0 1.7 3.1 3 7 3s7-1.3 7-3V7" fill="none" stroke={c} />
      </svg>
    );

  /* ================= Infra / DevOps ================= */
  if (includes("docker"))
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden>
        <rect x="5" y="9" width="3" height="3" fill="#0DB7ED" />
        <rect x="9" y="9" width="3" height="3" fill="#0DB7ED" />
        <rect x="13" y="9" width="3" height="3" fill="#0DB7ED" />
        <rect x="9" y="13" width="8" height="3" fill="#0DB7ED" />
        <path d="M5 16h12c2 0 3 1 3 2" stroke="#0DB7ED" />
      </svg>
    );
  if (includes("kubernetes") || includes("k8s"))
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden>
        <polygon points="12,3 20,8 20,16 12,21 4,16 4,8" fill="#326CE5" />
        <circle cx="12" cy="12" r="2" fill="#fff" />
      </svg>
    );
  if (includes("aws"))
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden>
        <path d="M5 14l7-8 7 8" stroke="#FF9900" fill="none" />
      </svg>
    );
  if (includes("azure"))
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden>
        <path d="M5 18l6-13 8 13H5z" fill="#0078D4" />
      </svg>
    );
  if (includes("gcp") || includes("google cloud"))
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden>
        <circle cx="12" cy="12" r="8" fill="#4285F4" opacity="0.7" />
        <circle cx="16" cy="12" r="8" fill="#34A853" opacity="0.7" />
        <circle cx="8" cy="12" r="8" fill="#FBBC05" opacity="0.7" />
      </svg>
    );
  if (includes("nginx"))
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden>
        <polygon points="12,3 21,8 21,16 12,21 3,16 3,8" fill="#119639" />
        <text x="9" y="15" fontSize="7" fontWeight="700" fill="#fff">
          N
        </text>
      </svg>
    );
  if (includes("apache"))
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden>
        <path d="M6 18c2-6 6-10 12-12-2 6-6 10-12 12z" fill="#D22128" />
      </svg>
    );
  if (includes("linux") || includes("bash") || includes("shell"))
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden>
        <rect x="4" y="6" width="16" height="12" rx="2" fill="#111827" />
        <path d="M8 12h4M8 9h2M8 15h6" stroke="#fff" />
      </svg>
    );
  if (includes("git"))
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden>
        <path d="M5 12l7-7 7 7-7 7-7-7z" fill="#F1502F" />
        <circle cx="12" cy="12" r="2" fill="#fff" />
      </svg>
    );
  if (includes("github"))
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden>
        <circle cx="12" cy="12" r="9" fill="#111827" />
        <path d="M10 16c-2 1-3-1-3-1m10 1c-1 1-3 0-3 0" stroke="#fff" />
      </svg>
    );

  /* ================= Data / ML ================= */
  if (includes("pandas"))
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden>
        <rect x="6" y="3" width="3" height="18" rx="1" fill="#130754" />
        <rect x="15" y="6" width="3" height="12" rx="1" fill="#8A3FFC" />
      </svg>
    );
  if (includes("numpy"))
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden>
        <rect x="4" y="4" width="16" height="16" rx="3" fill="#013243" />
        <path d="M8 16V8l8 8V8" stroke="#66D9EF" strokeWidth="2" fill="none" />
      </svg>
    );
  if (includes("matplotlib"))
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden>
        <circle cx="12" cy="12" r="8" fill="none" stroke="#115E59" />
        <path d="M6 14l4-3 3 2 4-5" stroke="#0EA5E9" />
      </svg>
    );
  if (includes("seaborn"))
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden>
        <circle cx="8" cy="14" r="2.2" fill="#2563EB" />
        <circle cx="12" cy="10" r="2.2" fill="#60A5FA" />
        <circle cx="16" cy="13" r="2.2" fill="#93C5FD" />
      </svg>
    );
  if (includes("scikit-learn") || includes("sklearn"))
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden>
        <circle cx="9" cy="12" r="3" fill="#F89939" />
        <circle cx="15" cy="12" r="3" fill="#3499CD" />
      </svg>
    );
  if (includes("xgboost") || includes("xgb"))
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden>
        <path
          d="M4 18V5m0 13h16M8 15l3-6 3 3 3-5"
          stroke={c}
          strokeWidth="1.8"
          fill="none"
        />
      </svg>
    );
  if (includes("tensorflow"))
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden>
        <path d="M4 9l8-4 8 4-8 4v8" fill="#FF6F00" />
      </svg>
    );
  if (includes("keras"))
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden>
        <rect x="4" y="4" width="16" height="16" rx="2" fill="#D00000" />
        <text x="9" y="16" fontSize="9" fontWeight="700" fill="#fff">
          K
        </text>
      </svg>
    );
  if (includes("pytorch"))
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden>
        <path d="M12 5l2 2a7 7 0 11-2-2z" fill="#EE4C2C" />
      </svg>
    );
  if (includes("opencv"))
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden>
        <circle cx="8" cy="8" r="3" fill="#5C6BC0" />
        <circle cx="16" cy="8" r="3" fill="#26A69A" />
        <circle cx="12" cy="16" r="3" fill="#EF5350" />
      </svg>
    );

  // Generic ML algorithms
  if (
    [
      "logistic",
      "linear",
      "regression",
      "random forest",
      "decision tree",
      "svm",
      "k-nn",
      "naive bayes",
      "k-means",
    ].some((k) => lc.includes(k))
  )
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden>
        <path
          d="M4 18V5m0 13h16M8 15l3-6 3 3 3-5"
          stroke={c}
          strokeWidth="1.8"
          fill="none"
        />
      </svg>
    );

  /* ================= UI/UX / Diagrams / PM ================= */
  if (includes("figma") || includes("wireframe") || includes("prototyp"))
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden>
        <rect
          x="4"
          y="4"
          width="16"
          height="12"
          rx="2"
          fill="#0FA3B1"
          opacity="0.2"
        />
        <rect x="6" y="6" width="12" height="3" rx="1" fill="#0FA3B1" />
        <rect x="6" y="10.5" width="7" height="3" rx="1" fill="#0FA3B1" />
      </svg>
    );
  if (
    ["diagram", "use case", "sequence", "flowchart", "erd", "uml"].some((k) =>
      lc.includes(k)
    )
  )
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden>
        <rect
          x="4"
          y="4"
          width="16"
          height="12"
          rx="2"
          fill="#A78BFA"
          opacity="0.25"
        />
        <path d="M7 8h10M7 12h6" stroke="#7C3AED" />
      </svg>
    );
  if (includes("jira") || includes("trello") || includes("notion"))
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden>
        <rect x="5" y="5" width="14" height="14" rx="2" fill="#111827" />
        <path d="M8 9h8M8 12h6M8 15h4" stroke="#fff" />
      </svg>
    );

  /* ================= Testing ================= */
  if (includes("jest") || includes("pytest") || includes("cypress"))
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden>
        <circle cx="8" cy="12" r="2" fill="#16A34A" />
        <circle cx="12" cy="12" r="2" fill="#16A34A" />
        <circle cx="16" cy="12" r="2" fill="#16A34A" />
      </svg>
    );

  /* ================= Fallback ================= */
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden>
      <path d="M12 3l7 9-7 9-7-9 7-9z" fill="#94A3B8" />
    </svg>
  );
}
