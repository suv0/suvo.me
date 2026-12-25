import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { isNonProductionDeploy } from "@/lib/deploy-env";
import { pitwall } from "@/lib/pitwall";
import styles from "./pitwall.module.css";
import { ReviewQueueDemo } from "./review-queue-demo";

const title = "Pitwall by Shuvo | Local control panel for AI coding agents (Claude Code, Codex)";
const description = "Open-source local dashboard and tray app for background AI coding agents. See what needs you, running PR reviews and builds, pull request status and usage limits, from desk or phone. Starter GitHub issue-to-PR builder and PR reviewer included.";
const canonical = "https://suvo.me" + pitwall.path;
const poster = "/pitwall/demo-poster.webp";
const posterAlt = "Pitwall’s Overview screen in demo mode: needs-you cards for a blocked issue, two issues with due dates, a failed build and repeating review failures";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  robots: isNonProductionDeploy() ? { index: false, follow: false } : { index: true, follow: true },
  alternates: isNonProductionDeploy() ? undefined : { canonical },
  openGraph: { title, description, url: canonical, type: "website", siteName: "suvo.me", images: [{ url: poster, alt: posterAlt, width: 1280, height: 800 }] },
  twitter: { card: "summary_large_image", title, description, images: [poster] },
};

const workflows = [
  {
    number: "01",
    label: "Failed build",
    title: "Unstick a build without chasing three logs.",
    detail: "A build has failed three times and stopped retrying. It lands in Needs you with Open issue, and Build again now where your setup offers it. Work that is fixing itself or waiting on someone stays tucked away.",
    next: "If your setup offers it, hand the card to an agent with its context, or copy the context yourself.",
    image: "/pitwall/demo-poster.webp",
    imageAlt: "Pitwall Overview with needs-you cards, including an issue that failed 3 builds, with a Build again now button and a note that it was handed to Claude",
    width: 1280,
    height: 800,
  },
  {
    number: "02",
    label: "Pull request queue",
    title: "Get the PR you care about into the next slot.",
    detail: "A review you need is waiting behind routine work. Click Do next on a waiting PR to put it first in Up next. It changes the order only: checks and limits still apply.",
    next: "The starter reviewer looks only at what changed since its last review, and is a dry run until you turn on posting. You can stop or skip one review from its row, and a stop always asks first.",
    image: "/pitwall/workflow-reviews.webp",
    imageAlt: "Pitwall Reviews with running reviews, your picks in order, and waiting pull requests with Do next and Skip this version buttons",
    width: 1920,
    height: 1200,
  },
  {
    number: "03",
    label: "Usage limits",
    title: "See which account is about to run out.",
    detail: "On the Accounts page, see each account’s five-hour and weekly use, reset times and any caps, for the accounts your setup reports, such as Claude and Codex accounts.",
    next: "With the starters you choose who does each kind of work in Settings; a controller of your own can also offer Auto, Prefer, Avoid or Off per account. Usage readings depend on your setup; they are not a savings guarantee.",
    image: "/pitwall/workflow-accounts.webp",
    imageAlt: "Pitwall Accounts showing sample usage bars and reset times for two Claude accounts, a Codex account with a 60% cap and a team seat",
    width: 1920,
    height: 1200,
  },
];

