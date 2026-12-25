import Image from "next/image";
import Link from "next/link";

import {
  FoundedDefaultDiagram,
  PreciousKeyDiagram,
  PrsmAnglesDiagram,
} from "@/components/journal/journal-founded-diagrams";
import { JournalReveal } from "@/components/journal/journal-reveal";
import { JournalSectionEyebrow, JournalSymbol } from "@/components/journal/journal-symbol";
import { foundedKindLabel, foundedOneLine, foundedTags } from "@/lib/founded-preview";
import { getProjectLinkIcon } from "@/lib/journal-icons";
import { journalLinkIconMotion, journalLinkMotion, journalTitleMotion } from "@/lib/journal-motion";
import { foundedDetailPath } from "@/lib/pitwall";
import type { FoundedItem } from "@/lib/portfolio-data";

function FoundedDiagramPanel({ item }: { item: FoundedItem }) {
  if (item.demo) {
    // Animated SVG from the repo README; next/image serves .svg unoptimized, so the animation survives.
    return (
      <div className="flex h-full items-center bg-ink-black/50 p-3 md:p-4">
        <Image
          src={item.demo.src}
          width={item.demo.width}
          height={item.demo.height}
          alt={item.demo.alt}
          sizes="(min-width: 1024px) 60vw, 100vw"
          className="h-auto w-full"
        />
      </div>
    );
  }

  switch (item.diagram) {
    case "precious-key":
      return <PreciousKeyDiagram />;
    case "prsm-angles":
      return <PrsmAnglesDiagram />;
    case undefined:
      return <FoundedDefaultDiagram name={item.name} />;
    default: {
      const _exhaustive: never = item.diagram;
      return _exhaustive;
    }
  }
}

function foundedLiveMeta(item: FoundedItem): string | undefined {
  const pushed = item.pushedAt
    ? new Date(item.pushedAt).toLocaleDateString("en", { month: "short", year: "numeric", timeZone: "UTC" })
    : undefined;
  // Language and license already show as tags.
  const parts = [item.stars != null ? `${item.stars} stars` : undefined, pushed ? `Updated ${pushed}` : undefined].filter(Boolean);
  return parts.length > 0 ? parts.join(" · ") : undefined;
}

function FoundedTags({ item, className = "" }: { item: FoundedItem; className?: string }) {
  const tags = foundedTags(item);
  if (tags.length === 0) return null;

  return (
    <ul className={`flex flex-wrap gap-2 ${className}`} aria-label={`${item.name} tech`}>
      {tags.map((tag) => (
        <li
          key={tag}
          className="rounded-full border border-border-muted px-2.5 py-1 font-mono-label text-[0.66rem] uppercase tracking-[0.12em] text-text-dim"
        >
          {tag}
        </li>
      ))}
    </ul>
  );
}

