import { Fragment, useEffect, useRef, useState } from "react";
import { COPY, CONTACT, waLink, type Lang } from "./copy";
import { Mark, Wordmark } from "./Logo";
import { useMotion } from "./motion";
import { Card3D, Converter, DataGrid, HexActor, HexStill, Phone, StoreBadge } from "./Visuals";

type Theme = "dark" | "light";

const pick = <T,>(key: string, ok: readonly T[], fallback: T): T => {
  try {
    const v = localStorage.getItem(key) as T | null;
    if (v && ok.includes(v)) return v;
  } catch {
    /* storage blocked: use the default */
  }
  return fallback;
};
/* Time zones of Portuguese- and Spanish-speaking countries. The device's time zone says where the visitor
   is without any network call or location prompt. */
const PT_ZONES = /^(America\/(Sao_Paulo|Bahia|Fortaleza|Recife|Belem|Manaus|Cuiaba|Campo_Grande|Porto_Velho|Boa_Vista|Rio_Branco|Araguaina|Maceio|Santarem|Noronha|Eirunepe)|Europe\/Lisbon|Atlantic\/(Madeira|Azores|Cape_Verde)|Africa\/(Luanda|Maputo|Bissau|Sao_Tome))$/;
const ES_ZONES = /^(America\/(Argentina\/.+|Buenos_Aires|Cordoba|Mendoza|Montevideo|Santiago|Punta_Arenas|Bogota|Lima|Caracas|La_Paz|Asuncion|Guayaquil|Mexico_City|Cancun|Merida|Monterrey|Matamoros|Chihuahua|Ciudad_Juarez|Ojinaga|Mazatlan|Bahia_Banderas|Hermosillo|Tijuana|Guatemala|El_Salvador|Tegucigalpa|Managua|Costa_Rica|Panama|Havana|Santo_Domingo|Puerto_Rico)|Europe\/Madrid|Africa\/(Ceuta|Malabo)|Atlantic\/Canary|Pacific\/(Easter|Galapagos))$/;

/**
 * The language a first-time visitor sees, by country: Portuguese in Brazil, Portugal and other
 * Portuguese-speaking countries, Spanish in Spain and Spanish-speaking Latin America, English everywhere
 * else. If the device gives no time zone, fall back to the browser's language.
 */
export const countryLang = (zone?: string, browser?: string): Lang => {
  if (zone) return PT_ZONES.test(zone) ? "pt" : ES_ZONES.test(zone) ? "es" : "en";
  const l = (browser || "en").slice(0, 2);
  return l === "pt" ? "pt" : l === "es" ? "es" : "en";
};
const PT_COUNTRIES = ["BR", "PT", "AO", "MZ", "CV", "GW", "ST", "TL"];
const ES_COUNTRIES = ["ES", "AR", "UY", "MX", "CO", "CL", "PE", "VE", "EC", "BO", "PY", "GT", "HN", "SV", "NI", "CR", "PA", "CU", "DO", "PR", "GQ"];
export const langOfCountry = (cc: string): Lang => (PT_COUNTRIES.includes(cc) ? "pt" : ES_COUNTRIES.includes(cc) ? "es" : "en");

/**
 * Where the visitor's connection is, as a two-letter country code, or null if it cannot be found within
 * a second and a half. Asks Cloudflare's trace endpoint (it answers "loc=BR"); nothing is stored but the
 * country, for this browser session.
 */
async function countryByNetwork(): Promise<string | null> {
  try {
    const saved = sessionStorage.getItem("cp-country");
    if (saved) return saved;
  } catch {
    /* ignore */
  }
  const ask = async (url: string) => {
    const ctl = new AbortController();
    const timer = setTimeout(() => ctl.abort(), 1500);
    try {
      const txt = await (await fetch(url, { signal: ctl.signal, cache: "no-store" })).text();
      const m = /^loc=([A-Z]{2})$/m.exec(txt);
      if (!m) throw new Error("no country");
      return m[1];
    } finally {
      clearTimeout(timer);
    }
  };
  try {
    const cc = await Promise.any([ask("/cdn-cgi/trace"), ask("https://www.cloudflare.com/cdn-cgi/trace")]);
    try {
      sessionStorage.setItem("cp-country", cc);
    } catch {
      /* ignore */
    }
    return cc;
  } catch {
    return null;
  }
}

