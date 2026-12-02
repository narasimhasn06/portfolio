import Image from "next/image";
import { site, services, caseStudies, type Accent } from "@/data/site";
import VideoPlayer from "@/components/VideoPlayer";
import ThemeToggle from "@/components/ThemeToggle";

const newTab = { target: "_blank", rel: "noopener noreferrer" };
const wrap = "mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8";
const btn =
  "inline-flex items-center justify-center gap-2 rounded-lg px-5 py-3 text-sm font-semibold transition";

// One colour per service, the same as the LinkedIn cover and the gig images.
const accent: Record<Accent, { pill: string; text: string; bar: string; soft: string }> = {
  sky: {
    pill: "border-sky-400 text-white",
    text: "text-sky-600 dark:text-sky-400",
    bar: "bg-sky-400",
    soft: "bg-sky-50 text-sky-800 dark:bg-sky-400/10 dark:text-sky-300",
  },
  violet: {
    pill: "border-violet-400 text-white",
    text: "text-violet-600 dark:text-violet-400",
    bar: "bg-violet-400",
    soft: "bg-violet-50 text-violet-800 dark:bg-violet-400/10 dark:text-violet-300",
  },
  emerald: {
    pill: "border-emerald-400 text-white",
    text: "text-emerald-600 dark:text-emerald-400",
    bar: "bg-emerald-400",
    soft: "bg-emerald-50 text-emerald-800 dark:bg-emerald-400/10 dark:text-emerald-300",
  },
  amber: {
    pill: "border-amber-400 text-white",
    text: "text-amber-600 dark:text-amber-400",
    bar: "bg-amber-400",
    soft: "bg-amber-50 text-amber-800 dark:bg-amber-400/10 dark:text-amber-300",
  },
};

const accentFor = (caseId: string) =>
  accent[services.find((s) => s.caseId === caseId)?.accent ?? "sky"];

const stats = [
  { value: "25 yrs", label: "building business software" },
  { value: "24", label: "documented API endpoints, live" },
  { value: "47", label: "automated tests on every push" },
  { value: "4", label: "case studies with measured results" },
];

function SectionTitle({ kicker, title, intro }: { kicker: string; title: string; intro?: string }) {
  return (
    <div className="max-w-3xl">
      <p className="text-sm font-semibold uppercase tracking-wider text-sky-600 dark:text-sky-400">{kicker}</p>
      <h2 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">{title}</h2>
      {intro && <p className="mt-4 text-lg text-slate-600 dark:text-slate-400">{intro}</p>}
    </div>
  );
}

