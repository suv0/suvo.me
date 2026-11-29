import type { Metadata } from "next";
import Link from "next/link";
import { JournalFooter } from "@/components/journal/journal-cta-footer";
import { FoundedCard } from "@/components/journal/journal-founded";
import { JournalSectionEyebrow, JournalSymbol } from "@/components/journal/journal-symbol";
import { isNonProductionDeploy } from "@/lib/deploy-env";
import { groupFoundedByKind } from "@/lib/founded-preview";
import { getFoundedProductsForSite } from "@/lib/github-founded";
import { journalLinkMotion } from "@/lib/journal-motion";
import { getCurrentYear } from "@/lib/portfolio-data";

/** Same daily refresh as the home page, so both show the same GitHub numbers. */
export const revalidate = 86_400;

const title = "Projects";
const description =
  "Open source products and workflow tools by Abdul Hamid Shuvo: AI coding agent tooling, an LLM router, PR review and hands-free voice, with demos and source.";

export const metadata: Metadata = {
  title,
  description,
  robots: isNonProductionDeploy() ? { index: false, follow: false } : { index: true, follow: true },
  alternates: isNonProductionDeploy() ? undefined : { canonical: "https://suvo.me/projects" },
  openGraph: {
    title,
    description,
    type: "website",
    url: "https://suvo.me/projects",
    siteName: "suvo.me",
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
  },
};

const gutter =
  "px-grid-margin max-lg:pl-[max(1rem,env(safe-area-inset-left,0px))] max-lg:pr-[max(1rem,env(safe-area-inset-right,0px))]";

export default async function ProjectsPage() {
  const sections = groupFoundedByKind(await getFoundedProductsForSite());

  return (
    <div className="journal-site min-h-screen min-w-0 overflow-x-hidden font-body-md text-body-md text-on-surface antialiased">
      <main className="mx-auto max-w-[1440px]">
        <header aria-labelledby="projects-heading" className={`${gutter} pb-10 pt-24 md:pb-12 md:pt-28`}>
          <p className="mb-8">
            <Link
              href="/"
              className={`${journalLinkMotion} inline-flex items-center gap-1.5 font-mono-label text-mono-label text-text-dim`}
            >
              <JournalSymbol name="arrow_back" />
              Home
            </Link>
          </p>
          <JournalSectionEyebrow icon="auto_awesome" className="mb-stack-sm">
            Founded
          </JournalSectionEyebrow>
          <h1 id="projects-heading" className="font-headline-lg text-balance text-headline-lg text-white sm:text-4xl lg:text-[2.75rem]">
            Products and tools I built
          </h1>
          <p className="font-body-lg text-body-lg mt-4 max-w-2xl text-pretty text-text-dim">
            Some are products anyone can install. Others are the tools I run my own engineering work on. All are open source on GitHub.
          </p>
        </header>

        {sections.map((section) => (
          <section
            key={section.kind}
            aria-labelledby={`projects-${section.kind}`}
            className={`${gutter} pb-section-gap`}
          >
            <div className="mb-6 flex flex-col gap-2 border-t border-border-muted pt-8 md:flex-row md:items-end md:justify-between">
              <h2 id={`projects-${section.kind}`} className="font-headline-md text-headline-md text-white">
                {section.heading}
              </h2>
              <p className="font-body-md text-body-md max-w-md text-text-dim">{section.blurb}</p>
            </div>
            <div className="grid gap-4">
              {section.items.map((item, index) => (
                <FoundedCard key={item.id} item={item} index={index} total={section.items.length} />
              ))}
            </div>
          </section>
        ))}
      </main>

      <JournalFooter year={getCurrentYear()} />
    </div>
  );
}
