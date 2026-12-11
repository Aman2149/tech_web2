import { useEffect } from "react";
import { company } from "@/lib/content/company";

const DEFAULT_TITLE = `${company.name} — ${company.tagline}`;

// Replaces Next's per-page `export const metadata`. Sets <title> and the
// meta description on mount; no SSR, so crawlers that don't run JS only see
// the defaults in index.html (see README: "SEO trade-off").
export function usePageMeta(title?: string, description?: string) {
  useEffect(() => {
    document.title = title ? `${title} — ${company.shortName}` : DEFAULT_TITLE;
    if (description) {
      let tag = document.querySelector<HTMLMetaElement>('meta[name="description"]');
      if (!tag) {
        tag = document.createElement("meta");
        tag.name = "description";
        document.head.appendChild(tag);
      }
      tag.content = description;
    }
  }, [title, description]);
}
