import React, { useEffect, useState } from "react";
import { motion, MotionConfig, AnimatePresence } from "motion/react";
import {
  Globe2,
  ChevronDown,
  Menu,
  X,
  Play,
  Plus,
  Minus,
  Search,
  Mail,
  Check,
  ShieldCheck,
} from "lucide-react";
import { en, de } from "./content";
import { Deck, Dialog } from "./Deck";
import { Tour } from "./Tour.jsx";
import { Landscape, StoreIcon } from "./Landscape";
import { site, draft } from "./config";
import { Legal } from "./Legal";

const routes = ["support", "privacy", "terms", "impressum"];
const ids = ["features", "how-it-works", "faq"];
export function route(path) {
  const bits = path
    .replace(/index\.html$/, "")
    .split("/")
    .filter(Boolean);
  const german = bits[0] === "de";
  if (german) bits.shift();
  const t = german ? de : en,
    page = bits.join("/"),
    home = german ? "/de/" : "/";
  const title = page
    ? routes.includes(page)
      ? t.links[routes.indexOf(page)]
      : t.notFound
    : german
      ? "Karteikarten für Android"
      : "Flashcards for Android";
  return {
    t,
    page,
    home,
    german,
    title: page ? title + " · Recallody" : "Recallody · " + title,
  };
}
function Brand({ home }) {
  return (
    <a className="brand inline-flex items-center" href={home}>
      <img width="58" height="58" src="/recallody-mark.png" alt="" />
      Recallody
    </a>
  );
}
function Header({ ctx, show }) {
  const { t, page, german, home } = ctx;
  const [panel, set] = useState("");
  useEffect(() => {
    const clear = (e) => {
      if (
        e.key === "Escape" ||
        (e.type === "pointerdown" && !e.target.closest("header"))
      )
        set("");
    };
    document.addEventListener("keydown", clear);
    document.addEventListener("pointerdown", clear);
    return () => {
      document.removeEventListener("keydown", clear);
      document.removeEventListener("pointerdown", clear);
    };
  }, []);
  const toggle = (name) => set((v) => (v === name ? "" : name));
  const nav = t.nav.map((label, j) => (
    <a
      key={j}
      onClick={() => set("")}
      href={home + (j === 3 ? "support/" : "#" + ids[j])}
    >
      {label}
    </a>
  ));
  const store = (
    <>
      <StoreIcon />
      {t.get}
    </>
  );
  return (
    <header>
      <div className="wrap header-inner flex items-center justify-between">
        <Brand home={home} />
        <nav className="links">{nav}</nav>
        <div className="flex items-center actions">
          <div className="relative">
            <button
              className="lang"
              aria-expanded={panel === "lang"}
              aria-label={t.language}
              onClick={() => toggle("lang")}
            >
              <Globe2 size={19} />
              {german ? "DE" : "EN"}
              <ChevronDown size={16} />
            </button>
            {panel === "lang" && (
              <div className="lang-list popup">
                {["English", "Deutsch"].map((l, j) => (
                  <a
                    key={l}
                    href={(j ? "/de/" : "/") + (page ? page + "/" : "")}
                    onClick={(e) => {
                      e.currentTarget.hash = location.hash;
                      set("");
                    }}
                    lang={j ? "de" : "en"}
                  >
                    {l}
                    {Boolean(j) === german && <Check size={17} />}
                  </a>
                ))}
              </div>
            )}
          </div>
          {site.playURL ? (
            <a className="store" href={site.playURL}>
              {store}
            </a>
          ) : (
            <button
              className="store"
              onClick={() => {
                set("");
                show("release");
              }}
            >
              {store}
            </button>
          )}
          <button
            className="burger"
            aria-expanded={panel === "menu"}
            aria-label={t.menu}
            onClick={() => toggle("menu")}
          >
            {panel === "menu" ? <X /> : <Menu />}
          </button>
        </div>
        {panel === "menu" && (
          <motion.nav
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            className="mobile-nav popup"
          >
            {nav}
            <button
              onClick={() => {
                set("");
                if (site.playURL) location.assign(site.playURL);
                else show("release");
              }}
            >
              <StoreIcon />
              {t.get}
            </button>
          </motion.nav>
        )}
      </div>
    </header>
  );
}
function Hero({ t, show }) {
  return (
    <section className="hero">
      <Landscape />
      <div className="wrap hero-inner">
        <div className="copy">
          <h1>
            {t.title[0]}
            <br />
            {t.title[1]}
            <span>
              {t.title[2]}
              <svg
                aria-hidden="true"
                viewBox="0 0 202 20"
                fill="none"
                preserveAspectRatio="none"
              >
                <motion.path
                  d="M3 16Q80 -2 197 8Q131 6 46 18"
                  stroke="#27cbb9"
                  strokeWidth="5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  initial={{ pathLength: 0.01 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 0.55 }}
                />
              </svg>
            </span>
          </h1>
          <p>{t.intro}</p>
          <div className="cta-row flex items-center flex-wrap">
            <button className="primary" onClick={() => show("quiz")}>
              <Play size={19} fill="currentColor" />
              {t.start}
            </button>
            <span className="assure inline-flex items-center gap-1.5">
              <ShieldCheck size={19} />
              {t.noSignup}
            </span>
          </div>
        </div>
        <Deck t={t} />
      </div>
    </section>
  );
}
function Questions({ list }) {
  const [current, update] = useState("");
  return (
    <div className="questions">
      {list.map(([q, a]) => {
        const open = current === q;
        return (
          <div key={q}>
            <h3>
              <button
                aria-expanded={open}
                onClick={() => update(open ? "" : q)}
              >
                {q}
                {open ? <Minus /> : <Plus />}
              </button>
            </h3>
            <AnimatePresence initial={false}>
              {open && (
                <motion.div
                  className="overflow-hidden"
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.25 }}
                >
                  <p>{a}</p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
function Support({ t }) {
  const [term, set] = useState("");
  const list = t.guides.filter((row) =>
    row.join(" ").toLowerCase().includes(term.trim().toLowerCase()),
  );
  return (
    <>
      <p className="mt-4">{t.helpIntro}</p>
      <label className="searchbox">
        <Search />
        <input
          type="search"
          aria-label={t.search}
          placeholder={t.search}
          value={term}
          onChange={(e) => set(e.target.value)}
        />
      </label>
      {list.length ? <Questions list={list} /> : <p role="status">{t.empty}</p>}
      <aside className="help-note">
        <h2>{t.contact}</h2>
        <p>{t.contactBody}</p>
        {site.supportEmail ? (
          <a href={"mailto:" + site.supportEmail}>
            <Mail size={18} />
            {site.supportEmail}
          </a>
        ) : (
          <p>{t.offlineHelp}</p>
        )}
      </aside>
    </>
  );
}
export function App({ path }) {
  const ctx = route(path),
    { t, page, home } = ctx;
  const [mode, show] = useState("");
  const faq = site.playURL ? t.faq.slice(0, -1) : t.faq;
  return (
    <MotionConfig reducedMotion="user">
      <Header ctx={ctx} show={show} />
      <main>
        {!page ? (
          <>
            <Hero t={t} show={show} />
            <Tour t={t} lang={ctx.german ? "de" : "en"} />
            <section id="faq" className="section narrow">
              <h2>{t.faqTitle}</h2>
              <Questions list={faq} />
              <p className="mt-10">
                {t.more}{" "}
                <a className="inline-link" href={home + "support/"}>
                  {t.help}
                </a>
              </p>
            </section>
          </>
        ) : (
          <article className="section narrow sub">
            <a href={home} className="inline-link">
              {t.back}
            </a>
            <h1>
              {routes.includes(page)
                ? t.links[routes.indexOf(page)]
                : t.notFound}
            </h1>
            {page === "support" ? (
              <Support t={t} />
            ) : (
              routes.includes(page) && <Legal ctx={ctx} />
            )}
          </article>
        )}
      </main>
      <footer>
        <div className="wrap flex items-center justify-between flex-wrap gap-6">
          <Brand home={home} />
          <div className="flex gap-x-6 gap-y-3 flex-wrap">
            {routes.map((r, i) => (
              <a key={r} href={home + r + "/"}>
                {t.links[i]}
              </a>
            ))}
          </div>
        </div>
      </footer>
      {mode && <Dialog t={t} mode={mode} show={show} />}
    </MotionConfig>
  );
}
