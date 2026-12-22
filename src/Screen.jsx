import React from "react";
import { motion } from "motion/react";
import { scenes, Typed, Wave, reveal } from "./Scenes";
import {
  Volume2,
  ChevronLeft,
  ChevronRight,
  Eye,
  CircleHelp,
  X,
  ChevronDown,
  SquareCheck,
  Camera,
  Images,
} from "lucide-react";

// Read-only examples follow the corresponding Android views. No mobile data is needed.
function EditWord() {
  return (
    <div className="rn-stack rn-edit">
      <strong>Add New Word</strong>
      {[
        "der Fuchs",
        "[fʊks]",
        "Der Fuchs hat rotes Fell.",
        "Example 2",
        "Example 3",
        "fox",
        "The fox has red fur.",
        "Translated Example 2",
        "Translated Example 3",
      ].map((x, i) => (
        <div
          key={x}
          className={"rn-input " + ([3, 4, 7, 8].includes(i) ? "rn-muted" : "")}
        >
          {x}
        </div>
      ))}
      <div className="rn-row">
        <span>
          <Camera /> Camera
        </span>
        <span>
          <Images /> Gallery
        </span>
      </div>
      <div className="rn-row">
        <span className="rn-btn rn-red">Cancel</span>
        <span className="rn-btn">Save Word</span>
      </div>
    </div>
  );
}
function Translate() {
  return (
    <div className="rn-stack">
      <strong>Automatic translation</strong>
      <b>From</b>
      <div className="rn-input">
        German <ChevronDown />
      </div>
      <b>To</b>
      <div className="rn-input">
        English <ChevronDown />
      </div>
      <b>Word or phrase</b>
      <div className="rn-input tall">der Fuchs</div>
      <div className="rn-btn">Translate</div>
      <div className="rn-input tall">fox</div>
      <small>Translation to save</small>
      <b>fox</b>
      <div className="rn-row mt-auto">
        <span>Cancel</span>
        <span className="rn-btn">Save Word</span>
      </div>
    </div>
  );
}
function Excel() {
  return (
    <div className="rn-stack">
      <strong>Import from Excel</strong>
      <small>Step 2 of 4 · Select worksheets</small>
      <b>Vocabulary.xlsx</b>
      <small>
        3 worksheets found. Empty sheets cannot be selected. Sheets with
        recognized Word and Translation headers are preselected. Check your
        selection.
      </small>
      <div className="rn-row">
        <b>Select all non-empty</b>
        <b>Clear</b>
      </div>
      {["Nature", "Food", "Travel"].map((name, i) => (
        <div className="rn-sheet" key={name}>
          <b>
            <SquareCheck /> {name}
          </b>
          <small>
            {[24, 16, 32][i]} non-empty rows, including any header · 2 used
            columns
          </small>
        </div>
      ))}
      <b>
        <SquareCheck /> Create a new folder for each worksheet
      </b>
      <div className="rn-row mt-auto">
        <span>Cancel</span>
        <span className="rn-btn">Next</span>
      </div>
    </div>
  );
}
function SimpleGame({ id, run }) {
  const pair = id === "pairs";
  return (
    <div className="rn-stack rn-game">
      {pair ? (
        <>
          <strong>Pair Words</strong>
          <small>Set 1 of 3</small>
          <div className="rn-pairs">
            {[
              "der Fuchs",
              "forest",
              "der Berg",
              "lake",
              "der Wald",
              "flower",
              "der See",
              "fox",
              "die Blume",
              "mountain",
            ].map((x, i) => (
              <motion.span
                key={x}
                className={i === 0 || i === 7 ? "paired" : ""}
                initial={
                  run ? { opacity: 0, y: 5, backgroundColor: "#ffffff" } : false
                }
                animate={
                  run
                    ? {
                        opacity: 1,
                        y: 0,
                        ...(i === 0 || i === 7
                          ? {
                              backgroundColor: [
                                "#ffffff",
                                "#bbdefb",
                                "#b5f2d8",
                              ],
                              scale: [1, 0.94, 1],
                            }
                          : {}),
                      }
                    : {}
                }
                transition={{
                  delay: i * 0.04,
                  duration: 0.25,
                  backgroundColor: {
                    delay: i === 0 ? 0.73 : 1.28,
                    duration: i === 0 ? 1.12 : 0.57,
                  },
                  scale: { delay: i === 0 ? 0.73 : 1.28, duration: 0.28 },
                }}
              >
                {x}
              </motion.span>
            ))}
          </div>
        </>
      ) : (
        <>
          <b>2 / 10</b>
          <strong>der Fuchs</strong>
          {["forest", "fox", "mountain", "flower"].map((x, i) => (
            <motion.div
              key={x}
              className={"rn-option " + (i === 1 ? "rn-green" : "")}
              initial={
                run
                  ? {
                      opacity: 0,
                      x: 12,
                      backgroundColor: "#f0f0f0",
                      color: "#242325",
                    }
                  : false
              }
              animate={
                run
                  ? {
                      opacity: 1,
                      x: 0,
                      ...(i === 1
                        ? {
                            backgroundColor: "#27885e",
                            color: "#fff",
                            scale: [1, 0.95, 1],
                          }
                        : {}),
                    }
                  : {}
              }
              transition={{
                delay: 0.1 + i * 0.11,
                duration: 0.27,
                backgroundColor: { delay: 1.3 },
                color: { delay: 1.3 },
                scale: { delay: 1.25, duration: 0.4 },
              }}
            >
              {x}
            </motion.div>
          ))}
        </>
      )}
      <div className="rn-btn mt-auto">Close</div>
    </div>
  );
}
function Recall({ run }) {
  return (
    <div className="rn-stack rn-game rn-recall">
      <div className="rn-row">
        <X color="#e84343" />
        <b>3 / 10</b>
        <b>✓ 2 &nbsp; × 0</b>
      </div>
      <strong>der Fuchs</strong>
      <div className="rn-btn rn-green">Replay Word</div>
      <small>Language of the word and your answer</small>
      <div className="rn-input">
        German <ChevronDown />
      </div>
      <small>
        Recognition depends on the device and installed language models.
      </small>
      <div className="rn-btn rn-blue">
        <Wave run={run} /> Start Speaking
      </div>
      <div className="rn-input">
        <Typed run={run} delay={1.3} />
      </div>
      <div className="rn-btn rn-green">Check answer</div>
      <div className="rn-row mt-auto">
        <b>← Previous</b>
        <b>Next →</b>
      </div>
    </div>
  );
}
function Answer({ id, run }) {
  const listen = id === "listen",
    visual = id === "visual";
  return (
    <div className="rn-answer">
      <div className="rn-bar">
        <ChevronLeft /> Nature
      </div>
      <div className="rn-meter">
        Card 02 / 10 <b>8 left</b>
      </div>
      <div className="rn-stack rn-quiz">
        {listen
          ? "Listen, then type what you hear."
          : visual
            ? "Look at the image, then type the word."
            : "Read the translation, then type the word."}
        {visual ? (
          <motion.div className="rn-fox" {...reveal(run, 0.28)} />
        ) : listen ? (
          <div className="rn-action">
            <Wave run={run} /> Replay word
          </div>
        ) : (
          <strong>fox</strong>
        )}
        <div className="rn-input">
          <Typed run={run} delay={listen ? 1.35 : visual ? 0.92 : 0.6} />
        </div>
        {id === "type" && (
          <div className="rn-action">
            <Volume2 /> Hear word
          </div>
        )}
        <div className="rn-btn">Check answer</div>
        {visual && (
          <div className="rn-action">
            <Eye /> Reveal answer
          </div>
        )}
        {listen && (
          <div className="rn-action">
            <CircleHelp /> Help
          </div>
        )}
      </div>
      <div className="rn-row">
        <span>‹ Previous</span>
        <span className="rn-btn">
          Next <ChevronRight />
        </span>
      </div>
    </div>
  );
}
export function Screen({ entry, run = false }) {
  const { id, src } = entry;
  const View =
    {
      ...scenes,
      add: EditWord,
      translate: Translate,
      excel: Excel,
      pairs: SimpleGame,
      choice: SimpleGame,
      recall: Recall,
    }[id] || Answer;
  return (
    <div className="handset" aria-hidden="true" lang="en">
      <div className={"rn-display rn-screen-" + id}>
        {src ? (
          <img src={src} alt="" width="709" height="1536" loading="lazy" />
        ) : (
          <View id={id} run={run} />
        )}
      </div>
    </div>
  );
}