const visitorLang = (): Lang => {
  let zone: string | undefined;
  try {
    zone = Intl.DateTimeFormat().resolvedOptions().timeZone;
  } catch {
    /* ignore */
  }
  return countryLang(zone, navigator.language);
};

/** A headline split into masked words that motion.ts raises one by one; screen readers get the sentence once. */
function Words({ text }: { text: string }) {
  const w = text.split(" ");
  return (
    <>
      <span className="sr">{text}</span>
      <span className="wds" aria-hidden="true">
        {w.map((x, i) => (
          <Fragment key={i}>
            <span className="w">
              <span className="wi">{x}</span>
            </span>
            {i < w.length - 1 ? " " : null}
          </Fragment>
        ))}
      </span>
    </>
  );
}

function Stores({ soon }: { soon: string }) {
  return (
    <div className="stores">
      <StoreBadge store="apple" soon={soon} />
      <StoreBadge store="google" soon={soon} />
    </div>
  );
}

const WaIcon = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path fill="currentColor" d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2c-1.6 0-3.1-.4-4.4-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1-.7-.3-1.4-.7-2-1.3-.6-.5-1-1.2-1.3-1.8-.1-.2 0-.4.1-.5l.4-.5.3-.4v-.5l-.8-1.9c-.2-.5-.4-.4-.6-.4h-.5c-.2 0-.5.1-.7.3-.2.3-.9.9-.9 2.2s.9 2.5 1 2.7c.1.2 1.8 2.8 4.4 3.9 1.6.7 2.3.8 3.1.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.1-1.2l-.7-.2z" />
  </svg>
);

