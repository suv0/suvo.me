import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { isNonProductionDeploy } from "@/lib/deploy-env";
import { pitwall } from "@/lib/pitwall";
import styles from "./pitwall.module.css";
import { ReviewQueueDemo } from "./review-queue-demo";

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
  openGraph: { title, description, url: canonical, type: "website", siteName: "suvo.me", images: [{ url: poster, alt: posterAlt, width: 1080, height: 720 }] },
  twitter: { card: "summary_large_image", title, description, images: [poster] },
};

const workflows = [
  {
    number: "01",
    label: "Failed build",
    title: "Unstick a build without chasing three logs.",
    detail: "A build retries three times and still fails. It lands in Needs you with Build again now and Open issue. Work that is retrying by itself or waiting on a teammate stays tucked away.",
    next: "When your adapter supports it, hand the failure to a configured agent with the surrounding context, or copy that context yourself.",
    image: "/pitwall/demo-poster.webp",
    imageAlt: "Pitwall Overview with a failed build, a Build again now button and a review failure offering agent hand-offs",
  },
  {
    number: "02",
    label: "Pull request queue",
    title: "Get the PR you care about into the next slot.",
    detail: "A review you need is waiting behind routine work. Click Do next on the eligible PR to give it priority when a review slot opens, even if it was waiting to retry.",
    next: "The starter reviewer can check just the changes since the last reviewed commit. You can also stop a review from its own row.",
    image: "/pitwall/workflow-reviews.webp",
    imageAlt: "Pitwall Reviews showing Running and waiting, a Do next button and the Up next review queue",
  },
  {
    number: "03",
    label: "Usage limits",
    title: "See which account is about to run out.",
    detail: "On Accounts and limits, check five-hour and weekly usage, reset times, and caps for the accounts your adapter reports, including Claude, Codex and OpenRouter.",
    next: "See which accounts are available, preferred, avoided or paused for work. Usage readings depend on your setup; they are not a savings guarantee.",
    image: "/pitwall/workflow-accounts.webp",
    imageAlt: "Pitwall Accounts and limits showing sample Claude usage bars, reset times, and Codex and OpenRouter caps",
  },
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
          <h1 id="pitwall-heading">Keep coding while reviews and builds run.</h1>
          <p className={styles.lede}>Pitwall is the local control panel for your coding agents. Let the workflows you turn on handle routine jobs. See what’s running, and step in when something needs you.</p>
          <div className={styles.actions}>
            <a href="#pitwall-demo" className={styles.primary}>Try in your browser ↓</a>
            <a href={pitwall.demoVideo} className={styles.secondary}>Watch the walkthrough ↗</a>
          </div>
        </header>

        <figure className={styles.figure}>
          <div className={styles.frameBar}><span><span className={styles.signal} aria-hidden="true" /> Pitwall / Overview</span><span>v2.6.1 · Demo data</span></div>
          <Image src={poster} width={1080} height={720} alt={posterAlt} sizes="(max-width: 950px) 100vw, 920px" className={styles.poster} />
          <figcaption>Captured from the v2.6.1 demo running locally. The jobs and accounts shown are sample data.</figcaption>
        </figure>

        <ReviewQueueDemo />

        <section className={styles.section} aria-labelledby="pitwall-setup">
          <p className={styles.eyebrow}>What you get</p>
          <h2 id="pitwall-setup">Start with the app. Turn on the work you want.</h2>
          <div className={styles.setupGrid}>
            <article className={styles.setupCard}>
              <p className={styles.index}>On install</p>
              <h3>The tray app and dashboard</h3>
              <p>Install the desktop app and run the local panel with Node.js 20.11 or newer. It won’t sign you in to GitHub or start working on your repos. The separate demo uses sample data.</p>
            </article>
            <article className={styles.setupCard}>
              <p className={styles.index}>Turn on the builder</p>
              <h3>From an eligible issue to a PR</h3>
              <p>Connect your repo, GitHub CLI and Claude Code. Choose the assignee and label, see what would run in a dry run, then turn on scheduled checks. The builder skips blocked issues and issues that already have an open PR.</p>
            </article>
            <article className={styles.setupCard}>
              <p className={styles.index}>Add the reviewer</p>
              <h3>Review eligible PRs automatically</h3>
              <p>Configure and schedule the reviewer separately. It watches your chosen repos for open, non-draft PRs by trusted authors, not just PRs assigned to you. Reviews stay local unless you turn on GitHub posting.</p>
            </article>
          </div>
        </section>

        <section className={styles.section} aria-labelledby="pitwall-features">
          <p className={styles.eyebrow}>Three jobs Pitwall helps with</p>
          <h2 id="pitwall-features">When the work needs you.</h2>
          <div className={styles.workflows}>
            {workflows.map((workflow) => (
              <article key={workflow.number} className={styles.workflow}>
                <div className={styles.workflowText}>
                  <p className={styles.index}>{workflow.number} / {workflow.label}</p>
                  <h3>{workflow.title}</h3>
                  <p>{workflow.detail}</p>
                  <p>{workflow.next}</p>
                </div>
                <Image
                  src={workflow.image}
                  width={workflow.number === "01" ? 1080 : 1008}
                  height={workflow.number === "01" ? 720 : 672}
                  sizes="(max-width: 720px) 100vw, 54vw"
                  loading="lazy"
                  alt={workflow.imageAlt}
                  className={styles.workflowImage}
                />
              </article>
            ))}
          </div>
        </section>

        <section className={styles.section + " " + styles.builder} aria-labelledby="pitwall-builder">
          <div>
            <p className={styles.eyebrow}>From issue to pull request</p>
            <h2 id="pitwall-builder">See what’s being built, and why the rest is waiting.</h2>
            <p>The Builder shows what it’s working on, what’s in the queue, and why a PR is waiting for a review or a check. Issue sync can propose changes as your docs move. You decide whether to apply the proposals.</p>
            <p>Try the sample data with no sign-in, run a dry run against your repo before turning on the starter workflow, or connect your own automation through the adapter.</p>
          </div>
          <Image src="/pitwall/workflow-builder.webp" width={1008} height={672} sizes="(max-width: 720px) 100vw, 54vw" loading="lazy" alt="Pitwall Builder showing Issue sync, the active job, and the Build queue" className={styles.workflowImage} />
        </section>

        <section id="try-pitwall" className={styles.try} aria-labelledby="pitwall-try-title">
          <p className={styles.eyebrow}>Full local demo</p>
          <h2 id="pitwall-try-title">Try the full dashboard on your computer.</h2>
          <p>You’ll need Git and Node.js. If you’re installing Node.js, use <a href="https://nodejs.org/en/download/archive/v24">Node.js 24 LTS</a>. Run these commands in a terminal to try the v2.6.1 demo.</p>
          <pre className={styles.command}><code>{[
            "git clone --depth 1 --branch v2.6.1 https://github.com/suv0/pitwall.git",
            "cd pitwall",
            "node server/server.mjs --demo",
          ].join("\n")}</code></pre>
          <p>Open the address printed in your terminal, usually <code>http://127.0.0.1:47810</code>. No desktop installer, npm install, or GitHub sign-in is needed. The demo only changes sample data.</p>
          <div className={styles.actions}>
            <a href={pitwall.quickStart} className={styles.primary}>Open the quick start ↗</a>
            <a href={pitwall.releases} className={styles.secondary}>Desktop downloads ↗</a>
          </div>
          <p className={styles.finePrint}>Desktop downloads are available for Windows, macOS and Linux. Check the release’s installation notes; current Windows and macOS installers are unsigned. The starter workflow for a real repo also needs Git, GitHub CLI and Claude Code. <a href={pitwall.setup}>See real-repo setup.</a></p>
        </section>

        <section className={styles.section} aria-labelledby="pitwall-details">
          <p className={styles.eyebrow}>A closer look</p>
          <h2 id="pitwall-details">The details that make it useful every day.</h2>
          <div className={styles.detailGrid}>
            <details className={styles.detail}>
              <summary>Find the next action</summary>
              <p>See what needs you, what’s retrying, and what’s waiting on someone. Open job logs and filter activity by the workflow that ran it. The dashboard says when it last refreshed if the server stops answering.</p>
            </details>
            <details className={styles.detail}>
              <summary>Stay in control of jobs</summary>
              <p>Pause or resume work from the panel, stop a review with confirmation, and prioritize an eligible PR. With supported adapters, hand a problem to a configured agent or copy the context yourself.</p>
            </details>
            <details className={styles.detail}>
              <summary>Use it at your desk or on your phone</summary>
              <p>Get a tray status light and optional desktop alerts on Windows, macOS or Linux. Choose Dark, Light or Match system. With optional Tailscale setup, open the dashboard from your phone and add it to your home screen.</p>
            </details>
            <details className={styles.detail}>
              <summary>Keep your own accounts and rules</summary>
              <p>See supported account limits, set caps and choose which accounts to use. Pitwall is free and open source; your model accounts may have their own costs. Use the starter workflows or connect your own adapter.</p>
            </details>
          </div>
          <p className={styles.docsLink}><a href={pitwall.repo + "#what-it-does"}>See the full feature and setup guide ↗</a></p>
        </section>

        <aside className={styles.versions} aria-labelledby="pitwall-versions">
          <p className={styles.eyebrow}>Release vs. source</p>
          <h2 id="pitwall-versions">A look at what’s next.</h2>
          <p>The screenshots above were captured from the <a href="https://github.com/suv0/pitwall/releases/tag/v2.6.1">v2.6.1 download’s demo</a>. The newer <a href="https://github.com/suv0/pitwall/blob/9c54aac025583eb7fbcf53f9d9ae055219f4fd31/CHANGELOG.md">v2.12.0 source</a> also shows estimated usage by job when the adapter supplies it, and lets you drag queued work into order. Those aren’t v2.6.1 installer features.</p>
        </aside>

        <footer className={styles.footer}>
          <div><strong>Pitwall</strong><p>Built and maintained by <Link href="/">Abdul Hamid Shuvo</Link>.</p></div>
          <a href={pitwall.repo} className={styles.quietLink}>Read the source ↗</a>
        </footer>
      </div>
    </main>
  );
}
