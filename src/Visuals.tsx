import { useEffect, useRef } from "react";
import { ANGLES, piece } from "./Logo";

export const reduceMotion = () => typeof window !== "undefined" && !!window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

/**
 * The brand's dark "data grid" (manual pages 2 and 16): small squares and
 * circles in blues that twinkle and brighten toward the right, drifting with
 * the scroll. Fixed behind the whole page in the dark theme.
 */
export function DataGrid() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const cv = ref.current;
    const ctx = cv?.getContext("2d");
    if (!cv || !ctx) return;
    let raf = 0;
    let cells: { x: number; y: number; s: number; c: boolean; p: number; b: number }[] = [];
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const G = 22;
    const size = () => {
      cv.width = innerWidth * dpr;
      cv.height = innerHeight * dpr;
      cells = [];
      for (let y = 0; y < innerHeight + G; y += G)
        for (let x = 0; x < innerWidth + G; x += G) {
          const bias = x / innerWidth;
          if (Math.random() > 0.25 + bias * 0.7) continue;
          cells.push({ x, y, s: 2 + Math.random() * 7 * (0.4 + bias), c: Math.random() < 0.35, p: Math.random() * 6.28, b: bias });
        }
    };
    size();
    const draw = (t: number) => {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, innerWidth, innerHeight);
      const off = (scrollY * 0.15) % G;
      for (const q of cells) {
        const tw = 0.35 + 0.65 * (0.5 + 0.5 * Math.sin(t / 900 + q.p));
        const a = (0.06 + q.b * 0.45) * tw;
        const y = q.y - off;
        ctx.globalAlpha = a;
        if (q.c) {
          ctx.strokeStyle = "#2F7BF2";
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.arc(q.x, y, q.s / 2, 0, Math.PI * 2);
          ctx.stroke();
        } else {
          ctx.fillStyle = q.s > 6 ? "#2F7BF2" : "#1C57C2";
          ctx.fillRect(q.x - q.s / 2, y - q.s / 2, q.s, q.s);
        }
      }
    };
    const loop = (t: number) => {
      draw(t);
      raf = requestAnimationFrame(loop);
    };
    if (reduceMotion()) draw(0);
    else raf = requestAnimationFrame(loop);
    addEventListener("resize", size);
    return () => {
      cancelAnimationFrame(raf);
      removeEventListener("resize", size);
    };
  }, []);
  return <canvas className="datagrid" ref={ref} aria-hidden="true" />;
}

/**
 * The main character: the CryptoPratic hexagon. One fixed hexagon travels the
 * page from slot to slot (any element with data-hex). Each slot sets how far
 * apart the six triangles are (data-spread, 0 to 1), so the mark assembles in
 * the hero, bursts into three pairs for the three pillars and closes again for
 * the finale. It banks with the scroll speed and fades out where no slot is near.
 */
