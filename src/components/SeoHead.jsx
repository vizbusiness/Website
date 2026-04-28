import { useEffect } from "react";

const BASE_URL = "https://visualizefashion.com";
const DEFAULT_IMAGE = `${BASE_URL}/og-image.png`;

/**
 * Updates document title and meta tags for SEO (per-page).
 * Use on each landing/policy page for proper titles and descriptions.
 */
const setMetaTag = (attr, key, value) => {
  let el = document.querySelector(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  if (value) el.setAttribute("content", value);
};

export default function SeoHead({
  title,
  description,
  path = "",
  noindex = false,
  image = DEFAULT_IMAGE,
}) {
  const fullTitle = title ? `${title} | Visualize Fashion` : "Visualize – AR Fashion & Virtual Try-On | Visualize Fashion";
  const url = path ? `${BASE_URL}${path.startsWith("/") ? path : `/${path}`}` : BASE_URL;
  const desc = description || "Experience the future of shopping with Visualize's AR platform. Virtual try-on technology, AI-powered fashion solutions, and a seamless 3D shopping experience.";

  useEffect(() => {
    document.title = fullTitle;

    setMetaTag("name", "description", desc);
    setMetaTag("property", "og:title", fullTitle);
    setMetaTag("property", "og:description", desc);
    setMetaTag("property", "og:url", url);
    setMetaTag("property", "og:image", image);
    setMetaTag("name", "twitter:title", fullTitle);
    setMetaTag("name", "twitter:description", desc);
    setMetaTag("name", "twitter:image", image);

    const canonical = document.querySelector('link[rel="canonical"]');
    if (canonical) canonical.setAttribute("href", url);
    else {
      const link = document.createElement("link");
      link.rel = "canonical";
      link.href = url;
      document.head.appendChild(link);
    }

    setMetaTag("name", "robots", noindex ? "noindex, nofollow" : "index, follow");

    return () => {
      // Optional: restore default on unmount if you want
    };
  }, [fullTitle, desc, url, image, noindex]);

  return null;
}