const features = [
  { title: "Needs you first", detail: "Only things a person can act on, each saying who is on it, with a button for the next step." },
  { title: "Steer the agents", detail: "Pause, resume or stop any part, put a review or a build first, or send a note to a running job; a stop always asks first." },
  { title: "GitHub issues to pull requests", detail: "The starter builder builds your assigned, labelled issues on branches, reviews its own diff, opens the PR, then answers review comments and failing checks. Off until you press Enable after a preview." },
  { title: "AI code review for pull requests", detail: "The starter reviewer sorts each PR into a lane, picks a model and reviews only what changed since its last review. A dry run until you turn on posting." },
  { title: "Claude Code and Codex together", detail: "Each kind of work uses Auto or a provider and model you fixed, and Auto weighs tools, model tier, room left and pace. The router is off by default in the starter builder." },
  { title: "Usage limits in one place", detail: "Each account’s 5-hour and weekly use, reset times and any caps, for the accounts your setup reports." },
  { title: "Set up with two questions", detail: "Which repository, and watch only or build my issues, with a preview before anything builds, posts or spends." },
  { title: "Local and locked down", detail: "The server listens on 127.0.0.1 only, and accepts only listed commands with checked arguments." },
  { title: "From your phone", detail: "The same panel over Tailscale, for your own devices only. Off by default." },
  { title: "Demo mode", detail: "One command runs the whole panel on made-up data; it writes no files and calls nothing outside." },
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
          <p className={styles.lede}>Pitwall is the local control panel for the Claude Code and Codex agents that build issues and review each pull request in the background. Turn on the jobs you want, see what’s running, and step in when something needs you.</p>
          <div className={styles.actions}>
            <a href="#pitwall-demo" className={styles.primary}>Try in your browser ↓</a>
            <a href={pitwall.demoVideo} className={styles.secondary}>Watch the walkthrough ↗</a>
          </div>
        </header>

        <figure className={styles.figure}>
          <div className={styles.frameBar}><span><span className={styles.signal} aria-hidden="true" /> Pitwall / Overview</span><span>Demo data</span></div>
          <Image src={poster} width={1280} height={800} alt={posterAlt} sizes="(max-width: 950px) 100vw, 920px" className={styles.poster} />
          <figcaption>The dashboard on the main branch on 25 December 2026. The jobs and accounts shown are sample data; the newest installer is older than main.</figcaption>
        </figure>

        <ReviewQueueDemo />

        <section className={styles.section} aria-labelledby="pitwall-setup">
          <p className={styles.eyebrow}>What you get</p>
          <h2 id="pitwall-setup">Start with the app. Turn on the work you want.</h2>
          <div className={styles.setupGrid}>
            <article className={styles.setupCard}>
              <p className={styles.index}>On install</p>
              <h3>The tray app and dashboard</h3>
              <p>Install the desktop app with Node.js 20.11 or newer. Choose Watch only to see your repository’s pull requests and CI runs with your GitHub CLI sign-in; it changes nothing and needs no AI agent. The sample demo needs no sign-in.</p>
            </article>
            <article className={styles.setupCard}>
              <p className={styles.index}>Turn on the builder</p>
              <h3>From an eligible issue to a PR</h3>
              <p>Connect your repo with the GitHub CLI and sign in to Claude Code or Codex. It takes issues assigned to you that carry your label and were opened by you or people you trust. A preview shows what would be built, and nothing builds until you press Enable builder.</p>
            </article>
            <article className={styles.setupCard}>
              <p className={styles.index}>Add the reviewer</p>
              <h3>Review eligible PRs automatically</h3>
              <p>Configure and schedule the reviewer separately. It reviews open PRs in your chosen repos by authors you trust. It is a dry run until you turn on posting.</p>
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
                  width={workflow.width}
                  height={workflow.height}
                  sizes="(max-width: 720px) 100vw, 54vw"
                  loading="lazy"
                  alt={workflow.imageAlt}
                  className={styles.workflowImage}
                />
              </article>
            ))}
          </div>
        </section>

        <section className={styles.section} aria-labelledby="pitwall-abilities">
          <p className={styles.eyebrow}>What it can do</p>
          <h2 id="pitwall-abilities">The ten that matter, and the full list.</h2>
          <ol className={styles.detailGrid + " " + styles.featureGrid} role="list">
            {features.map((feature) => (
              <li key={feature.title} className={styles.setupCard}>
                <h3>{feature.title}</h3>
                <p>{feature.detail}</p>
              </li>
            ))}
          </ol>
          <p className={styles.docsLink}><a href={pitwall.repo + "#everything-it-can-do"}>See everything it can do, with each default ↗</a></p>
        </section>

        <section className={styles.section + " " + styles.builder} aria-labelledby="pitwall-builder">
          <div>
            <p className={styles.eyebrow}>From issue to pull request</p>
            <h2 id="pitwall-builder">See what’s being built, and why the rest is waiting.</h2>
            <p>The Builder shows what it’s working on, what’s in the queue and where your pull requests stand, and each waiting PR says what happens next.</p>
            <p>Try the sample data with no sign-in, preview what would be built before you turn on the starter builder, or connect your own automation.</p>
          </div>
          <Image src="/pitwall/workflow-builder.webp" width={1920} height={1200} sizes="(max-width: 720px) 100vw, 54vw" loading="lazy" alt="Pitwall Builder with its On and Auto switches, decisions that need you, tabs from Now to Upkeep, and two running jobs" className={styles.workflowImage} />
        </section>

        <section id="try-pitwall" className={styles.try} aria-labelledby="pitwall-try-title">
          <p className={styles.eyebrow}>Full local demo</p>
          <h2 id="pitwall-try-title">Try the full dashboard on your computer.</h2>
          <p>You’ll need Git and Node.js 20.11 or newer. Run these commands in a terminal to try the demo.</p>
          <pre className={styles.command}><code>{[
            `git clone ${pitwall.repo}.git`,
            "cd pitwall",
            "node server/server.mjs --demo",
          ].join("\n")}</code></pre>
          <p>Open the address printed in your terminal, usually <code>http://127.0.0.1:47810</code>. No desktop installer, npm install, or GitHub sign-in is needed. The demo only changes sample data.</p>
          <div className={styles.actions}>
            <a href={pitwall.quickStart} className={styles.primary}>Open the quick start ↗</a>
            <a href={pitwall.releases} className={styles.secondary}>Desktop downloads ↗</a>
          </div>
          <p className={styles.finePrint}>Desktop downloads are available for Windows, macOS and Linux. The installers are unsigned; the <a href={pitwall.repo + "/blob/main/app/README.md"}>app notes</a> have the one-time step to open them. To run builds on a real repo, you’ll also need Git, the GitHub CLI, and a configured coding agent. <a href={pitwall.setup}>See real-repo setup.</a></p>
        </section>

        <section className={styles.section} aria-labelledby="pitwall-details">
          <p className={styles.eyebrow}>A closer look</p>
          <h2 id="pitwall-details">The details that make it useful every day.</h2>
          <div className={styles.detailGrid}>
            <details className={styles.detail}>
              <summary>Find the next action</summary>
              <p>See what needs you, what’s fixing itself and what’s waiting on someone, and answer a question by picking one of its options, where it offers them. Logs show as plain steps: what the job is doing now, what went wrong and what happens next. If the dashboard stops being live, it dims and shows when it last updated.</p>
            </details>
            <details className={styles.detail}>
              <summary>Stay in control of jobs</summary>
              <p>Pause, resume or stop work from the panel, and put a review or a build first. Reviews and Builder run on Auto by default. Selective mode, where they work only on the PRs or issues you pick, needs a setup that supports it: the demo shows it, the starters don’t yet.</p>
            </details>
            <details className={styles.detail}>
              <summary>Use it at your desk or on your phone</summary>
              <p>The desktop app for Windows, macOS or Linux adds a tray status light and notifications. Choose Dark, Light or Match system. With optional Tailscale setup, open the dashboard from your phone and add it to your home screen.</p>
            </details>
            <details className={styles.detail}>
              <summary>Keep your own accounts and rules</summary>
              <p>See supported account limits and choose who does each kind of work. Pitwall is free and open source; your model accounts may have their own costs. Use the starter workflows or connect your own automation.</p>
            </details>
          </div>
          <p className={styles.docsLink}><a href={pitwall.repo + "#how-it-works"}>Read how it works ↗</a></p>
        </section>

        <aside className={styles.versions} aria-labelledby="pitwall-versions">
          <p className={styles.eyebrow}>Demo and downloads</p>
          <h2 id="pitwall-versions">What you see and what you can install.</h2>
          <p>The screenshots show the dashboard on the main branch on 25 December 2026 with sample data. The newest installer on the <a href={pitwall.releases}>Releases page</a> is older than main: features such as tabs, Selective mode and answering a question by picking an option (both in the demo; the starters don’t run Selective yet, and their decision questions are off by default) and plain-step logs are in a clone today and reach the installers with the next release.</p>
        </aside>

        <footer className={styles.footer}>
          <div><strong>Pitwall</strong><p>Built and maintained by <Link href="/">Abdul Hamid Shuvo</Link>.</p></div>
          <a href={pitwall.repo} className={styles.quietLink}>Read the source ↗</a>
        </footer>
      </div>
    </main>
  );
}
