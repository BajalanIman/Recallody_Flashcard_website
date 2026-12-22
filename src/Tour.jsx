import React, { useEffect, useRef, useState } from "react";
import {
  motion,
  AnimatePresence,
  useInView,
  useReducedMotion,
} from "motion/react";
import {
  Play,
  Pause,
  RotateCcw,
  ArrowRight,
  PlusCircle,
  GraduationCap,
  Layers,
  Lightbulb,
  ArrowLeft,
  ZoomIn,
  X,
} from "lucide-react";
import { Screen } from "./Screen";
import { chapters, tourText } from "./tour";
import { Spark } from "./Landscape";

function Enlargement({ entry, ui, label, close }) {
  const ref = useRef(null);
  useEffect(() => {
    const dialog = ref.current,
      previous = document.activeElement;
    dialog.showModal();
    document.body.style.overflow = "hidden";
    return () => {
      dialog.close();
      document.body.style.overflow = "";
      previous?.focus({ preventScroll: true });
    };
  }, []);
  return (
    <dialog
      ref={ref}
      aria-label={label}
      className="tour-modal"
      onCancel={close}
      onClick={(e) => {
        if (e.target === ref.current) close();
      }}
    >
      <div className="flex items-center justify-between gap-2">
        <b>{label}</b>
        <button className="round" onClick={close} aria-label={ui.close}>
          <X size={20} />
        </button>
      </div>
      <Screen entry={entry} />
      <p>{entry.src ? ui.screen : ui.example}</p>
    </dialog>
  );
}

