import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { NOT_FOUND, PAGES, SITE_URL } from "./pages";

// Updates <title>, description, canonical, Open Graph and robots tags
// in the existing <head> on every route change. index.html (and the
// per-route HTML files generated at build time) hold the same values,
// so crawlers that don't run JavaScript still see the right tags.

const setMeta = (attr, key, content) => {
  let el = document.head.querySelector(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute("content", content);
};

const RouteSeo = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    const path = pathname.length > 1 ? pathname.replace(/\/+$/, "") : "/";
    const page = PAGES[path];
    const { title, description } = page || NOT_FOUND;
    const url = `${SITE_URL}${path === "/" ? "/" : path}`;

    document.title = title;
    setMeta("name", "description", description);
    setMeta("property", "og:title", title);
    setMeta("property", "og:description", description);
    setMeta("property", "og:url", url);
    setMeta("name", "robots", page ? "index, follow" : "noindex, follow");

    let canonical = document.head.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement("link");
      canonical.setAttribute("rel", "canonical");
      document.head.appendChild(canonical);
    }
    canonical.setAttribute("href", url);
  }, [pathname]);

  return null;
};

export default RouteSeo;
