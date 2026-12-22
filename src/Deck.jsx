import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  ChevronLeft,
  ChevronRight,
  Volume2,
  X,
  Check,
  RotateCcw,
  RefreshCw,
  Play,
  CircleCheck,
} from "lucide-react";
import { cards } from "./content";
import { Spark } from "./Landscape";
export function Pic({ i }) {
  return i === 0 ? (
    <img
      draggable="false"
      alt=""
      className="card-pic"
      width="500"
      height="250"
      src="/alpine.webp"
    />
  ) : (
    <span
      aria-hidden="true"
      className="card-pic sprite"
      style={{
        backgroundPosition:
          ((i - 1) % 2) * 100 + "% " + (i > 2 ? "100%" : "0%"),
      }}
    />
  );
}
export function Deck({ t }) {
  const [i, change] = useState(0),
    [back, flip] = useState(false),
    [error, setError] = useState(false),
    [reading, setReading] = useState(false);
  const reduce = useReducedMotion(),
    [dir, setDir] = useState(1),
    gen = useRef(0);
  const c = cards[i],
    side = +back;
  function stop() {
    gen.current++;
    window.speechSynthesis?.cancel();
    setError(false);
    setReading(false);
  }
  function move(to, d) {
    stop();
    setDir(d);
    change((to + cards.length) % cards.length);
    flip(false);
  }
  function turn() {
    stop();
    flip((v) => !v);
  }
  function listen() {
    stop();
    if (!window.speechSynthesis || !window.SpeechSynthesisUtterance)
      return setError(true);
    const id = gen.current;
    const u = new SpeechSynthesisUtterance(c[side]);
    u.lang = back ? "en-US" : "de-DE";
    u.rate = 0.84;
    const voice = window.speechSynthesis
      .getVoices()
      .find(
        (v) =>
          v.lang.toLowerCase().startsWith(u.lang.slice(0, 2)) && v.localService,
      );
    if (voice) u.voice = voice;
    setReading(true);
    u.onend = () => {
      if (id === gen.current) setReading(false);
    };
    u.onerror = () => {
      if (id === gen.current) {
        setError(true);
        setReading(false);
      }
    };
    try {
      window.speechSynthesis.speak(u);
    } catch {
      setError(true);
      setReading(false);
    }
  }
  useEffect(
    () => () => {
      gen.current++;
      window.speechSynthesis?.cancel();
    },
    [],
  );
  useEffect(() => {
    if (!error && !reading) return;
    const h = setTimeout(() => {
      setError(false);
      setReading(false);
    }, 3800);
    return () => clearTimeout(h);
  }, [error, reading]);
  return (
    <div
      className="demo"
      aria-label={t.card}
      role="group"
      onKeyDown={(e) => {
        if (["ArrowRight", "ArrowLeft"].includes(e.key)) {
          e.preventDefault();
          const d = e.key === "ArrowRight" ? 1 : -1;
          move(i + d, d);
        }
      }}
    >
      <div className="stack">
        <Spark className="glint glint1" />
        <Spark className="glint glint2" />
        <svg
          className="rays"
          viewBox="0 0 52 50"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M11 24 16 5M24 32 41 16M30 43 47 39"
            stroke="currentColor"
            strokeWidth="5.6"
            strokeLinecap="round"
          />
        </svg>
        <div className="sheet sheet-a" />
        <div className="sheet sheet-b" />
        <div className="front-wrap">
          <AnimatePresence initial={false} mode="popLayout">
            <motion.div
              key={i}
              className="face"
              initial={
                reduce ? false : { x: dir * 55, opacity: 0, rotate: dir * 6 }
              }
              animate={{ x: 0, opacity: 1, rotate: 0 }}
              exit={
                reduce
                  ? { opacity: 0 }
                  : { x: dir * -85, opacity: 0, rotate: dir * -10 }
              }
              transition={{ duration: 0.26 }}
            >
              <motion.div
                className="paper"
                animate={{ rotateY: back && !reduce ? 180 : 0 }}
                transition={{ duration: 0.44, ease: [0.23, 0.7, 0.25, 1] }}
              >
                {[0, 1].map((n) => (
                  <div
                    key={n}
                    className={"paper-side " + (n ? "reverse" : "")}
                    aria-hidden="true"
                    style={
                      reduce
                        ? { transform: "none", opacity: n === side ? 1 : 0 }
                        : undefined
                    }
                  >
                    <div className="flag-line">
                      <span className={n ? "flag us" : "flag"} />
                      {t.langs[n]}
                    </div>
                    {!n ? (
                      <>
                        <Pic i={i} />
                        <strong lang="de">{c[0]}</strong>
                      </>
                    ) : (
                      <div className="example">
                        <strong lang="en">{c[1]}</strong>
                        <p lang="de">{c[2]}</p>
                        <p lang="en">{c[3]}</p>
                      </div>
                    )}
                    <div className="turn-line">
                      <RefreshCw size={17} />
                      {n ? t.flipped : t.flip}
                    </div>
                  </div>
                ))}
              </motion.div>
              <button
                className="flip-hit"
                aria-label={c[side] + ", " + (back ? t.flipped : t.flip)}
                onClick={turn}
              />
              <button
                className={"audio " + (reading ? "reading" : "")}
                aria-label={t.say + " · " + c[side]}
                onClick={listen}
              >
                <Volume2 size={23} />
              </button>
            </motion.div>
          </AnimatePresence>
        </div>
        <span className="sr-only" aria-live="polite">
          {t.card} {i + 1}, {c[side]}
        </span>
        {error && (
          <div role="alert" className="speech-error">
            {t.speech}
          </div>
        )}
      </div>
      <div className="carousel">
        <button
          className="round"
          aria-label={t.prev}
          onClick={() => move(i - 1, -1)}
        >
          <ChevronLeft />
        </button>
        <div className="flex items-center">
          {cards.map((a, j) => (
            <button
              key={a[0]}
              aria-label={t.card + " " + (j + 1)}
              className="dot"
              aria-current={i === j}
              onClick={() => move(j, j > i ? 1 : -1)}
            >
              <span />
            </button>
          ))}
        </div>
        <button
          className="round"
          aria-label={t.next}
          onClick={() => move(i + 1, 1)}
        >
          <ChevronRight />
        </button>
      </div>
    </div>
  );
}
function shuffle(values) {
  const a = [...values];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}