export function App() {
  const [lang, setLang] = useState<Lang>(() => pick("cp-lang-choice", ["pt", "en", "es"] as const, visitorLang()));
  const [theme, setTheme] = useState<Theme>(() => pick("cp-theme", ["dark", "light"] as const, "dark"));
  const [who, setWho] = useState("daily");
  const [menu, setMenu] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const t = COPY[lang];
  // Language order: the visitor's own pick, then the country of their connection, then the device's
  // time zone, then the system language. The page opens on the time-zone guess and corrects itself
  // if the connection says otherwise.
  useEffect(() => {
    let live = true;
    try {
      if (localStorage.getItem("cp-lang-choice")) return;
    } catch {
      /* ignore */
    }
    void countryByNetwork().then((cc) => {
      let picked = false;
      try {
        picked = !!localStorage.getItem("cp-lang-choice"); // the visitor may have picked while we were asking
      } catch {
        /* ignore */
      }
      if (live && cc && !picked) setLang(langOfCountry(cc));
    });
    return () => {
      live = false;
    };
  }, []);
  // A language picked by hand is remembered; otherwise each visit follows the visitor's country.
  const chooseLang = (l: Lang) => {
    setLang(l);
    try {
      localStorage.setItem("cp-lang-choice", l);
    } catch {
      /* ignore */
    }
  };

  useMotion(root, [lang]);

  useEffect(() => {
    document.documentElement.lang = lang === "pt" ? "pt-BR" : lang;
    document.title = t.seo.title;
    document.querySelector('meta[name="twitter:title"]')?.setAttribute("content", t.seo.title);
    document.querySelector('meta[name="twitter:description"]')?.setAttribute("content", t.seo.desc);
    document.querySelector('meta[name="description"]')?.setAttribute("content", t.seo.desc);
    document.querySelector('meta[property="og:title"]')?.setAttribute("content", t.seo.title);
    document.querySelector('meta[property="og:description"]')?.setAttribute("content", t.seo.desc);
  }, [lang, t]);
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    try {
      localStorage.setItem("cp-theme", theme);
    } catch {
      /* ignore */
    }
  }, [theme]);

  const prof = t.who.profiles.find((p) => p.id === who) ?? t.who.profiles[0];
  const P = t.pillars;
  const links = [
    ["#card", t.nav.card],
    ["#send", t.nav.send],
    ["#ramp", t.nav.ramp],
    ["#who", t.nav.who],
    ["#how", t.nav.how],
  ] as const;

  return (
    <div className="cp" ref={root}>
      <DataGrid />
      <header className="nav">
        <div className="wrap nav-in">
          <a href="#top" className="nav-logo" aria-label="CryptoPratic">
            <Wordmark />
          </a>
          <nav className="nav-links" aria-label="Menu">
            {links.map(([h, l]) => (
              <a key={h} href={h}>
                {l}
              </a>
            ))}
          </nav>
          <div className="nav-r">
            <div className="seg" role="group" aria-label="Idioma / Language">
              {(["pt", "en", "es"] as const).map((l) => (
                <button key={l} type="button" aria-pressed={lang === l} onClick={() => chooseLang(l)}>
                  {l.toUpperCase()}
                </button>
              ))}
            </div>
            <button type="button" className="icon-btn" aria-label={theme === "dark" ? "Light theme" : "Dark theme"} onClick={() => setTheme(theme === "dark" ? "light" : "dark")}>
              {theme === "dark" ? (
                <svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" strokeWidth="1.8" /><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" /></svg>
              ) : (
                <svg viewBox="0 0 24 24"><path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" /></svg>
              )}
            </button>
            <a className="btn btn-pink nav-cta" href="#download">
              {t.nav.download}
            </a>
            <button type="button" className="icon-btn menu-btn" aria-label="Menu" aria-expanded={menu} onClick={() => setMenu(!menu)}>
              <svg viewBox="0 0 24 24"><path d={menu ? "M6 6l12 12M18 6L6 18" : "M4 7h16M4 12h16M4 17h16"} stroke="currentColor" strokeWidth="2" strokeLinecap="round" /></svg>
            </button>
          </div>
        </div>
        <div className={`mobile${menu ? " open" : ""}`}>
          {links.map(([h, l]) => (
            <a key={h} href={h} onClick={() => setMenu(false)}>
              {l}
            </a>
          ))}
          <a className="btn btn-pink" href="#download" onClick={() => setMenu(false)}>
            {t.nav.download}
          </a>
        </div>
      </header>

      <main id="top">
        {/* 1 · Hero: the six triangles fly in and lock into the mark */}
        <section className="hero">
          <div className="wrap hero-grid">
            <div className="hero-copy">
              <span className="eyebrow">{t.hero.eyebrow}</span>
              <h1>
                <span className="ln"><span className="ln-i">{t.hero.h1a}</span></span>
                <span className="ln pk"><span className="ln-i">{t.hero.h1b}</span></span>
              </h1>
              <p className="lead">{t.hero.lead}</p>
              <div className="hero-cta">
                <Stores soon={t.hero.soon} />
                <a className="btn btn-ghost" href={waLink(t.wa)} target="_blank" rel="noreferrer">
                  <WaIcon />
                  {t.hero.talk}
                </a>
              </div>
            </div>
            <div className="hero-stage">
              <div className="ring" aria-hidden="true" />
              <Photo src="card-glass" className="hero-photo" eager alt={t.pillars.card.k + " CryptoPratic"} />
              <PayChip place={t.hero.chipPlace} paid={t.hero.chipPaid} amount="R$ 18,50" className="hero-chip" />
              <div className="slot slot-hero" data-hex data-spread="0">
                <HexStill />
              </div>
            </div>
          </div>
        </section>

        {/* 2 · The problem */}
        <section className="band problem" id="problem">
          <div className="wrap">
            <div className="head">
              <span className="eyebrow">{t.problem.eyebrow}</span>
              <h2><Words text={t.problem.h2} /></h2>
            </div>
            <ol className="pains">
              {t.problem.items.map((it, i) => (
                <li key={it.t} className="pain">
                  <span className="pain-n">{String(i + 1).padStart(2, "0")}</span>
                  <b>{it.t}</b>
                  <p>{it.d}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* 2b · Pix global: a real payment at a real counter */}
        <section className="band pix" id="pix">
          <div className="wrap pix-grid">
            <div className="pix-photos">
              <Photo src="cafe-pay" className="pix-main" />
              <PayChip place={t.pix.chipPlace} paid={t.pix.chipPaid} amount="R$ 24,00" className="pix-chip" />
              <Photo src="card-couple" className="pix-inset" cap={t.pix.cap} />
            </div>
            <div className="pix-copy">
              <span className="eyebrow">{t.pix.eyebrow}</span>
              <h2><Words text={t.pix.h2} /></h2>
              <p className="lead">{t.pix.lead}</p>
              <ul className="ticks">{t.pix.li.map((l) => <li key={l}>{l}</li>)}</ul>
            </div>
          </div>
        </section>

        {/* 3 · One app, three powers: the scattered pieces assemble into the mark */}
        <section className="band split" id="pillars">
          <div className="wrap split-in">
            <div className="slot slot-split" data-hex data-spread="1">
              <HexStill />
            </div>
            <div className="head center">
              <span className="eyebrow">{P.eyebrow}</span>
              <h2><Words text={P.h2} /></h2>
            </div>
            <div className="trio">
              {[P.card, P.send, P.ramp].map((p, i) => (
                <a key={p.n} className="trio-i" href={["#card", "#send", "#ramp"][i]}>
                  <span className="trio-n">{p.n}</span>
                  <b>{p.k}</b>
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* 3a · Card */}
        <section className="pillar" id="card">
          <div className="wrap pillar-grid">
            <div className="pillar-copy">
              <span className="pillar-k"><em>{P.card.n}</em> {P.card.k}</span>
              <h2><Words text={P.card.h} /></h2>
              <p className="lead">{P.card.d}</p>
              <ul className="ticks">{P.card.li.map((l) => <li key={l}>{l}</li>)}</ul>
            </div>
            <div className="pillar-vis with-photo">
              <Photo src="card-visa" cap={t.caps.card} />
              <Card3D />
            </div>
          </div>
        </section>

        {/* 3b · Transfers */}
        <section className="pillar pillar-alt" id="send">
          <div className="wrap pillar-grid">
            <div className="pillar-vis with-photo">
              <Photo src="receive" cap={t.caps.send} />
              <div className="race" aria-hidden="true">
                <div className="race-row bank">
                  <span>{P.send.bank}</span>
                  <span className="race-bar"><i /></span>
                  <em>{P.send.bankV}</em>
                </div>
                <div className="race-row us">
                  <span>{P.send.us}</span>
                  <span className="race-bar"><i /></span>
                  <em>{P.send.usV}</em>
                </div>
              </div>
            </div>
            <div className="pillar-copy">
              <span className="pillar-k"><em>{P.send.n}</em> {P.send.k}</span>
              <h2><Words text={P.send.h} /></h2>
              <p className="lead">{P.send.d}</p>
              <ul className="ticks">{P.send.li.map((l) => <li key={l}>{l}</li>)}</ul>
            </div>
          </div>
        </section>

        {/* 3c · On/off-ramp */}
        <section className="pillar" id="ramp">
          <div className="wrap pillar-grid">
            <div className="pillar-copy">
              <span className="pillar-k"><em>{P.ramp.n}</em> {P.ramp.k}</span>
              <h2><Words text={P.ramp.h} /></h2>
              <p className="lead">{P.ramp.d}</p>
              <ul className="ticks">{P.ramp.li.map((l) => <li key={l}>{l}</li>)}</ul>
            </div>
            <div className="pillar-vis with-photo">
              <Photo src="friends" cap={t.caps.ramp} />
              <Converter from={P.ramp.from} to={P.ramp.to} note={P.ramp.note} usd={P.ramp.usd} />
            </div>
          </div>
        </section>

        {/* 4 · Who are you? */}
        <section className="band who" id="who">
          <div className="wrap">
            <div className="head">
              <span className="eyebrow">{t.who.eyebrow}</span>
              <h2><Words text={t.who.h2} /></h2>
              <p className="lead">{t.who.lead}</p>
            </div>
            <div className="picker">
              <div className="who-list" role="tablist" aria-label={t.who.youare}>
                <p>{t.who.youare}</p>
                {t.who.profiles.map((p) => (
                  <button key={p.id} type="button" role="tab" aria-selected={p.id === who} onClick={() => setWho(p.id)}>
                    <Mark size={18} mono={p.id === who ? "var(--pink)" : "currentColor"} />
                    {p.label}
                  </button>
                ))}
              </div>
              <div className="who-panel" key={who} role="tabpanel">
                <span className="lbl">{prof.label} · {t.who.forYou}</span>
                <h3>{prof.h}</h3>
                <p>{prof.d}</p>
                <ul className="ticks">{prof.li.map((l) => <li key={l}>{l}</li>)}</ul>
                <div className="who-cta">
                  <Stores soon={t.hero.soon} />
                  <a className="btn btn-wa" href={waLink(t.waProfile.replace("{p}", ("me" in prof && prof.me) || prof.label.toLowerCase()))} target="_blank" rel="noreferrer">
                    <WaIcon />
                    {t.who.talk}
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 5 · How it works: the phone changes with the scroll */}
        <section className="how" id="how">
          <div className="wrap how-grid">
            <div>
              <div className="head">
                <span className="eyebrow">{t.how.eyebrow}</span>
                <h2><Words text={t.how.h2} /></h2>
              </div>
              <ol className="steps">
                {t.how.steps.map((s, i) => (
                  <li key={s.t} className="step">
                    <span className="step-n">{i + 1}</span>
                    <span>
                      <b>{s.t}</b>
                      <p>{s.d}</p>
                    </span>
                  </li>
                ))}
              </ol>
            </div>
            <Phone screens={t.how.screens} />
          </div>
        </section>

        {/* 6 · Trust */}
        <section className="band trust">
          <div className="wrap">
            <div className="head">
              <span className="eyebrow">{t.trust.eyebrow}</span>
              <h2><Words text={t.trust.h2} /></h2>
            </div>
            <ul className="trust-grid">
              {t.trust.items.map((it, i) => (
                <li key={it.t} className="trust-i">
                  <TrustIcon kind={(["id", "fee", "people"] as const)[i] ?? "id"} />
                  <b>{it.t}</b>
                  <p>{it.d}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* 7 · Partners */}
        <section className="band partners">
          <div className="wrap">
            <div className="head center">
              <span className="eyebrow">{t.partners.eyebrow}</span>
              <h2><Words text={t.partners.h2} /></h2>
            </div>
            <div className="logos">
              <a className="logo-tile" href="https://ashar.finance" target="_blank" rel="noreferrer" title="Ashar">
                <img src="partners/ashar.svg" alt="Ashar" />
              </a>
              <a className="logo-tile" href="https://regolda.com" target="_blank" rel="noreferrer" title="Regolda">
                <img src="partners/regolda.svg" alt="" />
                <span className="rg-name">REGOLDA</span>
              </a>
              <span className="logo-tile soon">{t.partners.soon}</span>
            </div>
          </div>
        </section>

        {/* 8 · Finale: the mark comes back together */}
        <section className="finale" id="download">
          <div className="wrap fin-grid">
            <div>
              <h2><Words text={t.finale.h2} /></h2>
              <p className="lead">{t.finale.lead}</p>
              <div className="hero-cta">
                <Stores soon={t.hero.soon} />
                <a className="btn btn-wa" href={waLink(t.wa)} target="_blank" rel="noreferrer">
                  <WaIcon />
                  {t.hero.talk}
                </a>
              </div>
            </div>
            <div className="slot slot-fin" data-hex data-spread="0">
              <HexStill />
            </div>
          </div>
        </section>
      </main>

      <footer className="foot">
        <div className="wrap foot-in">
          <Wordmark mono />
          <div className="foot-c">
            <span>{t.foot.contact}</span>
            <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
            <a href={waLink(t.wa)} target="_blank" rel="noreferrer">WhatsApp {CONTACT.whatsappLabel}</a>
          </div>
          <span className="foot-r">© {new Date().getFullYear()} CryptoPratic. {t.foot.rights}</span>
        </div>
      </footer>
      <HexActor />
    </div>
  );
}

/**
 * One icon per trust promise, so each card says what it means at a glance:
 * an ID card with a check (identity verification), a receipt with the cost
 * shown (clear fees) and a speech bubble with a person (real human support).
 */
function TrustIcon({ kind }: { kind: "id" | "fee" | "people" }) {
  const common = { width: 26, height: 26, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 1.8, strokeLinecap: "round" as const, strokeLinejoin: "round" as const, "aria-hidden": true };
  return (
    <span className="trust-ico">
      {kind === "id" && (
        <svg {...common}>
          <rect x="2.5" y="5" width="19" height="14" rx="2.5" />
          <circle cx="8.5" cy="11" r="2.2" />
          <path d="M5 16.2c.7-1.6 2-2.4 3.5-2.4s2.8.8 3.5 2.4" />
          <path d="M14.5 10h4M14.5 13h2.5" />
          <path d="m15.5 16.3 1.3 1.2 2.6-2.6" />
        </svg>
      )}
      {kind === "fee" && (
        <svg {...common}>
          <path d="M6 3h12v18l-2-1.4-2 1.4-2-1.4-2 1.4-2-1.4L6 21z" />
          <path d="M9 8h6M9 11.5h6" />
          <path d="m9.5 17 5-3.5" />
          <circle cx="9.7" cy="14.2" r=".6" fill="currentColor" />
          <circle cx="14.3" cy="16.6" r=".6" fill="currentColor" />
        </svg>
      )}
      {kind === "people" && (
        <svg {...common}>
          <path d="M21 11.5c0 4.1-4 7.5-9 7.5-1.3 0-2.6-.2-3.7-.6L3.5 20l1.3-3.6C3.7 15 3 13.3 3 11.5 3 7.4 7 4 12 4s9 3.4 9 7.5z" />
          <circle cx="12" cy="9.6" r="2" />
          <path d="M8.8 15c.6-1.6 1.8-2.5 3.2-2.5s2.6.9 3.2 2.5" />
        </svg>
      )}
    </span>
  );
}

/** A real-life photo in a rounded frame, with an optional caption that says what is happening in it. */
function Photo({ src, cap, alt, className = "", eager = false }: { src: string; cap?: string; alt?: string; className?: string; eager?: boolean }) {
  return (
    <figure className={`photo ${className}`}>
      <img src={`people/${src}.webp`} alt={alt ?? cap ?? ""} loading={eager ? "eager" : "lazy"} decoding="async" fetchPriority={eager ? "high" : undefined} draggable={false} />
      {cap && <figcaption>{cap}</figcaption>}
    </figure>
  );
}

/** The receipt of an everyday purchase: where, how much, and that it was paid with digital dollars. */
function PayChip({ place, paid, amount, className = "" }: { place: string; paid: string; amount: string; className?: string }) {
  return (
    <div className={`paychip ${className}`} aria-hidden="true">
      <span className="paychip-ok">✓</span>
      <span className="paychip-t">
        <b>{amount}</b>
        <small>{place}</small>
      </span>
      <em>{paid}</em>
    </div>
  );
}
