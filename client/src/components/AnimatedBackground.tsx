/**
 * AnimatedBackground
 * Black & white animated background that adapts to light/dark mode.
 * Pure Tailwind — no extra dependencies.
 */
export function AnimatedBackground() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden bg-neutral-50 transition-colors duration-500 dark:bg-neutral-950"
    >
      {/* ---------- 1. Animated grid (subtle pharmacy cross pattern) ---------- */}
      <div
        className="absolute inset-0 animate-grid-pan opacity-[0.35] dark:opacity-[0.18]"
        style={{
          backgroundImage: `
              linear-gradient(to right, hsl(0 0% 20% / 0.15) 1px, transparent 1px),
              linear-gradient(to bottom, hsl(0 0% 20% / 0.15) 1px, transparent 1px)
            `,
          backgroundSize: "60px 60px",
        }}
      />

      {/* ---------- 2. Floating blobs (light mode: soft grey, dark: deep grey) ---------- */}
      <div className="absolute -top-32 -left-32 h-[28rem] w-[28rem] animate-blob-1 rounded-full bg-neutral-300/60 blur-3xl transition-colors duration-500 dark:bg-neutral-800/60" />
      <div
        className="absolute -right-32 -bottom-40 h-[32rem] w-[32rem] animate-blob-2 rounded-full bg-neutral-200/70 blur-3xl transition-colors duration-500 dark:bg-neutral-900/80"
        style={{ animationDelay: "-6s" }}
      />
      <div
        className="absolute top-1/3 left-1/2 h-72 w-72 animate-blob-1 rounded-full bg-neutral-400/30 blur-3xl transition-colors duration-500 dark:bg-neutral-700/40"
        style={{ animationDelay: "-11s" }}
      />

      {/* ---------- 3. Pulse rings (centered, subtle medical "heartbeat") ---------- */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
        <div className="h-64 w-64 animate-pulse-ring rounded-full border border-neutral-400/40 dark:border-neutral-600/40" />
        <div
          className="absolute inset-0 h-64 w-64 animate-pulse-ring rounded-full border border-neutral-400/30 dark:border-neutral-600/30"
          style={{ animationDelay: "1.3s" }}
        />
        <div
          className="absolute inset-0 h-64 w-64 animate-pulse-ring rounded-full border border-neutral-400/20 dark:border-neutral-600/20"
          style={{ animationDelay: "2.6s" }}
        />
      </div>

      {/* ---------- 4. Slow scan line ---------- */}
      <div className="absolute inset-x-0 h-24 animate-scan bg-gradient-to-b from-transparent via-neutral-400/15 to-transparent dark:via-neutral-600/20" />

      {/* ---------- 5. Vignette (keeps focus centered on the card) ---------- */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_35%,hsl(0_0%_100%/0.6)_100%)] transition-colors duration-500 dark:bg-[radial-gradient(ellipse_at_center,transparent_35%,hsl(0_0%_0%/0.7)_100%)]" />

      {/* ---------- 6. Fine noise texture (grain) ---------- */}
      <div
        className="absolute inset-0 opacity-[0.035] mix-blend-overlay dark:opacity-[0.06]"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='120' height='120'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2'/></filter><rect width='120' height='120' filter='url(%23n)'/></svg>\")",
        }}
      />
    </div>
  )
}
