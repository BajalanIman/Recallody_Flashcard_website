// A file:// preview for viewing the entire site without a server.
import React from "react";
import { createRoot } from "react-dom/client";
import { App, route } from "../src/App";
import { flushSync } from "react-dom";
const root = createRoot(document.getElementById("root"));
function render() {
  const [path, id] = (location.hash.slice(1) || "/").split("#");
  const ctx = route(path);
  document.documentElement.lang = ctx.german ? "de" : "en";
  document.title = ctx.title;
  flushSync(() => root.render(<App path={path} key={path} />));
  if (id) document.getElementById(id)?.scrollIntoView();
  else window.scrollTo(0, 0);
}
document.addEventListener(
  "click",
  (e) => {
    const href = e.target.closest("a")?.getAttribute("href");
    if (!href?.startsWith("/")) return;
    e.preventDefault();
    if (location.hash === "#" + href) render();
    else location.hash = href;
  },
  true,
);
window.addEventListener("hashchange", render);
render();
