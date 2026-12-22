import React from "react";
import { motion } from "motion/react";
import {
  Volume2,
  GraduationCap,
  Eye,
  Shuffle,
  ListMusic,
  Pencil,
  Trash2,
  ChevronLeft,
  ChevronRight,
  Menu,
  X,
  Check,
  ChevronDown,
  Camera,
  Images,
} from "lucide-react";

// The active tour plays each example once. SSR, reduced motion and zoom use the end state.
export function reveal(run, delay = 0.65) {
  return run
    ? {
        initial: { opacity: 0, y: 8 },
        animate: { opacity: 1, y: 0 },
        transition: { delay, duration: 0.4, ease: "easeOut" },
      }
    : {};
}
export function Typed({ run, word = "der Fuchs", delay = 0.68 }) {
  return (
    <span className="rn-typed">
      {Array.from(word, (letter, i) => (
        <motion.span
          key={i}
          initial={run ? { opacity: 0 } : false}
          animate={{ opacity: 1 }}
          transition={{ delay: run ? delay + 0.112 * i : 0, duration: 0.04 }}
        >
          {letter}
        </motion.span>
      ))}
    </span>
  );
}
export function Wave({ run }) {
  return (
    <span className="rn-wave">
      {[0.48, 0.72, 1, 0.62, 0.9, 0.45, 0.75, 0.51, 0.28].map((h, i) => (
        <motion.i
          key={i}
          style={{ height: h * 7 + "cqw" }}
          initial={false}
          animate={{ scaleY: run ? [1, 0.27, 1, 0.56, 1] : 1 }}
          transition={{
            duration: 0.72,
            delay: 0.33 + i * 0.04,
            repeat: run ? 2 : 0,
          }}
        />
      ))}
    </span>
  );
}
function Bar({ split }) {
  return (
    <>
      <div className="rn-bar">{split ? <ChevronLeft /> : <X />} Nature</div>
      <div className="rn-meter">
        Card 02 / 10 <b>8 left</b>
      </div>
      <div className="rn-tools">
        {[Shuffle, Eye, ListMusic, GraduationCap, Volume2].map((Icon, i) => (
          <div key={i}>
            <Icon />
            {["Shuffle", "Translation", "Autoplay", "Leitner", "Sound"][i]}
          </div>
        ))}
      </div>
    </>
  );
}
function TopBottom({ run }) {
  return (
    <div className="rn-answer">
      <Bar split />
      {[
        ["der Wald", "Wir gehen durch den Wald.", "Im Wald ist es still."],
        ["forest", "We walk through the forest.", "It’s quiet in the forest."],
      ].map(([word, a, b], i) => (
        <motion.div
          key={word}
          className="rn-split"
          {...reveal(run, i ? 1.18 : 0.25)}
        >
          <b>
            {word}
            <Volume2 />
          </b>
          <small>Examples</small>
          <span>
            {a}
            <Volume2 />
          </span>
          <span>
            {b}
            <Volume2 />
          </span>
        </motion.div>
      ))}
      <div className="rn-row">
        <span>‹ Previous</span>
        <span className="rn-btn">
          Next <ChevronRight />
        </span>
      </div>
    </div>
  );
}
function StudyCard({ id, run }) {
  const imageMode = id === "images";
  return (
    <div className="rn-answer">
      <Bar />
      <div className="rn-study">
        <div className="rn-word">
          <b>der Fuchs</b>
          <i>[fʊks]</i>
        </div>
        <div className="rn-editors">
          <Trash2 />
          <Pencil />
        </div>
        <motion.div className="rn-back" {...reveal(run, 0.75)}>
          <strong>fox</strong>
          {imageMode ? (
            <motion.div
              className="rn-fox"
              initial={run ? { scale: 0.72, opacity: 0 } : false}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: run ? 1.12 : 0, duration: 0.44 }}
            />
          ) : (
            [
              ["Der Fuchs hat rotes Fell.", "The fox has red fur."],
              ["Der Fuchs lebt im Wald.", "The fox lives in the forest."],
              ["Der Fuchs schläft.", "The fox is sleeping."],
            ].map(([a, b], i) => (
              <motion.div key={a} {...reveal(run, 1.04 + 0.28 * i)}>
                <Volume2 /> {a}
                <small>{b}</small>
              </motion.div>
            ))
          )}
        </motion.div>
      </div>
    </div>
  );
}
function Photos({ run }) {
  return (
    <div className="rn-stack rn-photos">
      <strong>Add images to words</strong>
      <small>
        Select up to 100 images. Review the suggested assignments before saving.
      </small>
      <div className="rn-btn">Select multiple images</div>
      <small>Quick assignment</small>
      <div className="rn-input">
        der Fuchs <ChevronDown />
      </div>
      <div className="rn-row">
        <span>
          <Camera /> Camera
        </span>
        <span>
          <Images /> Gallery
        </span>
      </div>
      <motion.div className="rn-fox" {...reveal(run, 0.45)} />
      <motion.div className="rn-input" {...reveal(run, 1)}>
        der Fuchs.jpg <Check color="#087e6b" />
      </motion.div>
      <div className="rn-btn mt-auto">Save assignments</div>
    </div>
  );
}
function Leitner({ run }) {
  return (
    <div className="rn-answer rn-leitner">
      <div className="rn-bar">
        <Menu /> Leitner
      </div>
      <div className="rn-review">
        <div className="rn-row">
          <b>Review boxes</b>
          <small>5 cards</small>
        </div>
        <div className="rn-days">
          {[1, 2, 4, 8, 16].map((day, i) => (
            <motion.div key={day} {...reveal(run, 0.23 + i * 0.18)}>
              Box {i + 1}
              <b>{[2, 3, 0, 0, 0][i]}</b>
              {day} {i ? "days" : "day"}
            </motion.div>
          ))}
        </div>
      </div>
      <div className="rn-switch">
        {["Text", "Word + image", "Image on answer", "Image only"].map((x) => (
          <span key={x}>{x}</span>
        ))}
      </div>
      <div className="rn-box">
        <div>Box 1</div>
        <motion.div className="rn-fox" {...reveal(run, 1.15)} />
        <b>der Fuchs</b>
        <i>[fʊks]</i>
        <Trash2 />
      </div>
    </div>
  );
}
export const scenes = {
  top: TopBottom,
  practice: StudyCard,
  images: StudyCard,
  photos: Photos,
  leitner: Leitner,
};
