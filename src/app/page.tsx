import Image from "next/image";
import { site, services, caseStudies } from "@/data/site";
import LoomPlayer from "@/components/LoomPlayer";

const button = "inline-block rounded-md px-5 py-3 font-medium";
const newTab = { target: "_blank", rel: "noopener noreferrer" };

export default function Home() {
  return (
    <>
      <header className="sticky top-0 z-10 border-b border-slate-200 bg-white/90 backdrop-blur">
        <nav className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3">
          <a href="#top" className="font-semibold">{site.name}</a>
          <div className="flex items-center gap-5 text-sm">
            <a href="#services" className="hidden hover:underline sm:inline">Services</a>
            <a href="#work" className="hidden hover:underline sm:inline">Work</a>
            <a href="#contact" className="rounded-md bg-slate-900 px-3 py-2 text-white hover:bg-slate-700">
              Contact
            </a>
          </div>
        </nav>
      </header>

      <main id="top" className="mx-auto max-w-5xl px-4">
        {/* Hero */}
        <section className="py-16 sm:py-24">
          <p className="text-sm font-semibold uppercase tracking-wide text-sky-700">{site.role}</p>
          <h1 className="mt-3 text-3xl font-bold tracking-tight sm:text-5xl">{site.headline}</h1>
          <p className="mt-5 max-w-2xl text-lg text-slate-600">{site.offer}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href={site.bookingUrl} {...newTab} className={`${button} bg-slate-900 text-white hover:bg-slate-700`}>
              Book a free 20-min call
            </a>
            <a href="#work" className={`${button} border border-slate-300 hover:bg-slate-50`}>
              See the work
            </a>
          </div>
          <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm text-slate-600">
            {site.proofPoints.map((p) => (
              <li key={p}>✓ {p}</li>
            ))}
          </ul>
        </section>

        {/* Services */}
        <section id="services" className="scroll-mt-20 py-12">
          <h2 className="text-2xl font-bold sm:text-3xl">Four services, one connected system</h2>
          <div className="mt-8 grid gap-6 sm:grid-cols-2">
            {services.map((s) => (
              <div key={s.title} className="rounded-xl border border-slate-200 p-6">
                <h3 className="text-lg font-semibold">{s.title}</h3>
                <p className="mt-2 text-slate-600">{s.pitch}</p>
                <ul className="mt-4 list-disc space-y-1 pl-5 text-sm text-slate-700">
                  {s.examples.map((e) => (
                    <li key={e}>{e}</li>
                  ))}
                </ul>
                <a href={`#${s.caseId}`} className="mt-4 inline-block text-sm font-medium text-sky-700 hover:underline">
                  See the proof →
                </a>
              </div>
            ))}
          </div>
        </section>

        {/* Case studies */}
        <section id="work" className="scroll-mt-20 py-12">
          <h2 className="text-2xl font-bold sm:text-3xl">Case studies</h2>
          <p className="mt-2 max-w-2xl text-slate-600">
            All four come from ServiceDesk, a working demo for a fictional coaching business. Every number
            comes from the live demo or its tests.
          </p>
          <div className="mt-10 space-y-16">
            {caseStudies.map((c) => (
              <article key={c.id} id={c.id} className="grid scroll-mt-20 gap-8 lg:grid-cols-2">
                <div>
                  <p className="text-sm font-semibold text-sky-700">{c.service}</p>
                  <h3 className="mt-1 text-xl font-bold sm:text-2xl">{c.title}</h3>
                  <p className="mt-3 text-slate-600">
                    <span className="font-medium text-slate-900">Problem:</span> {c.problem}
                  </p>
                  <div className="mt-6 grid grid-cols-3 gap-4">
                    {c.results.map((r) => (
                      <div key={r.label}>
                        <p className="text-2xl font-bold">{r.value}</p>
                        <p className="mt-1 text-xs text-slate-600">{r.label}</p>
                      </div>
                    ))}
                  </div>
                  <ul className="mt-6 flex flex-wrap gap-2">
                    {c.stack.map((t) => (
                      <li key={t} className="rounded-full bg-slate-100 px-3 py-1 text-xs text-slate-700">{t}</li>
                    ))}
                  </ul>
                  <a href={c.link} {...newTab} className="mt-6 inline-block text-sm font-medium text-sky-700 hover:underline">
                    Read the full case study on GitHub →
                  </a>
                </div>
                <div>
                  {c.loomId ? (
                    <LoomPlayer id={c.loomId} title={c.title} thumbnail={c.loomThumb} minutes={c.loomMinutes} />
                  ) : c.image ? (
                    <Image
                      src={c.image.src}
                      alt={c.image.alt}
                      width={c.image.width}
                      height={c.image.height}
                      sizes="(min-width: 1024px) 480px, 100vw"
                      className="rounded-xl border border-slate-200"
                    />
                  ) : null}
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Architecture */}
        <section id="architecture" className="scroll-mt-20 py-12">
          <h2 className="text-2xl font-bold sm:text-3xl">How the pieces connect</h2>
          <p className="mt-2 max-w-2xl text-slate-600">
            One enquiry passes through all four services: n8n receives it, the .NET API stores it, AI
            triages it, and Razorpay confirms the payment.
          </p>
          <div className="mt-8 overflow-x-auto rounded-xl border border-slate-200">
            <Image
              src="/architecture.svg"
              alt="Website form to n8n, n8n to the ServiceDesk API, the API to PostgreSQL, AI triage and Razorpay webhooks; n8n sends email and Telegram alerts and updates a Google Sheets CRM"
              width={960}
              height={400}
              unoptimized
              className="w-full min-w-[720px]"
            />
          </div>
          <p className="mt-4 text-sm text-slate-600">
            <a href={site.repo} {...newTab} className="font-medium text-sky-700 hover:underline">Code on GitHub</a>
            {" · "}
            <a href={site.apiDocs} {...newTab} className="font-medium text-sky-700 hover:underline">Live API docs</a>
            {" (free plan: the first load can take up to a minute)"}
          </p>
        </section>

        {/* Experience */}
        <section id="experience" className="scroll-mt-20 py-12">
          <h2 className="text-2xl font-bold sm:text-3xl">25 years of business software</h2>
          <p className="mt-2 max-w-2xl text-slate-600">
            The demo above is new; the experience behind it is not.
          </p>
          <div className="mt-8 grid gap-6 sm:grid-cols-3">
            {site.experience.map((e) => (
              <div key={e.title} className="rounded-xl border border-slate-200 p-6">
                <h3 className="font-semibold">{e.title}</h3>
                <p className="mt-2 text-slate-600">{e.text}</p>
              </div>
            ))}
          </div>
          <p className="mt-6 text-sm text-slate-600">
            {site.credentials}
            {" · "}
            <a href={site.linkedin} {...newTab} className="font-medium text-sky-700 hover:underline">
              Full history on LinkedIn →
            </a>
          </p>
        </section>

        {/* How I work */}
        <section className="py-12">
          <h2 className="text-2xl font-bold sm:text-3xl">How I work</h2>
          <div className="mt-8 grid gap-6 sm:grid-cols-3">
            {site.principles.map((p) => (
              <div key={p.title}>
                <h3 className="font-semibold">{p.title}</h3>
                <p className="mt-2 text-slate-600">{p.text}</p>
              </div>
            ))}
          </div>
          <figure className="mt-10 rounded-xl border-l-4 border-sky-700 bg-slate-50 p-6 sm:p-8">
            <blockquote className="text-lg text-slate-800">
              <p>&ldquo;{site.testimonial.quote}&rdquo;</p>
            </blockquote>
            <figcaption className="mt-4 text-sm text-slate-600">
              <span className="font-semibold text-slate-900">{site.testimonial.name}</span>
              {", "}
              {site.testimonial.role}
              {" · "}
              <a href={site.linkedin} {...newTab} className="text-sky-700 hover:underline">
                {site.testimonial.source}
              </a>
            </figcaption>
          </figure>
        </section>

        {/* Contact */}
        <section id="contact" className="my-12 scroll-mt-20 rounded-2xl bg-slate-900 px-6 py-12 text-white sm:px-12">
          <h2 className="text-2xl font-bold sm:text-3xl">Got a process full of copy-paste?</h2>
          <p className="mt-3 max-w-xl text-slate-300">
            Tell me what you do by hand today. In a free 20-minute call I&apos;ll tell you what can be automated,
            roughly what it costs, and what I&apos;d leave alone.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href={site.bookingUrl} {...newTab} className={`${button} bg-white text-slate-900 hover:bg-slate-200`}>
              Book a call
            </a>
            <a href={`mailto:${site.email}`} className={`${button} border border-slate-500 hover:bg-slate-800`}>
              Email me
            </a>
          </div>
          <p className="mt-6 text-sm text-slate-300">
            <a href={site.linkedin} {...newTab} className="underline">LinkedIn</a>
            {" · "}
            <a href={site.github} {...newTab} className="underline">GitHub</a>
          </p>
        </section>
      </main>

      <footer className="border-t border-slate-200 py-8 text-center text-sm text-slate-600">
        <p>© 2026 {site.name}. Based in India, working with clients anywhere.</p>
        <p className="mt-1">Bright Path Coaching is a fictional business; all demo data is fake.</p>
      </footer>
    </>
  );
}