export default function Home() {
  return (
    <>
      {/* Header */}
      <header className="sticky top-0 z-20 border-b border-slate-200/80 bg-white/85 backdrop-blur dark:border-slate-800 dark:bg-slate-950/85">
        <nav className={`${wrap} flex h-16 items-center justify-between gap-4`}>
          <a href="#top" className="flex min-w-0 items-center gap-3">
            <Image
              src={site.photo}
              alt=""
              width={36}
              height={36}
              className="h-9 w-9 shrink-0 rounded-full object-cover ring-2 ring-sky-400/60"
            />
            <span className="truncate font-semibold">{site.name}</span>
          </a>
          <div className="flex items-center gap-2 sm:gap-6">
            <div className="hidden items-center gap-6 text-sm font-medium text-slate-600 md:flex dark:text-slate-300">
              <a href="#services" className="hover:text-slate-900 dark:hover:text-white">Services</a>
              <a href="#work" className="hover:text-slate-900 dark:hover:text-white">Work</a>
              <a href="#experience" className="hover:text-slate-900 dark:hover:text-white">Experience</a>
            </div>
            <ThemeToggle />
            <a
              href="#contact"
              className="hidden rounded-lg bg-slate-900 px-4 py-2 text-sm font-semibold text-white hover:bg-slate-700 sm:inline-block dark:bg-white dark:text-slate-900 dark:hover:bg-slate-200"
            >
              Contact
            </a>
          </div>
        </nav>
      </header>

      <main id="top">
        {/* Cover banner: same look as the LinkedIn cover */}
        <section className="relative overflow-hidden bg-slate-900 text-white dark:bg-[#0b1220]">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-40 [background-image:radial-gradient(circle_at_80%_20%,rgba(56,189,248,0.25),transparent_45%),radial-gradient(circle_at_10%_90%,rgba(167,139,250,0.18),transparent_40%)]"
          />
          <div className={`${wrap} relative grid items-center gap-10 py-14 sm:py-20 lg:grid-cols-[1fr_auto] lg:gap-16 lg:py-24`}>
            <div className="order-2 lg:order-1">
              <p className="text-sm font-semibold uppercase tracking-wider text-sky-300">{site.role}</p>
              <h1 className="mt-4 text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
                {site.banner.title}
                <span className="block text-sky-400">{site.banner.accent}</span>
              </h1>
              <ul className="mt-7 flex flex-wrap gap-2.5">
                {services.map((s) => (
                  <li key={s.title}>
                    <a
                      href={`#${s.caseId}`}
                      className={`inline-block rounded-full border-2 px-4 py-1.5 text-sm font-semibold transition hover:bg-white/10 ${accent[s.accent].pill}`}
                    >
                      {s.short}
                    </a>
                  </li>
                ))}
              </ul>
              <p className="mt-7 max-w-2xl text-lg text-slate-300">{site.offer}</p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <a href={site.bookingUrl} {...newTab} className={`${btn} bg-sky-400 text-slate-950 hover:bg-sky-300`}>
                  Book a free 20-min call
                </a>
                <a href="#work" className={`${btn} border border-slate-600 text-white hover:bg-white/10`}>
                  See the work
                </a>
              </div>
            </div>
            <div className="order-1 flex justify-center lg:order-2">
              <div className="relative">
                <Image
                  src={site.photo}
                  alt={`Photo of ${site.name}`}
                  width={320}
                  height={320}
                  priority
                  className="h-40 w-40 rounded-full object-cover ring-4 ring-sky-400/70 ring-offset-4 ring-offset-slate-900 sm:h-56 sm:w-56 lg:h-72 lg:w-72 dark:ring-offset-[#0b1220]"
                />
                <span className="absolute bottom-3 right-3 flex items-center gap-1.5 rounded-full bg-slate-950/90 px-3 py-1 text-xs font-semibold text-emerald-300 ring-1 ring-emerald-400/40 sm:bottom-6 sm:right-6">
                  <span className="h-2 w-2 rounded-full bg-emerald-400" /> Available
                </span>
              </div>
            </div>
          </div>
          <div className="h-1.5 bg-sky-400" />
        </section>

        {/* Proof strip */}
        <section className="border-b border-slate-200 bg-slate-50 dark:border-slate-800 dark:bg-slate-900/50">
          <dl className={`${wrap} grid grid-cols-2 gap-6 py-8 lg:grid-cols-4`}>
            {stats.map((s) => (
              <div key={s.label}>
                <dt className="sr-only">{s.label}</dt>
                <dd className="text-3xl font-bold tracking-tight sm:text-4xl">{s.value}</dd>
                <dd className="mt-1 text-sm text-slate-600 dark:text-slate-400">{s.label}</dd>
              </div>
            ))}
          </dl>
        </section>

        {/* Services */}
        <section id="services" className="scroll-mt-16 py-16 sm:py-24">
          <div className={wrap}>
            <SectionTitle
              kicker="Services"
              title="Four services, one connected system"
              intro={site.headline}
            />
            <div className="mt-12 grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
              {services.map((s) => (
                <div
                  key={s.title}
                  className="group relative flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md dark:border-slate-800 dark:bg-slate-900"
                >
                  <span className={`absolute inset-x-0 top-0 h-1 ${accent[s.accent].bar}`} />
                  <h3 className="text-lg font-semibold">{s.title}</h3>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-slate-600 dark:text-slate-400">{s.pitch}</p>
                  <ul className="mt-5 space-y-2 text-sm">
                    {s.examples.map((e) => (
                      <li key={e} className="flex gap-2">
                        <span className={accent[s.accent].text}>✓</span>
                        <span className="text-slate-700 dark:text-slate-300">{e}</span>
                      </li>
                    ))}
                  </ul>
                  <a href={`#${s.caseId}`} className={`mt-6 text-sm font-semibold hover:underline ${accent[s.accent].text}`}>
                    See the proof →
                  </a>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Case studies */}
        <section id="work" className="scroll-mt-16 bg-slate-50 py-16 sm:py-24 dark:bg-slate-900/40">
          <div className={wrap}>
            <SectionTitle
              kicker="Case studies"
              title="Real results from a working system"
              intro="All four come from ServiceDesk, a working demo for a fictional coaching business. Every number comes from the live demo or its tests."
            />
            <div className="mt-14 space-y-12 lg:space-y-20">
              {caseStudies.map((c, i) => {
                const a = accentFor(c.id);
                return (
                  <article
                    key={c.id}
                    id={c.id}
                    className="grid scroll-mt-24 items-center gap-8 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8 lg:grid-cols-2 lg:gap-12 lg:p-10 dark:border-slate-800 dark:bg-slate-900"
                  >
                    <div className={i % 2 === 1 ? "lg:order-2" : ""}>
                      <span className={`inline-block rounded-full px-3 py-1 text-xs font-semibold ${a.soft}`}>
                        {c.service}
                      </span>
                      <h3 className="mt-4 text-2xl font-bold tracking-tight sm:text-3xl">{c.title}</h3>
                      <p className="mt-4 text-slate-600 dark:text-slate-400">
                        <span className="font-semibold text-slate-900 dark:text-slate-100">Problem:</span> {c.problem}
                      </p>
                      <div className="mt-8 grid grid-cols-3 gap-2 sm:gap-4">
                        {c.results.map((r) => (
                          <div
                            key={r.label}
                            className="rounded-xl bg-slate-50 p-2.5 sm:p-4 dark:bg-slate-800/60"
                          >
                            <p className={`text-lg font-bold leading-tight sm:text-2xl ${a.text}`}>{r.value}</p>
                            <p className="mt-1 text-[11px] leading-snug text-slate-600 sm:text-xs dark:text-slate-400">{r.label}</p>
                          </div>
                        ))}
                      </div>
                      <ul className="mt-6 flex flex-wrap gap-2">
                        {c.stack.map((t) => (
                          <li
                            key={t}
                            className="rounded-md border border-slate-200 px-2.5 py-1 text-xs text-slate-700 dark:border-slate-700 dark:text-slate-300"
                          >
                            {t}
                          </li>
                        ))}
                      </ul>
                      <a href={c.link} {...newTab} className={`mt-6 inline-block text-sm font-semibold hover:underline ${a.text}`}>
                        Read the full case study on GitHub →
                      </a>
                      {(c.loomId || c.moreVideos) && (
                        <p className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-sm text-slate-600 dark:text-slate-400">
                          {c.moreVideos?.map((v) => (
                            <a key={v.youtubeId} href={`https://youtu.be/${v.youtubeId}`} {...newTab} className="hover:underline">
                              ▶ {v.label}
                            </a>
                          ))}
                          {c.loomId && (
                            <a href={`https://www.loom.com/share/${c.loomId}`} {...newTab} className="hover:underline">
                              ▶ Live demo recording (Loom)
                            </a>
                          )}
                        </p>
                      )}
                    </div>
                    <div className={i % 2 === 1 ? "lg:order-1" : ""}>
                      {c.youtubeId ? (
                        <VideoPlayer youtubeId={c.youtubeId} title={c.title} thumbnail={c.videoThumb} minutes={c.videoMinutes} />
                      ) : c.image ? (
                        <Image
                          src={c.image.src}
                          alt={c.image.alt}
                          width={c.image.width}
                          height={c.image.height}
                          sizes="(min-width: 1024px) 600px, 100vw"
                          className="rounded-xl border border-slate-200 dark:border-slate-700"
                        />
                      ) : null}
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* Architecture */}
        <section id="architecture" className="scroll-mt-16 py-16 sm:py-24">
          <div className={wrap}>
            <SectionTitle
              kicker="Architecture"
              title="How the pieces connect"
              intro="One enquiry passes through all four services: n8n receives it, the .NET API stores it, AI triages it, and Razorpay confirms the payment."
            />
            <div className="mt-10 overflow-x-auto rounded-2xl border border-slate-200 bg-white p-4 sm:p-6 dark:border-slate-700">
              <Image
                src="/architecture.svg"
                alt="Website form to n8n, n8n to the ServiceDesk API, the API to PostgreSQL, AI triage and Razorpay webhooks; n8n sends email and Telegram alerts and updates a Google Sheets CRM"
                width={960}
                height={400}
                unoptimized
                className="mx-auto w-full min-w-[720px] max-w-5xl"
              />
            </div>
            <p className="mt-5 text-sm text-slate-600 dark:text-slate-400">
              <a href={site.repo} {...newTab} className="font-semibold text-sky-600 hover:underline dark:text-sky-400">
                Code on GitHub
              </a>
              {" · "}
              <a href={site.apiDocs} {...newTab} className="font-semibold text-sky-600 hover:underline dark:text-sky-400">
                Live API docs
              </a>
              {" (free plan: the first load can take up to a minute)"}
              {" · "}
              <a href={`https://youtu.be/${site.walkthrough.youtubeId}`} {...newTab} className="font-semibold text-sky-600 hover:underline dark:text-sky-400">
                Full walkthrough video ({site.walkthrough.minutes} min)
              </a>
            </p>
          </div>
        </section>

        {/* Experience + how I work */}
        <section id="experience" className="scroll-mt-16 bg-slate-50 py-16 sm:py-24 dark:bg-slate-900/40">
          <div className={wrap}>
            <SectionTitle
              kicker="Experience"
              title="25 years of business software"
              intro="The demo above is new; the experience behind it is not."
            />
            <div className="mt-12 grid gap-6 md:grid-cols-3">
              {site.experience.map((e) => (
                <div
                  key={e.title}
                  className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900"
                >
                  <h3 className="font-semibold">{e.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">{e.text}</p>
                </div>
              ))}
            </div>
            <p className="mt-6 text-sm text-slate-600 dark:text-slate-400">
              {site.credentials}
              {" · "}
              <a href={site.linkedin} {...newTab} className="font-semibold text-sky-600 hover:underline dark:text-sky-400">
                Full history on LinkedIn →
              </a>
            </p>

            <div className="mt-16 grid gap-10 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
              <div>
                <h3 className="text-2xl font-bold tracking-tight">How I work</h3>
                <div className="mt-6 space-y-6">
                  {site.principles.map((p, i) => (
                    <div key={p.title} className="flex gap-4">
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-sky-400 text-sm font-bold text-slate-950">
                        {i + 1}
                      </span>
                      <div>
                        <h4 className="font-semibold">{p.title}</h4>
                        <p className="mt-1 text-sm leading-relaxed text-slate-600 dark:text-slate-400">{p.text}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              <figure className="flex flex-col justify-center rounded-2xl bg-slate-900 p-8 text-white sm:p-10 dark:bg-slate-900 dark:ring-1 dark:ring-slate-800">
                <svg viewBox="0 0 24 24" className="h-8 w-8 fill-sky-400" aria-hidden="true">
                  <path d="M9.5 6C6.5 7.2 5 9.6 5 13v5h5v-5H7.5c0-2 1-3.4 3-4.3L9.5 6Zm9 0c-3 1.2-4.5 3.6-4.5 7v5h5v-5h-2.5c0-2 1-3.4 3-4.3L18.5 6Z" />
                </svg>
                <blockquote className="mt-4 text-lg leading-relaxed text-slate-100">
                  <p>{site.testimonial.quote}</p>
                </blockquote>
                <figcaption className="mt-6 text-sm text-slate-400">
                  <span className="font-semibold text-white">{site.testimonial.name}</span>
                  <span className="block">{site.testimonial.role}</span>
                  <a href={site.linkedin} {...newTab} className="mt-1 inline-block text-sky-400 hover:underline">
                    {site.testimonial.source}
                  </a>
                </figcaption>
              </figure>
            </div>
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="scroll-mt-16 py-16 sm:py-24">
          <div className={wrap}>
            <div className="relative overflow-hidden rounded-3xl bg-slate-900 px-6 py-12 text-white sm:px-12 sm:py-16 dark:ring-1 dark:ring-slate-800">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 opacity-50 [background-image:radial-gradient(circle_at_90%_10%,rgba(56,189,248,0.25),transparent_45%)]"
              />
              <div className="relative grid items-center gap-8 lg:grid-cols-[1fr_auto]">
                <div>
                  <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Got a process full of copy-paste?</h2>
                  <p className="mt-4 max-w-2xl text-lg text-slate-300">
                    Tell me what you do by hand today. In a free 20-minute call I&apos;ll tell you what can be
                    automated, roughly what it costs, and what I&apos;d leave alone.
                  </p>
                </div>
                <div className="flex flex-col gap-3 sm:flex-row lg:flex-col">
                  <a href={site.bookingUrl} {...newTab} className={`${btn} bg-sky-400 text-slate-950 hover:bg-sky-300`}>
                    Book a free call
                  </a>
                  <a href={`mailto:${site.email}`} className={`${btn} border border-slate-600 hover:bg-white/10`}>
                    {site.email}
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-slate-200 dark:border-slate-800">
        <div className={`${wrap} flex flex-col gap-3 py-8 text-sm text-slate-600 sm:flex-row sm:items-center sm:justify-between dark:text-slate-400`}>
          <div>
            <p>© 2026 {site.name}. Based in India, working with clients anywhere.</p>
            <p className="mt-1">Bright Path Coaching is a fictional business; all demo data is fake.</p>
          </div>
          <div className="flex gap-5 font-medium">
            <a href={site.linkedin} {...newTab} className="hover:text-slate-900 dark:hover:text-white">LinkedIn</a>
            <a href={site.github} {...newTab} className="hover:text-slate-900 dark:hover:text-white">GitHub</a>
            <a href={site.youtube} {...newTab} className="hover:text-slate-900 dark:hover:text-white">YouTube</a>
            <a href={`mailto:${site.email}`} className="hover:text-slate-900 dark:hover:text-white">Email</a>
          </div>
        </div>
      </footer>
    </>
  );
}
