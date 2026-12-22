import { readFile, access } from "node:fs/promises";
import { strict as assert } from "node:assert";
import { draft } from "../src/config.js";
import { cards, en, de } from "../src/content.js";
for (const lang of ["", "de/"])
  for (const page of ["", "support/", "privacy/", "terms/", "impressum/"]) {
    const filename = "dist/" + lang + page + "index.html";
    const html = await readFile(filename, "utf8");
    assert(html.includes('lang="' + (lang ? "de" : "en") + '"'), filename);
    assert(html.includes('data-route="/' + lang + page + '"'), filename);
    assert(
      html.includes("/recallody-favicon.png") &&
        html.includes("/recallody-mark.png"),
    );
    assert.equal(html.includes("noindex,nofollow"), draft);
    if (["terms/", "privacy/", "impressum/"].includes(page))
      assert.equal(html.includes((lang ? de : en).draft), draft);
    if (!page)
      assert(html.includes("der Berg") && html.includes("alpine.webp"));
    for (const [, url] of html.matchAll(/(?:href|src)="(\/[^"]*)"/g)) {
      const [route, anchor] = url.split("#");
      const target = "dist" + route + (route.endsWith("/") ? "index.html" : "");
      await access(target);
      if (anchor)
        assert(
          (await readFile(target, "utf8")).includes('id="' + anchor + '"'),
        );
    }
    console.log("PASS", filename);
  }
assert.equal(cards.length, 5);
assert.equal(new Set(cards.map((row) => row[0])).size, 5);
for (const asset of [
  "cards.webp",
  "features.webp",
  "icon.png",
  "_headers",
  "404.html",
])
  await access("dist/" + asset);
console.log("All static route, asset and draft checks passed.");

import { chapters, tourText } from "../src/tour.js";
const tour = chapters.flat();
assert.deepEqual(
  chapters.map((c) => c.length),
  [5, 9, 1],
);
assert.equal(new Set(tour.map((i) => i.id)).size, tour.length);
for (const item of tour) {
  for (const lang of Object.keys(tourText)) {
    assert.equal(item[lang].length, 4);
    assert(item[lang].every((s) => s.trim().length));
  }
  if (item.src) {
    const img = await readFile("dist" + item.src);
    assert.equal(img.toString("ascii", 8, 12), "WEBP");
  }
}
for (const lang of ["en", "de"]) {
  const html = await readFile(
    "dist/" + (lang === "en" ? "" : "de/") + "index.html",
    "utf8",
  );
  assert(html.includes(tourText[lang].title));
  for (const item of chapters[1])
    assert(html.includes(item[lang][0].replaceAll("&", "&amp;")));
}
console.log("PASS bilingual tour, all 15 entries and screenshot files.");
import { readdir } from "node:fs/promises";
assert.deepEqual(
  (await readdir("dist/tour")).sort(),
  tour
    .filter((e) => e.src)
    .map((e) => e.src.split("/").pop())
    .sort(),
);
for (const [folder, ext] of [
  ["src", /\.(js|jsx|css)$/],
  ["dist", /\.(js|html|css)$/],
]) {
  for (const path of await readdir(folder, { recursive: true })) {
    if (!ext.test(path)) continue;
    const text = await readFile(folder + "/" + path, "utf8");
    assert(!/\p{Script=Arabic}/u.test(text), "Unexpected text in " + path);
  }
}
console.log("PASS EN/DE tour asset inventory and text checks.");
