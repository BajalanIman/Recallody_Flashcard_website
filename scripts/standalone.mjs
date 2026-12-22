import { readdir, readFile, writeFile } from "node:fs/promises";
import { build } from "vite";
const result = await build({
  configFile: false,
  plugins: [(await import("@vitejs/plugin-react")).default()],
  build: {
    write: false,
    lib: {
      entry: "scripts/standalone.jsx",
      name: "RecallodyPreview",
      formats: ["iife"],
    },
    minify: "esbuild",
  },
  define: { "process.env.NODE_ENV": '"production"' },
});
const code = result[0].output.find((x) => x.type === "chunk").code;
const inline = async (url, mime) =>
  "data:" +
  mime +
  ";base64," +
  (await readFile("dist" + url)).toString("base64");
const source = await readFile("dist/index.html", "utf8");
let css = await readFile(
  "dist" + source.match(/href="(\/assets\/[^"]+\.css)"/)[1],
  "utf8",
);
for (const [, url] of css.matchAll(/url\((\/[^)]+)\)/g)) {
  css = css.replaceAll(
    url,
    await inline(url, url.endsWith(".woff2") ? "font/woff2" : "image/webp"),
  );
}
let js = code;
for (const [url, type] of [
  ["/recallody-mark.png", "image/png"],
  ["/alpine.webp", "image/webp"],
  ...(await readdir("dist/tour")).map((name) => [
    "/tour/" + name,
    "image/webp",
  ]),
]) {
  js = js.replaceAll(url, await inline(url, type));
}
if (js.includes("/tour/")) throw Error("Missing offline app screenshot");
const icon = await inline("/recallody-favicon.png", "image/png");
const preview =
  '<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Recallody</title><link rel="icon" href="' +
  icon +
  '"><style>' +
  css +
  '</style></head><body><div id="root"></div><script>' +
  js.replaceAll("</script", "<\\/script") +
  "</script></body></html>";
await writeFile("Recallody-Preview.html", preview);
