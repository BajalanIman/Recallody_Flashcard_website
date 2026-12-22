import { readFile, writeFile, mkdir, copyFile } from "node:fs/promises";
import { createServer } from "vite";
import { createElement } from "react";
import { renderToString } from "react-dom/server";
import { draft } from "../src/config.js";
const shell = await readFile("dist/index.html", "utf8");
const server = await createServer({
  server: { middlewareMode: true, hmr: false },
  appType: "custom",
  optimizeDeps: { noDiscovery: true, include: [] },
});
try {
  const { App, route } = await server.ssrLoadModule("/src/App.jsx");
  for (const home of ["/", "/de/"])
    for (const name of [
      "",
      "support",
      "privacy",
      "terms",
      "impressum",
      "404",
    ]) {
      if (name === "404" && home === "/de/") continue;
      const path = home + (name ? name + "/" : "");
      const { t, german, title } = route(path);
      const markup = renderToString(createElement(App, { path }));
      const folder = "dist" + (name === "404" ? "/" : path);
      await mkdir(folder, { recursive: true });
      const lang = german ? "de" : "en";
      const description = name
        ? name === "support"
          ? t.helpIntro
          : title
        : t.intro;
      const head =
        (draft || name === "404"
          ? '<meta name="robots" content="noindex,nofollow">'
          : "") +
        '<meta property="og:title" content="' +
        title +
        '"><meta property="og:description" content="' +
        description +
        '">';
      const html = shell
        .replace('lang="en"', 'lang="' + lang + '"')
        .replace(/<title>.*?<\/title>/, "<title>" + title + "</title>")
        .replace(
          /<meta\s+name="description"[^>]*>/,
          '<meta name="description" content="' + description + '">' + head,
        )
        .replace(
          '<div id="root"></div>',
          () => '<div id="root" data-route="' + path + '">' + markup + "</div>",
        );
      await writeFile(
        folder + (name === "404" ? "404" : "index") + ".html",
        html,
      );
    }
} finally {
  await server.close();
}
await copyFile(
  "node_modules/@fontsource-variable/dm-sans/LICENSE",
  "dist/font-license.txt",
);
console.log("Rendered all pages. Legal draft mode:", draft);