export function FoundedCard({ item, index, total }: { item: FoundedItem; index: number; total: number }) {
  const indexLabel = String(index + 1).padStart(2, "0");
  const liveMeta = foundedLiveMeta(item);
  const detailPath = foundedDetailPath(item.id);

  return (
    <JournalReveal
      as="article"
      id={item.id}
      className="h-full scroll-mt-[calc(var(--journal-nav-height)+env(safe-area-inset-top,0px))] border border-border-muted bg-surface-charcoal"
    >
      {/* JournalReveal wraps children in its own div, so the demo | text split needs a grid inside it. */}
      <div className="flex h-full flex-col lg:grid lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
        <div className="shrink-0 lg:border-r lg:border-border-muted">
          <FoundedDiagramPanel item={item} />
        </div>
        <div className="flex flex-1 flex-col p-5 md:p-6">
          <div className="mb-3 flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-2 font-mono-label text-mono-label text-text-dim">
              <JournalSymbol name="tag" className="text-chaldal-green/70" />
              {indexLabel} / {foundedKindLabel(item.kind).toUpperCase()}
            </span>
          </div>
          <h4 className={`${journalTitleMotion} font-headline-md text-headline-md mb-2 text-white`}>{item.name}</h4>
          {item.tagline ? <p className="font-body-md text-body-md mb-3 text-chaldal-green/90">{item.tagline}</p> : null}
          <p className="font-body-md text-body-md mb-3 text-text-dim">{item.description}</p>
          <p className="font-body-md text-body-md mb-4 text-text-dim">{item.impact}</p>
          <FoundedTags item={item} className="mb-4" />
          {liveMeta ? (
            <p className="font-mono-label text-[0.68rem] mb-5 uppercase tracking-[0.12em] text-text-dim">{liveMeta}</p>
          ) : (
            <div className="mb-5" />
          )}
          {detailPath ? (
            <Link
              href={detailPath}
              className={journalLinkMotion + " mb-3 inline-flex min-h-11 items-center gap-2 font-mono-label text-mono-label text-chaldal-green"}
            >
              Explore Pitwall <span aria-hidden="true">→</span>
            </Link>
          ) : null}
          {item.github ? (
            <a
              className={`${journalLinkMotion} mt-auto inline-flex items-center gap-2 font-mono-label text-mono-label text-white`}
              href={item.github}
              target="_blank"
              rel="noreferrer"
            >
              {item.linkLabel.replace(/\s*→\s*$/, "").toUpperCase()}
              <span className={`material-symbols-outlined text-sm ${journalLinkIconMotion}`}>
                {getProjectLinkIcon(item.linkLabel, item.github)}
              </span>
            </a>
          ) : null}
          <span className="sr-only">
            {index + 1} of {total}
          </span>
        </div>
      </div>
    </JournalReveal>
  );
}

/** Short home section: the strongest few, each linking to its full card on /projects. */
export function JournalFoundedPreview({ items, total }: { items: FoundedItem[]; total: number }) {
  if (items.length === 0) return null;

  return (
    <JournalReveal
      id="founded"
      rule
      className="px-grid-margin py-section-gap max-lg:px-[max(1rem,env(safe-area-inset-left,0px))] max-lg:pr-[max(1rem,env(safe-area-inset-right,0px))]"
    >
      <div className="mb-section-head flex flex-col gap-2 md:flex-row md:items-end md:justify-between">
        <div className="max-w-2xl">
          <JournalSectionEyebrow icon="auto_awesome" className="mb-stack-sm">
            Founded
          </JournalSectionEyebrow>
          <h3 className="font-headline-lg text-headline-lg text-white">Products and tools I built</h3>
        </div>
        <p className="font-body-md text-body-md max-w-md text-text-dim">Open source, started by me, and still in use.</p>
      </div>

      <ul className="grid gap-4 md:grid-cols-3">
        {items.map((item, index) => (
          <li key={item.id}>
            <Link
              href={foundedDetailPath(item.id) ?? `/projects#${item.id}`}
              className="group flex h-full flex-col border border-border-muted bg-surface-charcoal p-5 transition-colors duration-200 hover:border-chaldal-green/60 md:p-6"
            >
              <span className="mb-3 inline-flex items-center gap-2 font-mono-label text-mono-label text-text-dim">
                <JournalSymbol name="tag" className="text-chaldal-green/70" />
                {String(index + 1).padStart(2, "0")} / {foundedKindLabel(item.kind).toUpperCase()}
              </span>
              <h4 className={`${journalTitleMotion} font-headline-md text-headline-md mb-2 text-white`}>{item.name}</h4>
              <p className="font-body-md text-body-md mb-5 text-text-dim">{foundedOneLine(item)}</p>
              <FoundedTags item={item} className="mt-auto" />
            </Link>
          </li>
        ))}
      </ul>

      <p className="mt-8">
        <Link
          href="/projects"
          className={`${journalLinkMotion} inline-flex items-center gap-2 font-mono-label text-mono-label text-white`}
        >
          SEE ALL {total} PROJECTS
          <span className={`material-symbols-outlined text-sm ${journalLinkIconMotion}`} aria-hidden>
            arrow_forward
          </span>
        </Link>
      </p>
    </JournalReveal>
  );
}