const SECONDS = 6;
const slide = {
  enter: (direction) => ({ opacity: 0, x: direction * 38, scale: 0.975 }),
  show: { opacity: 1, x: 0, scale: 1 },
  exit: (direction) => ({ opacity: 0, x: direction * -32, scale: 0.98 }),
};
export function Tour({ t, lang }) {
  const ui = tourText[lang];
  const [[group, index], setPage] = useState([1, 0]);
  const [playing, setPlaying] = useState(false);
  const [expanded, expand] = useState(false);
  const [revision, restart] = useState(0);
  const [direction, turn] = useState(1);
  const reduce = useReducedMotion();
  const stage = useRef(null),
    section = useRef(null);
  const visible = useInView(section, { amount: 0.1 });
  const seen = useInView(stage, { amount: 0.18, once: true });
  const running = seen && !reduce;
  function choose([g, i], dir) {
    setPlaying(false);
    turn(dir || Math.sign(g - group) || Math.sign(i - index) || 1);
    setPage([g, i]);
    if (g === group && i === index) restart((v) => v + 1);
  }
  function play() {
    if (!playing) {
      if (
        stage.current.getBoundingClientRect().top >
        window.innerHeight * 0.55
      ) {
        stage.current.scrollIntoView({ block: "center", behavior: "smooth" });
      }
      if (index === chapters[1].length - 1) setPage([1, 0]);
      restart((v) => v + 1);
      turn(1);
    }
    setPlaying(!playing);
  }
  useEffect(() => {
    if (!playing) return;
    if (!visible || expanded || reduce || group !== 1) {
      setPlaying(false);
      return;
    }
    const stop = () => {
      if (document.hidden) setPlaying(false);
    };
    document.addEventListener("visibilitychange", stop);
    const timer = setTimeout(() => {
      if (index === chapters[1].length - 1) setPlaying(false);
      else setPage([1, index + 1]);
    }, SECONDS * 1000);
    return () => {
      clearTimeout(timer);
      document.removeEventListener("visibilitychange", stop);
    };
  }, [playing, visible, expanded, reduce, group, index]);
  const start = useRef(null);
  const list = chapters[group],
    entry = list[index];
  const [label, title, body, tip] = entry[lang];
  const caption = entry.src ? ui.screen : ui.example;
  const change = (by) =>
    choose([group, (index + by + list.length) % list.length], by);
  const open = (i) => {
    choose([i, 0]);
    section.current.focus({ preventScroll: true });
    section.current.scrollIntoView({ block: "start" });
  };
  return (
    <>
      <section id="features" className="wrap section text-center">
        <h2>
          {t.ftitle}
          <Spark className="title-star" />
        </h2>
        <div className="features grid md:grid-cols-3 gap-5">
          {t.features.map(([name, detail], i) => (
            <motion.article
              key={name}
              className="flex flex-col items-center"
              whileHover={{ y: -4 }}
              transition={{ type: "spring", stiffness: 260, damping: 20 }}
            >
              <div
                className="tile-art"
                style={{ backgroundPosition: 50 * i + "% center" }}
              />
              <h3>{name}</h3>
              <p>{detail}</p>
              <button className="tour-link" onClick={() => open(i)}>
                {ui.links[i]}
                <ArrowRight size={17} />
              </button>
            </motion.article>
          ))}
        </div>
      </section>
      <section
        className="tour section"
        id="how-it-works"
        ref={section}
        tabIndex={-1}
        aria-labelledby="tour-title"
      >
        <div className="wrap">
          <h2 id="tour-title">{ui.title}</h2>
          <div className="tour-nav" role="group" aria-labelledby="tour-title">
            {ui.groups.map((name, i) => {
              const Icon = [PlusCircle, Layers, GraduationCap][i];
              return (
                <button
                  key={i}
                  aria-pressed={i === group}
                  onClick={() => choose([i, 0])}
                >
                  {i === group && !reduce && (
                    <motion.span
                      aria-hidden="true"
                      layoutId="chapter-highlight"
                      className="tour-marker"
                      transition={{
                        type: "spring",
                        stiffness: 340,
                        damping: 32,
                      }}
                    />
                  )}
                  <Icon size={20} />
                  {name}
                </button>
              );
            })}
          </div>
          <div className={"tour-grid tone-" + group}>
            <div className="tour-controls">
              {list.length > 1 && (
                <>
                  <div
                    className="tour-picker"
                    role="group"
                    aria-label={ui.groups[group]}
                  >
                    {list.map((item, i) => (
                      <motion.button
                        key={item.id}
                        whileTap={reduce ? undefined : { scale: 0.96 }}
                        initial={false}
                        aria-pressed={i === index}
                        onClick={() => choose([group, i])}
                      >
                        {i === index && !reduce && (
                          <motion.span
                            aria-hidden="true"
                            layoutId="mode-highlight"
                            className="tour-marker"
                            transition={{
                              type: "spring",
                              stiffness: 360,
                              damping: 32,
                            }}
                          />
                        )}
                        {item[lang][0]}
                      </motion.button>
                    ))}
                  </div>
                  <div className="tour-pager">
                    <button
                      className="round"
                      onClick={() => change(-1)}
                      aria-label={ui.prev}
                    >
                      <ArrowLeft size={18} />
                    </button>
                    <select
                      aria-label={ui.groups[group]}
                      value={index}
                      onChange={(e) => choose([group, Number(e.target.value)])}
                    >
                      {list.map((item, i) => (
                        <option value={i} key={item.id}>
                          {i + 1}. {item[lang][0]}
                        </option>
                      ))}
                    </select>
                    <span>
                      {String(index + 1).padStart(2, "0")} /{" "}
                      {String(list.length).padStart(2, "0")}
                    </span>
                    <button
                      className="round"
                      onClick={() => change(1)}
                      aria-label={ui.next}
                    >
                      <ArrowRight size={18} />
                    </button>
                    {group === 1 && !reduce && (
                      <div className="play-controls">
                        <button
                          className="play-modes"
                          aria-pressed={playing}
                          onClick={play}
                        >
                          {playing ? (
                            <Pause size={15} fill="currentColor" />
                          ) : (
                            <Play size={15} fill="currentColor" />
                          )}
                          {playing ? ui.pause : ui.play}
                          {playing && (
                            <motion.i
                              aria-hidden="true"
                              key={entry.id}
                              initial={{ scaleX: 0 }}
                              animate={{ scaleX: 1 }}
                              transition={{ duration: SECONDS, ease: "linear" }}
                            />
                          )}
                        </button>
                        <button
                          className="replay-mode"
                          aria-label={ui.replay}
                          title={ui.replay}
                          onClick={() => choose([group, index])}
                        >
                          <RotateCcw size={17} />
                        </button>
                      </div>
                    )}
                  </div>
                </>
              )}
            </div>
            <div
              className="tour-description"
              aria-live={playing ? "off" : "polite"}
              aria-atomic="true"
            >
              <AnimatePresence initial={false}>
                <motion.div
                  key={entry.id}
                  initial={reduce ? false : { opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.26 }}
                >
                  <h3>{title}</h3>
                  <p>{body}</p>
                </motion.div>
              </AnimatePresence>
              {group === 2 && (
                <ol className="tour-boxes" aria-label={ui.intervals}>
                  {[1, 2, 4, 8, 16].map((n, i) => (
                    <motion.li
                      key={n}
                      initial={reduce ? false : { opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.09 * i, duration: 0.32 }}
                    >
                      <small>
                        {ui.box} {i + 1}
                      </small>
                      <b>{n}</b>
                      {i === 0 ? ui.day : ui.days}
                    </motion.li>
                  ))}
                </ol>
              )}
            </div>
            <div
              ref={stage}
              className="tour-stage"
              onTouchStart={(e) => {
                const t = e.touches[0];
                start.current = [t.clientX, t.clientY];
              }}
              onTouchEnd={(e) => {
                if (!start.current) return;
                const [x, y] = start.current,
                  t = e.changedTouches[0];
                start.current = null;
                const dx = t.clientX - x;
                if (
                  Math.abs(dx) > 50 &&
                  Math.abs(dx) > Math.abs(t.clientY - y) * 1.5
                )
                  change(dx < 0 ? 1 : -1);
              }}
            >
              <Spark className="stage-star" />
              <button
                className="tour-zoom"
                aria-label={ui.zoom + " · " + label + " · " + caption}
                aria-haspopup="dialog"
                onClick={() => {
                  setPlaying(false);
                  expand(true);
                }}
              >
                <div className="tour-slides">
                  <AnimatePresence custom={direction}>
                    <motion.div
                      key={entry.id + String(running) + revision}
                      custom={direction}
                      variants={reduce ? {} : slide}
                      initial={running ? "enter" : false}
                      animate="show"
                      exit="exit"
                      transition={{
                        duration: 0.32,
                        ease: [0.22, 0.72, 0.24, 1],
                      }}
                    >
                      <Screen entry={entry} run={running} />
                    </motion.div>
                  </AnimatePresence>
                </div>
                <span>
                  <ZoomIn size={17} />
                  {caption}
                </span>
              </button>
            </div>
            <div className="tour-tip">
              <Lightbulb size={22} aria-label={ui.tip} />
              <p>{tip}</p>
            </div>
          </div>
        </div>
        {expanded && (
          <Enlargement
            entry={entry}
            label={label}
            ui={ui}
            close={() => expand(false)}
          />
        )}
      </section>
    </>
  );
}
