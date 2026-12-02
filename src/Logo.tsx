/*
 * Brand note (internal, never shown on the site): the hexagon refers to the
 * digital-asset ecosystem and to an offer organised in distinct blocks, one
 * per option for the client; the triangles are arrows, for movement, exchange
 * and fluidity. Source: the brand team's logo presentation.
 */
/**
 * The CryptoPratic mark, taken from the brand's own vector artwork: six
 * rounded four-sided blocks forming a hexagon, split by a vertical gap, around
 * an open centre. In the two-tone version the left three are pink and the
 * right three navy. Each block is keyed by the direction it sits in (degrees,
 * 0 = right, clockwise on screen).
 */
const PIECES: Record<number, string> = {
  "0": "M72.91 57.72L89.73 67.44C91.17 68.27 92.96 67.24 92.96 65.58L92.96 34.42C92.96 32.76 91.17 31.73 89.73 32.56L72.91 42.28C72.25 42.67 71.84 43.38 71.84 44.15L71.84 55.85C71.84 56.62 72.25 57.33 72.91 57.72Z",
  "60": "M54.68 73.89L54.68 93.31C54.68 94.96 56.47 96.00 57.91 95.17L84.80 79.64C86.23 78.82 86.23 76.75 84.80 75.92L68.00 66.20C67.33 65.82 66.51 65.82 65.84 66.20L55.76 72.03C55.09 72.41 54.68 73.12 54.68 73.89Z",
  "120": "M44.25 72.03L34.16 66.20C33.49 65.82 32.67 65.82 32.01 66.20L15.20 75.92C13.77 76.75 13.77 78.82 15.20 79.64L42.10 95.17C43.53 96.00 45.32 94.97 45.32 93.31L45.32 73.89C45.32 73.12 44.91 72.41 44.25 72.03Z",
  "180": "M28.16 55.85L28.16 44.15C28.16 43.38 27.75 42.67 27.09 42.28L10.27 32.56C8.84 31.73 7.04 32.76 7.04 34.42L7.04 65.58C7.04 67.24 8.84 68.27 10.27 67.44L27.09 57.72C27.75 57.33 28.16 56.62 28.16 55.85Z",
  "240": "M42.10 4.83L15.20 20.36C13.77 21.18 13.77 23.25 15.20 24.08L32.01 33.80C32.67 34.18 33.49 34.18 34.16 33.80L44.25 27.97C44.91 27.59 45.32 26.88 45.32 26.11L45.32 6.69C45.32 5.03 43.53 4.00 42.10 4.83Z",
  "300": "M68.00 33.80L84.80 24.08C86.23 23.25 86.23 21.18 84.80 20.36L57.90 4.83C56.47 4.00 54.68 5.03 54.68 6.69L54.68 26.11C54.68 26.88 55.09 27.59 55.75 27.97L65.84 33.80C66.51 34.18 67.33 34.18 68.00 33.80Z"
};

/** The outline of the block that sits in direction `deg`, in a 100×100 box. */
export const piece = (deg: number) => PIECES[deg];

export const ANGLES = [180, 240, 120, 300, 0, 60] as const; // left three (pink), then right three (navy)

export function Mark({ mono, size = 32, className }: { mono?: string; size?: number; className?: string }) {
  return (
    <svg viewBox="0 0 100 100" width={size} height={size} className={className} aria-hidden="true">
      {ANGLES.map((d, i) => {
        const fill = mono ?? (i < 3 ? "var(--pink)" : "var(--navy-ink)");
        return <path key={d} className="mk-t" d={piece(d)} fill={fill} />;
      })}
    </svg>
  );
}

/** Horizontal signature: "crypt" + mark + "pratic", the mark standing in for the o. */
export function Wordmark({ className, mono }: { className?: string; mono?: boolean }) {
  return (
    <span className={`wm ${mono ? "wm-mono" : ""} ${className ?? ""}`} aria-label="CryptoPratic">
      <span className="wm-a" aria-hidden="true">crypt</span>
      <Mark size={28} className="wm-mk" mono={mono ? "currentColor" : undefined} />
      <span className="wm-b" aria-hidden="true">pratic</span>
    </span>
  );
}
