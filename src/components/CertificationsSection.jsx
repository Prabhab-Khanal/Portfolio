// src/components/CertificationsSection.jsx
import React, {
  useEffect,
  useMemo,
  useRef,
  useState,
  useCallback,
} from "react";

export default function CertificationsSection({
  certifications = [],
  palette = {
    navy: "#0B2545",
    teal: "#0FA3B1",
    ink: "#344054",
    gray: "#E5E7EB",
    white: "#FFFFFF",
  },
  title = "Certifications",
  subtitle = "Click View Full or Verify",
  autoPlay = true,
  autoPlayDelay = 2500, // ms
}) {
  const containerRef = useRef(null);
  const trackRef = useRef(null);

  // responsive slides per view
  const getSPV = () =>
    typeof window === "undefined"
      ? 1
      : window.innerWidth >= 1024
      ? 3
      : window.innerWidth >= 640
      ? 2
      : 1;

  const [spv, setSpv] = useState(getSPV());
  const [index, setIndex] = useState(0);
  const [lightbox, setLightbox] = useState(null);
  const [paused, setPaused] = useState(false);

  const maxIndex = Math.max(0, certifications.length - spv);

  const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));

  // wrap-aware navigation (for autoplay)
  const toIndex = useCallback(
    (i) => setIndex((prev) => clamp(i, 0, maxIndex)),
    [maxIndex]
  );
  const next = useCallback(
    () => setIndex((i) => (i >= maxIndex ? 0 : i + 1)),
    [maxIndex]
  );
  const prev = useCallback(
    () => setIndex((i) => (i <= 0 ? maxIndex : i - 1)),
    [maxIndex]
  );

  // resize -> recompute spv and keep leftmost slide visible
  useEffect(() => {
    const onResize = () => setSpv(getSPV());
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);
  useEffect(() => {
    // adjust index if spv changed (avoid overshooting)
    setIndex((i) => clamp(i, 0, Math.max(0, certifications.length - spv)));
  }, [spv, certifications.length]);

  // keyboard arrows + escape (for lightbox)
  useEffect(() => {
    const onKey = (e) => {
      if (lightbox) {
        if (e.key === "Escape") setLightbox(null);
        return;
      }
      if (e.key === "ArrowRight") next();
      if (e.key === "ArrowLeft") prev();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [next, prev, lightbox]);

  // autoplay (pause on hover, lightbox, hidden tab)
  useEffect(() => {
    if (!autoPlay || certifications.length <= 1) return;
    if (paused || lightbox) return;

    let timerId;
    const loop = () => {
      if (document.hidden) {
        // check again later
        timerId = window.setTimeout(loop, autoPlayDelay);
        return;
      }
      timerId = window.setTimeout(() => {
        next();
        loop();
      }, autoPlayDelay);
    };
    loop();
    return () => timerId && window.clearTimeout(timerId);
  }, [autoPlay, autoPlayDelay, certifications.length, paused, lightbox, next]);

  // drag/swipe
  const drag = useRef({
    active: false,
    startX: 0,
    lastX: 0,
    delta: 0,
    width: 0,
  });

  const startDrag = (clientX) => {
    const el = containerRef.current;
    if (!el) return;
    drag.current.active = true;
    drag.current.startX = clientX;
    drag.current.lastX = clientX;
    drag.current.delta = 0;
    drag.current.width = el.clientWidth;
    // disable transition for the drag feel
    if (trackRef.current) trackRef.current.style.transition = "none";
  };
  const moveDrag = (clientX) => {
    if (!drag.current.active) return;
    drag.current.lastX = clientX;
    drag.current.delta = clientX - drag.current.startX;
    // convert pixel delta to percent of one slide width
    const slideWidthPx = drag.current.width / spv;
    const deltaSlides = drag.current.delta / slideWidthPx;
    const percent = (index + -deltaSlides) * (100 / spv);
    if (trackRef.current)
      trackRef.current.style.transform = `translate3d(-${percent}%,0,0)`;
  };
  const endDrag = () => {
    if (!drag.current.active) return;
    const { delta, width } = drag.current;
    drag.current.active = false;
    if (trackRef.current) {
      // re-enable transition
      trackRef.current.style.transition = "";
    }
    const threshold = Math.max(30, width * 0.1); // 10% of container or 30px
    if (delta < -threshold) next();
    else if (delta > threshold) prev();
    else toIndex(index); // snap back
  };

  // pointer handlers
  const onPointerDown = (e) => {
    // don't start drag if clicking interactive elements
    const tag = e.target?.tagName;
    if (tag === "BUTTON" || tag === "A" || e.target?.closest("button,a"))
      return;
    e.preventDefault();
    e.currentTarget.setPointerCapture?.(e.pointerId);
    startDrag(e.clientX ?? e.touches?.[0]?.clientX);
  };
  const onPointerMove = (e) => {
    moveDrag(e.clientX ?? e.touches?.[0]?.clientX);
  };
  const onPointerUp = () => endDrag();

  // transform based on index
  const translatePercent = useMemo(() => (index * 100) / spv, [index, spv]);

  const atStart = index === 0;
  const atEnd = index === maxIndex;

  return (
    <section
      id="certifications"
      className="py-16"
      style={{ background: palette.white }}
    >
      <div className="mx-auto max-w-6xl px-4">
        <h2 className="text-2xl font-semibold" style={{ color: palette.navy }}>
          {title}
        </h2>
        {subtitle ? (
          <p className="mt-1 text-sm" style={{ color: palette.ink }}>
            {subtitle}
          </p>
        ) : null}

        <div
          className="relative mt-6"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          {/* arrows */}
          <button
            type="button"
            aria-label="Previous"
            onClick={prev}
            disabled={atStart} /* keep disabled style if you like */
            className="absolute left-2 top-1/2 z-10 -translate-y-1/2 rounded-full border bg-white/90 p-2 shadow-sm transition disabled:opacity-40 disabled:cursor-not-allowed"
            style={{ borderColor: palette.gray, color: palette.navy }}
          >
            <ChevronLeft />
          </button>
          <button
            type="button"
            aria-label="Next"
            onClick={next}
            disabled={atEnd}
            className="absolute right-2 top-1/2 z-10 -translate-y-1/2 rounded-full border bg-white/90 p-2 shadow-sm transition disabled:opacity-40 disabled:cursor-not-allowed"
            style={{ borderColor: palette.gray, color: palette.navy }}
          >
            <ChevronRight />
          </button>

          {/* fades */}
          <div
            aria-hidden
            className="pointer-events-none absolute left-0 top-0 h-full w-10"
            style={{
              background: `linear-gradient(90deg, ${palette.white} 40%, transparent)`,
            }}
          />
          <div
            aria-hidden
            className="pointer-events-none absolute right-0 top-0 h-full w-10"
            style={{
              background: `linear-gradient(270deg, ${palette.white} 40%, transparent)`,
            }}
          />

          {/* slider viewport */}
          <div
            ref={containerRef}
            className="overflow-hidden"
            // unified pointer events for mouse + touch
            onPointerDown={onPointerDown}
            onPointerMove={onPointerMove}
            onPointerUp={onPointerUp}
            onPointerCancel={onPointerUp}
            onPointerLeave={onPointerUp}
          >
            {/* track */}
            <div
              ref={trackRef}
              className="flex gap-4 will-change-transform"
              style={{
                transform: `translate3d(-${translatePercent}%,0,0)`,
                transition: "transform 380ms cubic-bezier(.22,.61,.36,1)",
              }}
            >
              {certifications.map((cert) => (
                <Slide
                  key={cert.id}
                  spv={spv}
                  palette={palette}
                  cert={cert}
                  setLightbox={setLightbox}
                />
              ))}
            </div>
          </div>
        </div>

        {/* dots (optional, shows pages) */}
        {maxIndex > 0 && (
          <div className="mt-4 flex justify-center gap-2">
            {Array.from({ length: maxIndex + 1 }).map((_, i) => {
              const active = i === index;
              return (
                <button
                  key={i}
                  onClick={() => toIndex(i)}
                  aria-label={`Go to slide ${i + 1}`}
                  className="h-2.5 w-2.5 rounded-full transition"
                  style={{
                    background: active ? palette.teal : palette.gray,
                    opacity: active ? 1 : 0.8,
                  }}
                />
              );
            })}
          </div>
        )}
      </div>

      {/* Lightbox */}
      {lightbox && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4"
          onClick={() => setLightbox(null)}
          role="dialog"
          aria-modal="true"
        >
          <div
            className="relative max-h-[92vh] w-full max-w-5xl rounded-xl bg-white p-3 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setLightbox(null)}
              className="absolute right-3 top-3 rounded-full border p-1.5 text-xs"
              style={{
                borderColor: palette.gray,
                color: palette.navy,
                background: palette.white,
              }}
              aria-label="Close"
            >
              ✕
            </button>

            <div className="relative h-[70vh] w-full">
              <img
                src={lightbox.image}
                alt={lightbox.title}
                className="absolute inset-0 h-full w-full object-contain"
              />
            </div>

            <div className="mt-3 flex flex-wrap items-center justify-between gap-2 px-1">
              <div>
                <p
                  className="text-sm font-semibold"
                  style={{ color: palette.navy }}
                >
                  {lightbox.title}
                </p>
                <p className="text-xs" style={{ color: palette.ink }}>
                  {lightbox.issuer} • {lightbox.date}
                </p>
              </div>
              <div className="flex items-center gap-2">
                {lightbox.verifyUrl ? (
                  <a
                    href={lightbox.verifyUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="rounded-lg border px-3 py-1.5 text-xs font-medium"
                    style={{
                      borderColor: palette.gray,
                      color: palette.navy,
                      background: palette.white,
                    }}
                  >
                    Verify
                  </a>
                ) : (
                  <button
                    type="button"
                    disabled
                    className="rounded-lg border px-3 py-1.5 text-xs font-medium disabled:opacity-50 disabled:cursor-not-allowed"
                    style={{
                      borderColor: palette.gray,
                      color: palette.navy,
                      background: palette.white,
                    }}
                    title="No verification link provided"
                  >
                    Verify
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

function Slide({ spv, palette, cert, setLightbox }) {
  // flex-basis per slide
  const basis = `${100 / spv}%`;
  const verifyDisabled = !cert.verifyUrl;

  // prevent drag-start from buttons/links inside slide (extra safety)
  const stopAll = (e) => {
    e.stopPropagation();
  };

  return (
    <article className="shrink-0" style={{ flexBasis: basis }}>
      <div
        className="h-full rounded-2xl border bg-white p-4 shadow-sm"
        style={{ borderColor: palette.gray }}
      >
        {/* preview */}
        <div
          className="relative w-full overflow-hidden rounded-xl border bg-[rgb(250,250,250)]"
          style={{ borderColor: palette.gray }}
        >
          <div className="relative h-56 sm:h-64 lg:h-72">
            <img
              src={cert.image}
              alt={cert.title}
              loading="lazy"
              className="absolute inset-0 h-full w-full object-contain"
            />
          </div>
          <span
            aria-hidden
            className="pointer-events-none absolute inset-0 rounded-xl ring-1 ring-black/5"
          />
        </div>

        {/* caption */}
        <div className="mt-3 text-center">
          <h3
            className="text-base font-semibold"
            style={{ color: palette.navy }}
          >
            {cert.title}
          </h3>
          <p className="mt-0.5 text-xs" style={{ color: palette.ink }}>
            {cert.issuer} • {cert.date}
          </p>
          {cert.credentialId ? (
            <p className="mt-0.5 text-[11px]" style={{ color: palette.ink }}>
              ID: {cert.credentialId}
            </p>
          ) : null}
        </div>

        {/* EXACTLY TWO BUTTONS */}
        <div className="mt-4 flex justify-center gap-2">
          <button
            type="button"
            onPointerDown={stopAll}
            onClick={(e) => {
              e.stopPropagation();
              setLightbox(cert);
            }}
            className="rounded-lg border px-3 py-1.5 text-sm font-medium shadow-sm transition active:translate-y-px"
            style={{
              borderColor: palette.gray,
              color: palette.navy,
              background: palette.white,
            }}
          >
            View Full
          </button>

          {verifyDisabled ? (
            <button
              type="button"
              disabled
              onPointerDown={stopAll}
              onClick={stopAll}
              className="rounded-lg border px-3 py-1.5 text-sm font-medium shadow-sm transition disabled:opacity-50 disabled:cursor-not-allowed"
              style={{
                borderColor: palette.gray,
                color: palette.navy,
                background: palette.white,
              }}
              title="No verification link provided"
            >
              Verify
            </button>
          ) : (
            <a
              href={cert.verifyUrl}
              target="_blank"
              rel="noreferrer"
              onPointerDown={stopAll}
              onClick={stopAll}
              className="rounded-lg border px-3 py-1.5 text-sm font-medium shadow-sm transition active:translate-y-px"
              style={{
                borderColor: palette.gray,
                color: palette.navy,
                background: palette.white,
              }}
            >
              Verify
            </a>
          )}
        </div>
      </div>
    </article>
  );
}

/* Icons */
function ChevronLeft() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden>
      <path
        d="M15 18l-6-6 6-6"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}
function ChevronRight() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden>
      <path
        d="M9 6l6 6-6 6"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}
