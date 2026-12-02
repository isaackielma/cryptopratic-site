/*
 * Brand note (internal, never shown on the site): the hexagon refers to the
 * digital-asset ecosystem and to an offer organised in distinct blocks, one
 * per option for the client; the triangles are arrows, for movement, exchange
 * and fluidity. Source: the brand team's logo presentation.
 */
/**
 * The CryptoPratic mark, rebuilt from the brand manual: six rounded triangles
 * set on the corners of a hexagon around an open centre. In the two-tone
 * version the left three are pink and the right three navy.
 */
const C = 50;
const pt = (r: number, deg: number) => {
  const a = (deg * Math.PI) / 180;
  return [C + Math.cos(a) * r, C + Math.sin(a) * r] as const;
};

/**
 * One triangle, as in the manual: its flat side lies along one outer edge of a
 * pointy-top hexagon and its tip points in toward the open centre.
 * `deg` is the direction of that edge's outward normal.
 */
export const tri = (deg: number) => {
  const R = 47;
  const mid = pt(R * Math.cos(Math.PI / 6), deg);
  const end = (d: number) => {
    const [vx, vy] = pt(R, d);
    return [mid[0] + (vx - mid[0]) * 0.74, mid[1] + (vy - mid[1]) * 0.74] as const;
  };
  const p = [end(deg - 30), end(deg + 30), pt(R * 0.5, deg)];
  return p.map(([x, y]) => `${x.toFixed(2)},${y.toFixed(2)}`).join(" ");
};

export const ANGLES = [180, 240, 120, 300, 0, 60] as const; // left three (pink), then right three (navy)

export function Mark({ mono, size = 32, className }: { mono?: string; size?: number; className?: string }) {
  return (
    <svg viewBox="0 0 100 100" width={size} height={size} className={className} aria-hidden="true">
      {ANGLES.map((d, i) => {
        const fill = mono ?? (i < 3 ? "var(--pink)" : "var(--navy-ink)");
        return <polygon key={d} className="mk-t" points={tri(d)} fill={fill} stroke={fill} strokeWidth="7" strokeLinejoin="round" />;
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
