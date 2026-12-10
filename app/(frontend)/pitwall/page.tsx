import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { isNonProductionDeploy } from "@/lib/deploy-env";
import { pitwall } from "@/lib/pitwall";
import styles from "./pitwall.module.css";

const title = "Pitwall by Shuvo | Control panel for coding agents";
const description = "See what’s running, what’s blocked, and where to step in. Pitwall is an open-source control panel for background PR reviews and builds.";
const canonical = "https://suvo.me" + pitwall.path;
const poster = "/pitwall/demo-poster.webp";
const posterAlt = "Pitwall’s Overview screen showing sample needs-you cards, background jobs, and account limits";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  robots: isNonProductionDeploy() ? { index: false, follow: false } : { index: true, follow: true },
  alternates: isNonProductionDeploy() ? undefined : { canonical },
  openGraph: { title, description, url: canonical, type: "website", siteName: "suvo.me", images: [{ url: poster, alt: posterAlt, width: 960, height: 600 }] },
  twitter: { card: "summary_large_image", title, description, images: [poster] },
};

const features = [
  { number: "01", title: "Start with what needs you", detail: "See what’s fixing itself, what’s waiting on someone, and what needs a decision from you." },
  { number: "02", title: "Change what runs next", detail: "Reorder reviews and builds, or pause and resume a job without hunting for the right terminal." },
  { number: "03", title: "See the limits before you hit them", detail: "Check Claude, Codex and OpenRouter usage when your setup provides it. See when the dashboard last refreshed instead of trusting a stale all-clear." },
];

export default function PitwallPage() {
  return (
    <main className={styles.page} aria-labelledby="pitwall-heading">
      <div className={styles.shell}>
        <nav className={styles.nav} aria-label="Pitwall">
          <Link href="/projects" className={styles.quietLink}>← All projects</Link>
          <a href={pitwall.repo} className={styles.quietLink}>GitHub ↗</a>
        </nav>

        <header className={styles.hero}>
          <div className={styles.identity}>
            <Image src="/pitwall/mark.svg" width={52} height={52} alt="" />
            <div><span className={styles.brand}>Pitwall</span><span className={styles.byline}>by Shuvo</span></div>
          </div>
          <p className={styles.eyebrow}><span className={styles.signal} aria-hidden="true" /> Open source / MIT</p>
          <h1 id="pitwall-heading">Know when your agents need you.</h1>
          <p className={styles.lede}>One control panel for background PR reviews and builds. See what’s running, what’s blocked, and where to step in.</p>
          <div className={styles.actions}>
            <a href="#try-pitwall" className={styles.primary}>Try the local demo ↓</a>
            <a href={pitwall.demoVideo} className={styles.secondary}>Watch the walkthrough ↗</a>
          </div>
        </header>

        <figure className={styles.figure}>
          <div className={styles.frameBar}><span><span className={styles.signal} aria-hidden="true" /> Pitwall / Overview</span><span>Demo data</span></div>
          <Image src={poster} width={960} height={600} alt={posterAlt} sizes="(max-width: 950px) 100vw, 920px" className={styles.poster} />
          <figcaption>Recorded in Pitwall’s demo mode. The jobs and accounts shown are sample data.</figcaption>
        </figure>

        <section className={styles.section} aria-labelledby="pitwall-features">
          <p className={styles.eyebrow}>What it does</p>
          <h2 id="pitwall-features">Less checking. Clearer next steps.</h2>
          <div className={styles.featureGrid}>
            {features.map((feature) => (
              <article key={feature.number} className={styles.feature}>
                <p className={styles.index}>{feature.number}</p>
                <h3>{feature.title}</h3>
                <p>{feature.detail}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="try-pitwall" className={styles.try} aria-labelledby="pitwall-try-title">
          <p className={styles.eyebrow}>Try it yourself</p>
          <h2 id="pitwall-try-title">Set it up without touching a real repo.</h2>
          <p>Clone Pitwall, then run this from its folder with Node.js 20.11 or newer. The demo changes only its sample state.</p>
          <pre className={styles.command}><code>node server/server.mjs --demo</code></pre>
          <p>Open <code>http://127.0.0.1:47810</code>. No GitHub sign-in is needed for the demo.</p>
          <div className={styles.actions}>
            <a href={pitwall.quickStart} className={styles.primary}>Open the quick start ↗</a>
            <a href={pitwall.releases} className={styles.secondary}>Desktop downloads ↗</a>
          </div>
          <p className={styles.finePrint}>Desktop downloads are available for Windows, macOS and Linux. Check the release notes for installation requirements. The starter workflow for a real repo also needs Git, GitHub CLI and Claude Code. <a href={pitwall.setup}>See real-repo setup.</a></p>
        </section>

        <footer className={styles.footer}>
          <div><strong>Pitwall</strong><p>Built and maintained by <Link href="/">Abdul Hamid Shuvo</Link>.</p></div>
          <a href={pitwall.repo} className={styles.quietLink}>Read the source ↗</a>
        </footer>
      </div>
    </main>
  );
}