export function HexActor() {
  const el = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const host = el.current;
    if (!host || reduceMotion()) return;
    document.documentElement.classList.add("hex-on");
    const tris = Array.from(host.querySelectorAll<SVGPathElement>("path"));
    const BASE = 400;
    let x = innerWidth / 2, y = innerHeight / 2, s = 0.2, o = 0, spread = 1, rot = 0, vel = 0, lastY = scrollY, spin = 0, last = performance.now();
    let raf = 0;
    const t0 = performance.now();
    const loop = (now: number) => {
      const vw = innerWidth, vh = innerHeight;
      let best: { cx: number; cy: number; w: number; sp: number } | null = null;
      let bestD = Infinity;
      document.querySelectorAll<HTMLElement>("[data-hex]").forEach((slot) => {
        const r = slot.getBoundingClientRect();
        if (!r.width) return;
        const cx = r.left + r.width / 2, cy = r.top + r.height / 2;
        const d = Math.hypot((cx - vw / 2) * 0.7, cy - vh / 2);
        if (d < bestD) {
          bestD = d;
          best = { cx, cy, w: r.width, sp: Number(slot.dataset.spread ?? 0) };
        }
      });
      let to = 0, tx = x, ty = y, ts = s, tsp = spread;
      if (best) {
        const b = best as { cx: number; cy: number; w: number; sp: number };
        tx = b.cx;
        ty = b.cy;
        ts = b.w / BASE;
        tsp = b.sp;
        to = bestD < vh * (vw < 760 ? 0.55 : 0.7) ? 1 : 0;
      }
      const k = vw < 760 ? 0.2 : 0.09;
      x += (tx - x) * k;
      y += (ty - y) * k;
      s += (ts - s) * k;
      o += (to - o) * 0.1;
      spread += (tsp - spread) * 0.08;
      vel += (scrollY - lastY - vel) * 0.12;
      lastY = scrollY;
      const secs = (now - t0) / 1000;
      rot += (Math.max(-40, Math.min(40, vel * 0.6)) - rot) * 0.06;
      host.style.opacity = o.toFixed(3);
      // The pieces drift round while apart; once the mark is whole it settles upright, perfectly aligned.
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      spin += dt * 24 * spread;
      if (spread < 0.2) spin += (Math.round(spin / 360) * 360 - spin) * 0.12;
      host.style.transform = `translate3d(${x - BASE / 2}px, ${y - BASE / 2 + Math.sin(secs * 1.1) * 6}px, 0) scale(${s.toFixed(4)}) rotate(${(rot + spin).toFixed(2)}deg)`;
      tris.forEach((p, i) => {
        const a = (ANGLES[i] * Math.PI) / 180;
        const d = spread * 26 + Math.sin(secs * 1.6 + i) * spread * 3;
        p.style.transform = `translate(${(Math.cos(a) * d).toFixed(2)}px, ${(Math.sin(a) * d).toFixed(2)}px) rotate(${(spread * (i % 2 ? 30 : -30)).toFixed(1)}deg)`;
      });
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(raf);
      document.documentElement.classList.remove("hex-on");
    };
  }, []);
  return (
    <div className="hex-actor" ref={el} aria-hidden="true">
      <svg viewBox="0 0 100 100">
        <defs>
          <linearGradient id="hx-pink" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#F191BC" />
            <stop offset=".5" stopColor="#E62987" />
            <stop offset="1" stopColor="#B8166A" />
          </linearGradient>
          <linearGradient id="hx-navy" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#67607F" />
            <stop offset=".55" stopColor="#403D60" />
            <stop offset="1" stopColor="#1F2449" />
          </linearGradient>
        </defs>
        {ANGLES.map((d, i) => (
          <path key={d} d={piece(d)} fill={i < 3 ? "url(#hx-pink)" : "var(--hex-right)"} style={{ transformOrigin: "50px 50px", transformBox: "view-box" }} />
        ))}
      </svg>
    </div>
  );
}

/** A static hexagon used inside each slot, shown when the actor is off (reduced motion). */
export function HexStill({ spread = 0 }: { spread?: number }) {
  return (
    <svg viewBox="0 0 100 100" className="hex-still" aria-hidden="true">
      {ANGLES.map((d, i) => {
        const a = (d * Math.PI) / 180;
        return (
          <path
            key={d}
            d={piece(d)}
            transform={`translate(${Math.cos(a) * spread * 26} ${Math.sin(a) * spread * 26})`}
            fill={i < 3 ? "#E62987" : "var(--hex-right)"}
          />
        );
      })}
    </svg>
  );
}

