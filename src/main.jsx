import { createRoot, hydrateRoot } from "react-dom/client";
import { App, route } from "./App";
import "@fontsource-variable/dm-sans/index.css";
import "./style.css";

const path = location.pathname;
const { german, title } = route(path);
document.documentElement.lang = german ? "de" : "en";
document.title = title;
const node = document.getElementById("root");
const app = <App path={path} />;
if (
  node.hasChildNodes() &&
  node.dataset.route === path.replace(/index\.html$/, "").replace(/\/?$/, "/")
)
  hydrateRoot(node, app);
else createRoot(node).render(app);
