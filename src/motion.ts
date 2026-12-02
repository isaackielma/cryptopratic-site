import { useEffect } from "react";
import type { RefObject } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { reduceMotion } from "./Visuals";

gsap.registerPlugin(ScrollTrigger);
ScrollTrigger.config({ ignoreMobileResize: true });
const EASE = "expo.out";

/**
 * The whole page as one film. Smooth scroll on GSAP's clock, then one
 * timeline or trigger per scene. Nothing pins in a way that can leave a
 * scene half off screen: every scene is readable at every scroll position.
 */
export function useMotion(root: RefObject<HTMLElement | null>, deps: unknown[]) {
  useEffect(() => {
    const el = root.current;
    if (!el || reduceMotion()) return;
    el.classList.add("mo");

    const lenis = new Lenis({ duration: 1.15, anchors: { offset: -76 } });
    lenis.on("scroll", ScrollTrigger.update);
    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    const ctx = gsap.context(() => {
      const q = gsap.utils.selector(el);
      const once = (trigger: Element | string, start = "top 85%") => ({ trigger, start, once: true });
      const mm = gsap.matchMedia();

      /* Hero: the title rises out of its masks, the copy and stores follow, the ring opens. */
      gsap
        .timeline({ defaults: { ease: EASE }, delay: 0.15 })
        .from(q(".hero .ln-i"), { yPercent: 115, duration: 1.3, stagger: 0.12 })
        .from(q(".hero .eyebrow"), { y: 16, autoAlpha: 0, duration: 0.8 }, 0.1)
        .from(q(".hero .lead, .hero .hero-cta"), { y: 28, autoAlpha: 0, duration: 1.1, stagger: 0.12 }, 0.45)
        .from(q(".hero .ring"), { scale: 0.5, autoAlpha: 0, rotation: -90, duration: 1.6 }, 0.1);
      gsap.to(q(".hero .ring"), { rotation: 120, scale: 1.15, ease: "none", scrollTrigger: { trigger: q(".hero")[0], start: "top top", end: "bottom top", scrub: 0.6 } });
      gsap.to(q(".hero-copy"), { y: -60, autoAlpha: 0.4, ease: "none", scrollTrigger: { trigger: q(".hero")[0], start: "top top", end: "bottom top", scrub: 0.6 } });

      /* Every headline rises word by word. */
      q(".wds").forEach((h) => {
        gsap.from(h.querySelectorAll(".wi"), { yPercent: 115, rotation: 4, duration: 1.15, stagger: 0.05, ease: EASE, scrollTrigger: once(h, "top 88%") });
      });
      q(".head .eyebrow, .head .lead").forEach((e) => gsap.from(e, { y: 24, autoAlpha: 0, duration: 1, ease: EASE, scrollTrigger: once(e, "top 90%") }));

      /* The problem: three pains dealt out like cards, tilting in from below. */
      const pains = q(".pain");
      if (pains.length)
        gsap.fromTo(pains, { y: 90, rotation: (i) => [-6, 3, -4][i % 3], autoAlpha: 0 }, {
          y: 0, rotation: 0, autoAlpha: 1, duration: 1.1, stagger: 0.12, ease: "back.out(1.3)", scrollTrigger: once(pains[0], "top 85%"),
          onComplete: () => gsap.set(pains, { clearProps: "transform" }),
        });

      /* The logo assembles: as its slot scrolls up, the scattered pieces fly together and lock into the
         finished mark before the heading arrives (HexActor reads data-spread every frame). */
      const splitSlot = q(".slot-split")[0] as HTMLElement | undefined;
      if (splitSlot)
        ScrollTrigger.create({
          trigger: splitSlot, start: "top bottom", end: "center 58%",
          onUpdate: (self) => (splitSlot.dataset.spread = Math.pow(1 - self.progress, 1.4).toFixed(3)),
          onLeave: () => (splitSlot.dataset.spread = "0"),
          onLeaveBack: () => (splitSlot.dataset.spread = "1"),
        });

      /* The split: the three powers fly out of the centre as the mark bursts. */
      const trio = q(".trio-i");
      if (trio.length) {
        mm.add("(min-width: 861px)", () => {
          gsap.fromTo(trio, { x: (i) => [260, 0, -260][i], y: 40, scale: 0.6, autoAlpha: 0 }, {
            x: 0, y: 0, scale: 1, autoAlpha: 1, ease: "power2.out", stagger: 0.05,
            scrollTrigger: { trigger: q(".trio")[0], start: "top 95%", end: "top 55%", scrub: 0.7 },
          });
        });
        mm.add("(max-width: 860px)", () => {
          gsap.from(trio, { y: 40, autoAlpha: 0, duration: 0.9, stagger: 0.1, ease: EASE, scrollTrigger: once(trio[0], "top 90%") });
        });
      }

      /* Pillar copy: each block rises in. */
      q(".pillar-copy").forEach((c) => gsap.from(c.querySelectorAll(".pillar-k, .lead, .ticks li"), { y: 34, autoAlpha: 0, duration: 1, stagger: 0.07, ease: EASE, scrollTrigger: once(c, "top 78%") }));

      /* The card turns all the way round as you scroll past, leaning toward you. */
      const card = q(".card3d")[0];
      if (card) {
        gsap.fromTo(card, { rotationY: -40, rotationX: 18, rotationZ: -8 }, {
          rotationY: 320, rotationX: -6, rotationZ: 4, ease: "none",
          scrollTrigger: { trigger: q("#card")[0], start: "top bottom", end: "bottom top", scrub: 0.9 },
        });
        gsap.fromTo(q(".card-shadow"), { scaleX: 0.6, autoAlpha: 0.3 }, { scaleX: 1, autoAlpha: 0.7, ease: "none", scrollTrigger: { trigger: q("#card")[0], start: "top bottom", end: "center center", scrub: 0.9 } });
      }

      /* Transfers: the bank crawls, CryptoPratic arrives. */
      const race = q(".race")[0];
      if (race) {
        const st = { trigger: race, start: "top 92%", end: "top 45%", scrub: 0.6 };
        gsap.fromTo(q(".race-row.bank .race-bar i"), { scaleX: 0 }, { scaleX: 0.28, ease: "none", scrollTrigger: st });
        gsap.fromTo(q(".race-row.us .race-bar i"), { scaleX: 0 }, { scaleX: 1, ease: "power3.out", scrollTrigger: st });
      }

      /* On/off-ramp: the amounts convert as you scroll, the slider follows. */
      const conv = q(".conv")[0];
      if (conv) {
        const a = conv.querySelector<HTMLElement>("[data-from]")!, b = conv.querySelector<HTMLElement>("[data-to]")!;
        const fmt = (n: number) => n.toLocaleString(document.documentElement.lang || "pt-BR", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
        const st = { v: 100 };
        const sc = { trigger: conv, start: "top 90%", end: "bottom 45%", scrub: 0.6 };
        gsap.to(st, { v: 10000, ease: "power1.in", scrollTrigger: sc, onUpdate: () => { a.textContent = fmt(st.v); b.textContent = fmt(st.v / 5.4); } });
        gsap.fromTo(q(".conv-fill"), { scaleX: 0.02 }, { scaleX: 1, ease: "power1.in", scrollTrigger: sc });
        gsap.fromTo(q(".conv-knob"), { left: "1%" }, { left: "99%", ease: "power1.in", scrollTrigger: sc });
        gsap.fromTo(q(".conv-swap"), { rotation: 0 }, { rotation: 540, ease: "none", scrollTrigger: sc });
        gsap.from(q(".conv-box"), { y: 50, autoAlpha: 0, duration: 1, stagger: 0.15, ease: EASE, scrollTrigger: once(conv, "top 85%") });
      }

      /* Who are you: the profiles slide in, the panel rises. */
      const whoBtns = q(".who-list button");
      if (whoBtns.length) {
        // The buttons have their own CSS transition on transform: pause it while GSAP slides them in, then hand back
        // (otherwise the two fight and the buttons freeze part-way, cut off at the left edge).
        gsap.set(whoBtns, { transition: "none" });
        gsap.fromTo(whoBtns, { x: -50, autoAlpha: 0 }, {
          x: 0, autoAlpha: 1, duration: 0.85, stagger: 0.07, ease: EASE, scrollTrigger: once(whoBtns[0], "top 88%"),
          onComplete: () => gsap.set(whoBtns, { clearProps: "transform,transition,opacity,visibility" }),
        });
        // The panel keeps its own CSS entrance (it replays on every pick); a second GSAP entrance could leave it hidden.
      }

      /* How it works: each step lights up as it crosses the middle, and the phone shows its screen. */
      const steps = q(".step");
      const screens = q(".ph-s");
      const show = (i: number) => {
        steps.forEach((s, k) => s.classList.toggle("on", k === i));
        screens.forEach((s, k) => s.classList.toggle("on", k === i));
      };
      show(0);
      steps.forEach((s, i) => ScrollTrigger.create({ trigger: s, start: "top 62%", end: "bottom 38%", onEnter: () => show(i), onEnterBack: () => show(i) }));
      gsap.from(q(".phone"), { y: 120, rotation: 8, autoAlpha: 0, duration: 1.3, ease: EASE, scrollTrigger: once(q(".phone")[0], "top 88%") });
      mm.add("(min-width: 861px)", () => {
        gsap.fromTo(q(".phone"), { rotationY: -18 }, { rotationY: 14, ease: "none", scrollTrigger: { trigger: q(".how")[0], start: "top bottom", end: "bottom top", scrub: 0.8 } });
      });

      /* Real-life photos: each frame opens like a shutter and the picture settles; receipts pop in after. */
      q(".photo").forEach((f) => {
        gsap.fromTo(f, { clipPath: "inset(12% 12% 12% 12% round 28px)", autoAlpha: 0 }, { clipPath: "inset(0% 0% 0% 0% round 28px)", autoAlpha: 1, duration: 1.2, ease: EASE, scrollTrigger: once(f, "top 88%") });
        const img = f.querySelector("img");
        if (img) gsap.fromTo(img, { scale: 1.18 }, { scale: 1, duration: 1.6, ease: EASE, scrollTrigger: once(f, "top 88%") });
      });
      q(".paychip").forEach((c) => gsap.from(c, { y: 24, scale: 0.8, autoAlpha: 0, duration: 0.8, delay: 0.5, ease: "back.out(1.8)", scrollTrigger: once(c, "top 92%") }));
      gsap.from(q(".pix-copy > *"), { y: 30, autoAlpha: 0, duration: 1, stagger: 0.08, ease: EASE, scrollTrigger: once(".pix-copy", "top 80%") });

      /* Trust and partners rise in 3D. */
      const rise = (sel: string) => {
        const items = q(sel);
        if (!items.length) return;
        gsap.set(items, { transition: "none" });
        gsap.fromTo(items, { y: 70, rotationX: 35, transformPerspective: 900, autoAlpha: 0 }, {
          y: 0, rotationX: 0, autoAlpha: 1, duration: 1.05, stagger: 0.1, ease: EASE, scrollTrigger: once(items[0], "top 88%"),
          onComplete: () => gsap.set(items, { clearProps: "transform,transition" }),
        });
      };
      rise(".trust-i");
      rise(".logo-tile");

      /* Finale. */
      gsap.from(q(".finale .lead, .finale .hero-cta"), { y: 30, autoAlpha: 0, duration: 1.1, stagger: 0.12, ease: EASE, scrollTrigger: once(".finale", "top 70%") });
    }, el);

    /* Re-measure when images and fonts change the page height. */
    let lastH = el.offsetHeight, tm = 0;
    const ro = new ResizeObserver(() => {
      if (Math.abs(el.offsetHeight - lastH) < 2) return;
      lastH = el.offsetHeight;
      clearTimeout(tm);
      tm = window.setTimeout(() => ScrollTrigger.refresh(), 150);
    });
    ro.observe(el);
    document.fonts?.ready.then(() => ScrollTrigger.refresh());

    return () => {
      ro.disconnect();
      clearTimeout(tm);
      ctx.revert();
      gsap.ticker.remove(tick);
      lenis.destroy();
      el.classList.remove("mo");
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
}