/** The CryptoPratic card in 3D: navy-to-pink face with the hexagon pattern, chip and contactless mark; the back has the stripe. */
export function Card3D() {
  return (
    <div className="card-stage" aria-hidden="true">
      <div className="card3d">
        <div className="cf cf-front">
          <svg className="cf-pattern" viewBox="0 0 200 126" preserveAspectRatio="xMidYMid slice">
            {Array.from({ length: 6 }, (_, r) =>
              Array.from({ length: 9 }, (_, c) => {
                const cx = c * 26 + (r % 2 ? 13 : 0), cy = r * 23;
                return ANGLES.map((d, i) => (
                  <path key={`${r}-${c}-${i}`} d={piece(d)} transform={`translate(${cx - 6} ${cy - 6}) scale(.12)`} fill="#fff" opacity={0.05 + ((r + c + i) % 4) * 0.025} />
                ));
              }),
            )}
          </svg>
          <span className="cf-chip" />
          <svg className="cf-nfc" viewBox="0 0 24 24"><path d="M8 6c2 3 2 9 0 12M12 4c3 4 3 12 0 16M16 2c4 5 4 15 0 20" fill="none" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" /></svg>
          <span className="cf-brand">
            crypt
            <svg viewBox="0 0 100 100">{ANGLES.map((d) => <path key={d} d={piece(d)} fill="#fff" />)}</svg>
            pratic
          </span>
          <span className="cf-num">•••• •••• •••• 2026</span>
          <span className="cf-tag">INTERNATIONAL</span>
        </div>
        <div className="cf cf-back">
          <span className="cf-stripe" />
          <span className="cf-sign" />
          <span className="cf-cvv">•••</span>
        </div>
      </div>
      <div className="card-shadow" />
    </div>
  );
}

const CITIES: [number, number, string][] = [
  [-23.5, -46.6, "São Paulo"], [38.7, -9.1, "Lisboa"], [25.8, -80.2, "Miami"], [25.2, 55.3, "Dubai"],
  [22.3, 114.2, "Hong Kong"], [6.5, 3.4, "Lagos"], [51.5, -0.1, "London"], [19.4, -99.1, "CDMX"],
];
const ROUTES: [number, number][] = [[0, 1], [0, 2], [0, 3], [2, 6], [0, 4], [7, 0], [5, 6], [1, 3]];

/**
 * A dotted globe that turns with the scroll, with money arcs flying between
 * cities. Canvas, orthographic projection, theme-aware colours.
 */
