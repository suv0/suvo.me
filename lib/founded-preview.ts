import { foundedHomePreviewIds, foundedKindSections, type FoundedKind } from "@/lib/portfolio-enrichment";
import type { FoundedItem } from "@/lib/portfolio-data";

const HOME_PREVIEW_COUNT = 3;

/** The home page's short list: the chosen ids first, topped up from the rest in data order. */
export function pickFoundedPreview(items: FoundedItem[], count = HOME_PREVIEW_COUNT): FoundedItem[] {
  const chosen = foundedHomePreviewIds.flatMap((id) => items.filter((item) => item.id === id));
  const rest = items.filter((item) => !chosen.includes(item));
  return [...chosen, ...rest].slice(0, count);
}

/** Tech tags from data we already have: GitHub language plus the platform and license parts of the status. */
export function foundedTags(item: FoundedItem): string[] {
  const fromStatus = (item.status ?? "")
    .split("·")
    .map((part) => part.trim())
    .filter((part) => part && part.toLowerCase() !== "public");
  const tags = [item.language, ...fromStatus].filter((tag): tag is string => Boolean(tag));
  return [...new Set(tags)];
}

/** One line for a compact card. */
export function foundedOneLine(item: FoundedItem): string {
  return item.tagline ?? item.description;
}

/** Card label for a kind, e.g. "Workflow tool". */
export function foundedKindLabel(kind: FoundedKind): string {
  return foundedKindSections.find((section) => section.kind === kind)?.label ?? "Product";
}

/** /projects sections in display order, each keeping the home preview's order inside it. Empty sections drop out. */
export function groupFoundedByKind(items: FoundedItem[]) {
  const ordered = pickFoundedPreview(items, items.length);
  return foundedKindSections
    .map((section) => ({ ...section, items: ordered.filter((item) => item.kind === section.kind) }))
    .filter((section) => section.items.length > 0);
}
