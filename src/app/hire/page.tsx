import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import Price from "./price";

export const metadata: Metadata = {
  title: "Hire me for Windows desktop tools | Dev Nambiar",
  description:
    "Small, fast Windows desktop tools built to order: fixes, utilities and complete apps, with Linux builds as an add-on. Fixed prices agreed before work starts.",
  alternates: { canonical: "/hire" },
  openGraph: { url: "/hire", title: "Hire Dev Nambiar for Windows desktop tools" },
};

const PACKAGES = [
  {
    name: "Fix or feature",
    inr: "₹3,000",
    usd: "$90",
    time: "About 1 week",
    text: "One bug fixed or one feature added to a desktop app you already have.",
  },
  {
    name: "Small utility",
    inr: "₹10,000",
    usd: "$200",
    time: "2 to 3 weeks",
    text: "A tool that does one job well, such as batch file work or automating a chore, with an installer.",
  },
  {
    name: "Complete app",
    inr: "₹35,000",
    usd: "$650",
    time: "4 to 8 weeks",
    text: "Design, build, packaging and help with your Microsoft Store submission.",
  },
];

const WORK = [
  {
    name: "RadialActions",
    href: "https://github.com/Starmarine06/RadialActions",
    text: "Hold Shift, hover a file and get a radial menu to convert, merge, resize or zip it. Written in Rust for Windows.",
  },
  {
    name: "codecairn",
    href: "https://github.com/Starmarine06/codecairn",
    text: "A command line tool that maps a codebase into one Markdown file. Ships for Windows, Linux and macOS.",
  },
];

const card = "rounded-2xl border border-border bg-card/70 p-5 backdrop-blur-xl";

function Page() {
  return (
    <main className="mx-auto min-h-screen max-w-3xl px-4 pb-16 pt-28 font-sans">
      <h1 className="mb-3 text-4xl font-extrabold tracking-tight text-foreground sm:text-5xl">
        Windows tools that do the boring part for you
      </h1>
      <p className="mb-10 text-muted-foreground">
        I build small, fast desktop software. Linux builds are available as an add-on. You get a
        fixed price and a written scope before any work starts.
      </p>

      <h2 className="mb-4 text-2xl font-bold text-foreground">Packages</h2>
      <ul className="mb-10 grid gap-4 sm:grid-cols-3">
        {PACKAGES.map((p) => (
          <li key={p.name} className={card}>
            <h3 className="font-bold text-foreground">{p.name}</h3>
            <p className="my-1 text-sm text-cyan-500">
              <Price inr={p.inr} usd={p.usd} />
            </p>
            <p className="mb-2 text-xs text-muted-foreground">{p.time}</p>
            <p className="text-sm text-muted-foreground">{p.text}</p>
          </li>
        ))}
      </ul>

      <h2 className="mb-4 text-2xl font-bold text-foreground">Things I&apos;ve built</h2>
      <ul className="mb-10 grid gap-4 sm:grid-cols-2">
        {WORK.map((w) => (
          <li key={w.name} className={card}>
            <a
              href={w.href}
              target="_blank"
              rel="noopener noreferrer"
              className="font-bold text-foreground underline"
            >
              {w.name}
            </a>
            <p className="mt-2 text-sm text-muted-foreground">{w.text}</p>
          </li>
        ))}
      </ul>

      <h2 className="mb-4 text-2xl font-bold text-foreground">How it works</h2>
      <ol className="mb-10 list-decimal space-y-2 pl-5 text-muted-foreground">
        <li>Tell me the job and what &quot;done&quot; looks like.</li>
        <li>I send a scope, price and date. You pay half to start.</li>
        <li>You test a working build. Two rounds of changes are included.</li>
        <li>You pay the rest and get the installer and source code.</li>
      </ol>

      <Link
        href="/contact"
        className="inline-block rounded-full bg-cyan-500 px-6 py-3 font-semibold text-black"
      >
        Tell me about your project
      </Link>
    </main>
  );
}

export default Page;