export function Globe() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const cv = ref.current;
    const ctx = cv?.getContext("2d");
    if (!cv || !ctx) return;
    const dots: [number, number][] = [];
    for (let lat = -80; lat <= 80; lat += 6) {
      const n = Math.round(60 * Math.cos((lat * Math.PI) / 180));
      for (let i = 0; i < n; i++) dots.push([lat, (i / n) * 360 - 180]);
    }
    let raf = 0;
    const t0 = performance.now();
    const draw = (now: number) => {
      const r = cv.getBoundingClientRect();
      if (!r.width) return;
      const dpr = Math.min(devicePixelRatio || 1, 2);
      if (cv.width !== Math.round(r.width * dpr)) {
        cv.width = Math.round(r.width * dpr);
        cv.height = Math.round(r.height * dpr);
      }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const W = r.width, R = W * 0.44, c = W / 2;
      const t = (now - t0) / 1000;
      const spin = t * 6 + scrollY * 0.05;
      const tilt = -18 * (Math.PI / 180);
      const proj = (lat: number, lon: number) => {
        const la = (lat * Math.PI) / 180, lo = ((lon + spin) * Math.PI) / 180;
        let X = Math.cos(la) * Math.sin(lo), Y = Math.sin(la), Z = Math.cos(la) * Math.cos(lo);
        const y2 = Y * Math.cos(tilt) - Z * Math.sin(tilt);
        Z = Y * Math.sin(tilt) + Z * Math.cos(tilt);
        Y = y2;
        return { x: c + X * R, y: c - Y * R, z: Z };
      };
      ctx.clearRect(0, 0, W, W);
      const g = ctx.createRadialGradient(c - R * 0.3, c - R * 0.4, R * 0.1, c, c, R);
      g.addColorStop(0, "rgba(230,41,135,.16)");
      g.addColorStop(1, "rgba(31,36,73,.05)");
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(c, c, R, 0, Math.PI * 2);
      ctx.fill();
      for (const [la, lo] of dots) {
        const p = proj(la, lo);
        if (p.z < 0) continue;
        ctx.globalAlpha = 0.18 + p.z * 0.6;
        ctx.fillStyle = "#958FA7";
        ctx.fillRect(p.x - 1, p.y - 1, 2, 2);
      }
      ROUTES.forEach(([a, b], i) => {
        const A = proj(CITIES[a][0], CITIES[a][1]), B = proj(CITIES[b][0], CITIES[b][1]);
        if (A.z < -0.1 && B.z < -0.1) return;
        const mx = (A.x + B.x) / 2, my = (A.y + B.y) / 2;
        const lift = Math.hypot(A.x - B.x, A.y - B.y) * 0.45;
        const cx2 = mx + (mx - c) * 0.35, cy2 = my - lift;
        ctx.globalAlpha = 0.55 * Math.max(0.15, (A.z + B.z) / 2 + 0.5);
        ctx.strokeStyle = "#E62987";
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.moveTo(A.x, A.y);
        ctx.quadraticCurveTo(cx2, cy2, B.x, B.y);
        ctx.stroke();
        const k = (t * 0.35 + i * 0.17) % 1;
        const qx = (1 - k) * (1 - k) * A.x + 2 * (1 - k) * k * cx2 + k * k * B.x;
        const qy = (1 - k) * (1 - k) * A.y + 2 * (1 - k) * k * cy2 + k * k * B.y;
        ctx.globalAlpha = 1;
        ctx.fillStyle = "#fff";
        ctx.beginPath();
        ctx.arc(qx, qy, 3, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = "#E62987";
        ctx.beginPath();
        ctx.arc(qx, qy, 6, 0, Math.PI * 2);
        ctx.globalAlpha = 0.35;
        ctx.fill();
      });
      ctx.globalAlpha = 1;
      for (const [la, lo] of CITIES) {
        const p = proj(la, lo);
        if (p.z < 0) continue;
        ctx.fillStyle = "#E62987";
        ctx.beginPath();
        ctx.arc(p.x, p.y, 3.5, 0, Math.PI * 2);
        ctx.fill();
      }
    };
    const loop = (now: number) => {
      draw(now);
      raf = requestAnimationFrame(loop);
    };
    const io = new IntersectionObserver(([e]) => {
      cancelAnimationFrame(raf);
      if (e.isIntersecting) raf = requestAnimationFrame(reduceMotion() ? draw : loop);
    });
    io.observe(cv);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, []);
  return <canvas className="globe" ref={ref} aria-hidden="true" />;
}

/** On/off-ramp converter: reais on top, digital dollars below; motion.ts drives the amounts and the slider with the scroll. */
export function Converter({ from, to, note, usd }: { from: string; to: string; note: string; usd: string }) {
  return (
    <div className="conv" aria-hidden="true">
      <div className="conv-box">
        <span className="conv-k">{from}</span>
        <div className="conv-row">
          <b className="conv-a" data-from>1.000,00</b>
          <span className="conv-cur"><svg className="flag-br" viewBox="0 0 36 36" aria-hidden="true"><circle cx="18" cy="18" r="18" fill="#009c3b" /><path d="M18 5.5 33 18 18 30.5 3 18Z" fill="#ffdf00" /><circle cx="18" cy="18" r="6.6" fill="#002776" /><path d="M11.6 16.4a13 13 0 0 1 12.6 4.2" fill="none" stroke="#fff" strokeWidth="1.5" /></svg>BRL</span>
        </div>
      </div>
      <div className="conv-swap">
        <svg viewBox="0 0 24 24"><path d="M7 4v14M7 18l-3-3M7 18l3-3M17 20V6M17 6l-3 3M17 6l3 3" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
      </div>
      <div className="conv-box conv-to">
        <span className="conv-k">{to}</span>
        <div className="conv-row">
          <b className="conv-a" data-to>185,19</b>
          <span className="conv-cur"><svg className="coin-usdt" viewBox="0 0 2000 2000" aria-hidden="true"><circle cx="1000" cy="1000" r="1000" fill="#53ae94" /><path fill="#fff" d="M1123.42,866.76V718H1463.6V491.34H537.28V718H877.5V866.64C601,879.34,393.1,934.1,393.1,999.7s208,120.36,484.4,133.14v476.5h246V1132.8c276-12.74,483.48-67.46,483.48-133s-207.48-120.26-483.48-133m0,225.64v-.12c-6.94.44-42.6,2.58-122,2.58-63.48,0-108.14-1.8-123.88-2.62v.2C633.34,1081.66,451,1039.12,451,988.22S633.36,894.84,877.62,884V1050.1c16,1.1,61.76,3.8,124.92,3.8,75.86,0,114-3.16,121-3.8V884c243.8,10.86,425.72,53.44,425.72,104.16s-182,93.32-425.72,104.18" /></svg>{usd}</span>
        </div>
      </div>
      <div className="conv-slider"><span className="conv-fill" /><span className="conv-knob" /></div>
      <small className="conv-note">{note}</small>
    </div>
  );
}

