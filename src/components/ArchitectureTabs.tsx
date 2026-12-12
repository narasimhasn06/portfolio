"use client";

import { useState } from "react";
import Image from "next/image";
import { site } from "@/data/site";

const link = "font-semibold text-sky-600 hover:underline dark:text-sky-400";
const newTab = { target: "_blank", rel: "noopener noreferrer" } as const;

const claimsRepo = "https://github.com/narasimhasn06/claimsdesk";

type Tab = {
  id: string;
  label: string;
  intro: string;
  image: { src: string; alt: string };
  links: { label: string; href: string; note?: string }[];
};

const tabs: Tab[] = [
  {
    id: "claimsdesk",
    label: "ClaimsDesk",
    intro:
      "An uploaded document goes through the gateway to the Documents and AI service, which asks the AI to read it. Plain code checks the result before the Claims service saves it. In Phase 2, the Payments service takes Razorpay payments through a signed webhook, the Notifications service texts patients through Twilio, and the staff assistant answers billing questions from read-only lookups.",
    image: {
      src: "/architecture-claimsdesk.svg",
      alt: "Browser to the web app on Vercel to a gateway on Render; the gateway routes to Documents and AI, Claims, Payments and Notifications; Documents and AI calls Gemini, Payments uses Razorpay, Notifications uses Twilio, Brevo and Slack; all services use one Postgres database with a schema per service; GitHub Actions tests on three databases and deploys",
    },
    links: [
      { label: "Code on GitHub", href: claimsRepo },
      { label: "Live demo (read-only)", href: "https://claimsdesk.narasimhasn.com" },
      { label: "Full diagram with hosting and deploys", href: `${claimsRepo}/blob/main/docs/architecture.svg` },
      { label: "Phase 2 walkthrough video", href: "https://youtu.be/Zo57JuzoX4Q" },
    ],
  },
  {
    id: "servicedesk",
    label: "ServiceDesk",
    intro:
      "One enquiry passes through all four services: n8n receives it, the .NET API stores it, AI triages it, and Razorpay confirms the payment.",
    image: {
      src: "/architecture.svg",
      alt: "Website form to n8n, n8n to the ServiceDesk API, the API to PostgreSQL, AI triage and Razorpay webhooks; n8n sends email and Telegram alerts and updates a Google Sheets CRM",
    },
    links: [
      { label: "Code on GitHub", href: site.repo },
      { label: "Live API docs", href: site.apiDocs, note: " (free plan: the first load can take up to a minute)" },
      { label: `Full walkthrough video (${site.walkthrough.minutes} min)`, href: `https://youtu.be/${site.walkthrough.youtubeId}` },
    ],
  },
];

export default function ArchitectureTabs() {
  const [active, setActive] = useState(tabs[0].id);
  const tab = tabs.find((t) => t.id === active) ?? tabs[0];

  return (
    <div className="mt-10">
      <div role="tablist" aria-label="Choose a project" className="inline-flex rounded-xl border border-slate-200 bg-slate-100 p-1 dark:border-slate-700 dark:bg-slate-800">
        {tabs.map((t) => (
          <button
            key={t.id}
            role="tab"
            type="button"
            aria-selected={t.id === active}
            onClick={() => setActive(t.id)}
            className={`rounded-lg px-4 py-2 text-sm font-semibold transition ${
              t.id === active
                ? "bg-white text-slate-900 shadow-sm dark:bg-slate-950 dark:text-white"
                : "text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white"
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      <p className="mt-5 max-w-3xl text-slate-600 dark:text-slate-400">{tab.intro}</p>

      <div role="tabpanel" className="mt-6 overflow-x-auto rounded-2xl border border-slate-200 bg-white p-4 sm:p-6 dark:border-slate-700">
        <Image
          src={tab.image.src}
          alt={tab.image.alt}
          width={960}
          height={400}
          unoptimized
          className="mx-auto h-auto w-full min-w-[720px] max-w-5xl"
        />
      </div>

      <p className="mt-5 flex flex-wrap gap-x-3 gap-y-1 text-sm text-slate-600 dark:text-slate-400">
        {tab.links.map((l, i) => (
          <span key={l.href}>
            {i > 0 && <span className="mr-3">·</span>}
            <a href={l.href} {...newTab} className={link}>
              {l.label}
            </a>
            {l.note}
          </span>
        ))}
      </p>
    </div>
  );
}