function questions() {
  const ids = cards.map((_, i) => i);
  return shuffle(ids).map((id) => ({
    id,
    choices: shuffle([id, ...shuffle(ids.filter((v) => v !== id)).slice(0, 2)]),
  }));
}
function Quiz({ t, close }) {
  const [items, set] = useState(questions),
    [answers, save] = useState([]),
    [index, go] = useState(0);
  const wrong = answers.filter((v, i) => items[i].id !== v);
  const head = useRef(null);
  useEffect(() => {
    head.current?.focus({ preventScroll: true });
  }, [index]);
  if (index === items.length)
    return (
      <div className="quiz finished">
        <CircleCheck size={52} className="mx-auto text-teal-600" />
        <h2 tabIndex="-1" ref={head} id="dialog-title">
          {t.done}
        </h2>
        <b className="score">
          {items.length - wrong.length} / {items.length}
        </b>
        <p>{t.score}</p>
        <h3 className="mt-4 font-bold">
          {wrong.length ? t.review : t.perfect}
        </h3>
        {items.map(({ id }, j) =>
          answers[j] !== id ? (
            <p key={id}>
              {cards[id][0]} · {cards[id][1]}
            </p>
          ) : null,
        )}
        <button
          className="primary mt-6 w-full"
          onClick={() => {
            set(questions());
            save([]);
            go(0);
          }}
        >
          <RotateCcw size={19} />
          {t.restart}
        </button>
        <button className="textbtn mt-3" onClick={close}>
          {t.finish}
        </button>
      </div>
    );
  const { id, choices } = items[index],
    picked = answers[index],
    locked = picked != null;
  return (
    <div className="quiz">
      <div className="text-left font-bold text-teal-700">
        {t.quiz} · {index + 1} / {items.length}
      </div>
      <div className="flex gap-1 my-4">
        {items.map((_, j) => (
          <i
            key={j}
            className={
              "grow h-1.5 rounded-full " +
              (j <= index ? "bg-teal-500" : "bg-slate-100")
            }
          />
        ))}
      </div>
      <h2 id="dialog-title" tabIndex="-1" ref={head}>
        {t.question}
      </h2>
      <motion.div key={index} initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
        <Pic i={id} />
      </motion.div>
      {choices.map((v) => (
        <button
          lang="de"
          className={
            "choice " +
            (locked ? (v === id ? "yes" : picked === v ? "no" : "") : "")
          }
          key={v}
          aria-disabled={locked}
          onClick={() => !locked && save([...answers, v])}
        >
          {cards[v][0]}
          {locked && (v === id ? <Check /> : picked === v ? <X /> : null)}
        </button>
      ))}
      <p role="status" className="my-3 min-h-6 font-bold">
        {locked ? (picked === id ? t.good : t.oops + " " + cards[id][0]) : ""}
      </p>
      <button
        className="primary w-full"
        disabled={!locked}
        onClick={() => go(index + 1)}
      >
        {index === items.length - 1 ? t.result : t.continue}
      </button>
    </div>
  );
}
export function Dialog({ t, mode, show }) {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current,
      previous = document.activeElement;
    window.speechSynthesis?.cancel();
    el.showModal();
    document.body.style.overflow = "hidden";
    return () => {
      el.close();
      document.body.style.overflow = "";
      previous?.focus({ preventScroll: true });
    };
  }, []);
  const close = () => show("");
  return (
    <dialog
      ref={ref}
      aria-labelledby="dialog-title"
      onCancel={close}
      onClick={(e) => {
        if (e.target === ref.current) close();
      }}
    >
      <motion.div
        className="inner"
        initial={{ opacity: 0, scale: 0.98 }}
        animate={{ opacity: 1, scale: 1 }}
      >
        <button aria-label={t.close} className="exit round" onClick={close}>
          <X size={20} />
        </button>
        {mode === "quiz" ? (
          <Quiz t={t} close={close} />
        ) : (
          <div className="release">
            <img alt="" width="90" src="/recallody-mark.png" />
            <h2 id="dialog-title">{t.android}</h2>
            <p>{t.notice}</p>
            <button className="primary" onClick={() => show("quiz")}>
              <Play fill="currentColor" size={18} />
              {t.start}
            </button>
          </div>
        )}
      </motion.div>
    </dialog>
  );
}