/** A phone whose screen changes with the step: welcome, identity check, balance. */
export function Phone({ screens }: { screens: string[] }) {
  return (
    <div className="phone" aria-hidden="true">
      <div className="ph-notch" />
      <div className="ph-screen">
        <div className="ph-s ph-s0">
          <svg viewBox="0 0 100 100" className="ph-logo">{ANGLES.map((d, i) => <path key={d} d={piece(d)} fill={i < 3 ? "#E62987" : "#fff"} />)}</svg>
          <span className="ph-spin" />
        </div>
        <div className="ph-s ph-s1">
          <b>{screens[1]}</b>
          <span className="ph-id"><i /><i /><i /></span>
          <span className="ph-face"><i /></span>
          <span className="ph-ok">✓</span>
        </div>
        <div className="ph-s ph-s2">
          <span className="ph-k">{screens[2]}</span>
          <b className="ph-bal">US$ 2,480.00</b>
          <span className="ph-card" />
          <span className="ph-row"><i className="p" />Netflix<em>−15.49</em></span>
          <span className="ph-row"><i className="n" />Transfer · Lisboa<em>−300.00</em></span>
          <span className="ph-row"><i className="p" />USD → BRL<em>+1,000</em></span>
        </div>
      </div>
    </div>
  );
}

/** App Store / Google Play button; "coming soon" until the links exist. */
export function StoreBadge({ store, soon }: { store: "apple" | "google"; soon: string }) {
  return (
    <span className="store" role="img" aria-label={`${store === "apple" ? "App Store" : "Google Play"}: ${soon}`}>
      {store === "apple" ? (
        <svg viewBox="0 0 24 24"><path fill="currentColor" d="M16.4 12.6c0-2.4 2-3.6 2.1-3.7-1.2-1.7-3-1.9-3.6-2-1.5-.2-3 .9-3.8.9s-2-.9-3.3-.9c-1.7 0-3.3 1-4.2 2.6-1.8 3.1-.5 7.6 1.3 10.1.9 1.2 1.9 2.6 3.2 2.5 1.3-.1 1.8-.8 3.3-.8s2 .8 3.3.8c1.4 0 2.3-1.2 3.1-2.5 1-1.4 1.4-2.8 1.4-2.9 0 0-2.8-1.1-2.8-4.1zM14 5.3c.7-.9 1.2-2 1-3.2-1 0-2.2.7-3 1.6-.6.7-1.2 1.9-1 3 1.1.1 2.3-.6 3-1.4z" /></svg>
      ) : (
        <svg viewBox="0 0 24 24"><path fill="currentColor" d="M4 2.6c-.3.3-.4.7-.4 1.2v16.4c0 .5.1.9.4 1.2l9.2-9.4L4 2.6zm10.4 9.4 2.9-2.9-11-6.4 8.1 9.3zm0 0-8.1 9.3 11-6.4-2.9-2.9zm3.9-2.3-3 2.3 3 2.3 3.4-2c.9-.5.9-1.3 0-1.8l-3.4-2z" /></svg>
      )}
      <span>
        <small>{soon}</small>
        <b>{store === "apple" ? "App Store" : "Google Play"}</b>
      </span>
    </span>
  );
}
