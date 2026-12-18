import Nav from "./components/Nav";
import Reveal from "./components/Reveal";
import CountUp from "./components/CountUp";
import Projects from "./components/Projects";
import ContactForm from "./components/ContactForm";
import { achievements, experience, heroStats, impact, profile, skillGroups } from "./data";

function SectionHead({ num, tag, title, sub }: { num?: string; tag: string; title: string; sub?: string }) {
  return (
    <Reveal className="mb-12">
      <div className="mb-4 flex items-center gap-3">
        <span className="inline-flex items-center gap-2 rounded-full border border-accent/30 bg-accent/10 py-1 pl-1 pr-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-accent">
          {num ? (
            <span className="flex h-6 min-w-6 items-center justify-center rounded-full bg-gradient-to-br from-accent to-accent-2 px-1.5 text-[11px] font-bold tracking-normal text-bg">
              {num}
            </span>
          ) : (
            <span className="ml-2 h-1.5 w-1.5 rounded-full bg-accent" />
          )}
          {tag}
        </span>
        <span className="h-px w-16 bg-gradient-to-r from-accent/60 to-transparent" />
      </div>
      <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">{title}</h2>
      {sub && <p className="mt-3 max-w-2xl text-muted">{sub}</p>}
    </Reveal>
  );
}

const socials = [
  { label: "Email", handle: profile.email, href: `mailto:${profile.email}`, icon: "✉️" },
  { label: "LinkedIn", handle: profile.linkedinHandle, href: profile.linkedin, icon: "💼" },
  { label: "GitHub", handle: profile.githubHandle, href: profile.github, icon: "🐙" },
  { label: "Resume", handle: "View on Google Drive", href: profile.resume, icon: "📄" },
];

export default function Home() {
  return (
    <>
      <Nav />
      <main id="top">
        {/* ───────── Hero ───────── */}
        <section className="relative flex min-h-screen items-center overflow-hidden pt-16">
          <div className="grid-bg absolute inset-0" />
          <div className="glow -left-32 top-20 h-96 w-96 bg-accent" />
          <div className="glow -right-24 bottom-10 h-[28rem] w-[28rem] bg-accent-2" />

          <div className="relative mx-auto grid w-full max-w-6xl items-center gap-12 px-5 py-20 lg:grid-cols-[1.4fr_1fr]">
            <div>
              <Reveal>
                <span className="mb-6 inline-flex items-center gap-2 rounded-full border border-line bg-card/70 px-3 py-1 text-xs text-muted">
                  <span className="pulse-dot h-2 w-2 rounded-full bg-green-400" />
                  Open to senior engineering roles
                </span>
              </Reveal>
              <Reveal delay={80}>
                <p className="mb-3 text-lg font-semibold text-accent">Hi, I&apos;m {profile.name.split(" ")[0]} 👋</p>
                <h1 className="text-4xl font-extrabold leading-[1.1] tracking-tight sm:text-6xl">
                  I engineer <span className="gradient-text whitespace-nowrap">AI-powered</span> products,
                  <br className="hidden sm:block" /> from data pipeline to app.
                </h1>
              </Reveal>
              <Reveal delay={160}>
                <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted">{profile.tagline}</p>
              </Reveal>
              <Reveal delay={240}>
                <div className="mt-8 flex flex-wrap gap-3">
                  <a
                    href="#projects"
                    className="rounded-full bg-gradient-to-r from-accent to-accent-2 px-6 py-3 font-semibold text-bg shadow-lg shadow-accent/20 transition hover:opacity-90"
                  >
                    See my work →
                  </a>
                  <a
                    href="#contact"
                    className="rounded-full border border-line px-6 py-3 font-semibold transition hover:border-accent"
                  >
                    Let&apos;s talk
                  </a>
                </div>
              </Reveal>
            </div>

            {/* Code card */}
            <Reveal delay={200} className="hidden lg:block">
              <div className="float card overflow-hidden p-0 hover:translate-y-0">
                <div className="flex items-center gap-1.5 border-b border-line px-4 py-3">
                  <span className="h-3 w-3 rounded-full bg-red-400/80" />
                  <span className="h-3 w-3 rounded-full bg-yellow-400/80" />
                  <span className="h-3 w-3 rounded-full bg-green-400/80" />
                  <span className="ml-3 font-mono text-xs text-muted">palak.ts</span>
                </div>
                <pre className="overflow-x-auto p-5 font-mono text-[13px] leading-6">
                  <code>
                    <span className="text-accent-2">const</span> <span className="text-fg">palak</span> = {"{"}
                    {"\n"}  role: <span className="text-green-300">&quot;{profile.title}&quot;</span>,
                    {"\n"}  focus: [<span className="text-green-300">&quot;Full Stack&quot;</span>, <span className="text-green-300">&quot;AI&quot;</span>],
                    {"\n"}  stack: [<span className="text-green-300">&quot;TS&quot;</span>, <span className="text-green-300">&quot;Python&quot;</span>, <span className="text-green-300">&quot;AWS&quot;</span>],
                    {"\n"}  vectors: <span className="text-accent">375_921</span>,
                    {"\n"}  leads: <span className="text-accent">3</span>,
                    {"\n"}  location: <span className="text-green-300">&quot;{profile.location}&quot;</span>,
                    {"\n"}{"}"};
                  </code>
                </pre>
              </div>
            </Reveal>

            <Reveal delay={320} className="lg:col-span-2">
              <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
                {heroStats.map((s) => (
                  <div key={s.label} className="rounded-2xl border border-line bg-card/60 p-5 backdrop-blur">
                    <div className="gradient-text text-3xl font-extrabold">
                      <CountUp value={s.value} suffix={s.suffix} decimals={s.decimals ?? 0} />
                    </div>
                    <div className="mt-1 text-sm text-muted">{s.label}</div>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>

          <a
            href="#about"
            className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.3em] text-muted sm:flex"
          >
            scroll
            <span className="h-8 w-px bg-gradient-to-b from-accent to-transparent" />
          </a>
        </section>

        {/* ───────── About ───────── */}
        <section id="about" className="mx-auto max-w-6xl px-5 py-24">
          <SectionHead num="01" tag="About me" title="Engineer, team lead, problem solver" />
          <div className="grid items-start gap-10 md:grid-cols-[280px_1fr]">
            <Reveal>
              <div className="card p-6 text-center hover:translate-y-0">
                <div className="mx-auto mb-5 flex h-36 w-36 items-center justify-center rounded-full bg-gradient-to-br from-accent to-accent-2 p-1">
                  <div className="flex h-full w-full items-center justify-center rounded-full bg-bg text-5xl font-extrabold">
                    <span className="gradient-text">{profile.initials}</span>
                  </div>
                </div>
                <h3 className="text-xl font-bold">{profile.name}</h3>
                <p className="mt-1 text-sm text-muted">{profile.title}</p>
                <p className="mt-3 text-xs text-muted">{profile.focus.join(" · ")}</p>
                <p className="mt-3 text-sm">📍 {profile.location}</p>
              </div>
            </Reveal>
            <Reveal delay={120}>
              <div className="space-y-4 text-lg leading-relaxed text-muted">
                {profile.about.map((p) => (
                  <p key={p.slice(0, 20)}>{p}</p>
                ))}
              </div>
              <div className="mt-6 flex flex-wrap gap-2">
                {profile.keywords.map((k) => (
                  <span key={k} className="chip text-sm">
                    {k}
                  </span>
                ))}
              </div>
            </Reveal>
          </div>
        </section>

        {/* ───────── Experience ───────── */}
        <section id="experience" className="bg-bg-soft/60 py-24">
          <div className="mx-auto max-w-6xl px-5">
            <SectionHead num="02" tag="Experience" title="Where I've worked" sub="Recent roles first: AI and data systems, field mobile apps, and streaming at scale." />
            <ol className="relative space-y-10 border-l border-line pl-8 sm:pl-10">
              {experience.map((job, i) => (
                <li key={job.company} className="relative">
                  <span className="absolute -left-[41px] top-2 h-4 w-4 rounded-full border-4 border-bg bg-gradient-to-br from-accent to-accent-2 sm:-left-[49px]" />
                  <Reveal delay={i * 80}>
                    <div className="card p-6 sm:p-7 hover:translate-y-0">
                      <div className="flex flex-wrap items-start justify-between gap-2">
                        <div>
                          <h3 className="text-xl font-bold">{job.role}</h3>
                          <p className="text-accent">
                            {job.company}
                            {job.place && <span className="text-muted"> · {job.place}</span>}
                          </p>
                        </div>
                        <span className="rounded-full border border-line bg-bg-soft px-3 py-1 text-xs font-medium text-muted">{job.period}</span>
                      </div>
                      {job.context && <p className="mt-3 text-sm italic text-muted">{job.context}</p>}
                      <ul className="mt-4 space-y-2.5">
                        {job.points.map((pt) => (
                          <li key={pt.slice(0, 30)} className="flex gap-3 text-[15px] leading-relaxed text-muted">
                            <span className="mt-0.5 text-accent">▹</span>
                            <span>{pt}</span>
                          </li>
                        ))}
                      </ul>
                      <div className="mt-5 flex flex-wrap gap-1.5">
                        {job.stack.map((s) => (
                          <span key={s} className="chip">
                            {s}
                          </span>
                        ))}
                      </div>
                    </div>
                  </Reveal>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* ───────── Projects ───────── */}
        <section id="projects" className="mx-auto max-w-6xl px-5 py-24">
          <SectionHead num="03" tag="Projects" title="Selected work" sub="Production systems I built, with the problem, the approach and the measured result." />
          <Projects />
        </section>

        {/* ───────── Skills ───────── */}
        <section id="skills" className="bg-bg-soft/60 py-24">
          <div className="mx-auto max-w-6xl px-5">
            <SectionHead num="04" tag="Skills" title="Tech stack" />
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {skillGroups.map((g, i) => (
                <Reveal key={g.title} delay={(i % 4) * 70}>
                  <div className="card h-full p-6">
                    <div className="mb-3 text-3xl">{g.icon}</div>
                    <h3 className="mb-4 font-bold">{g.title}</h3>
                    <div className="flex flex-wrap gap-1.5">
                      {g.items.map((s) => (
                        <span key={s} className="chip">
                          {s}
                        </span>
                      ))}
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* ───────── Impact ───────── */}
        <section id="impact" className="mx-auto max-w-6xl px-5 py-24">
          <SectionHead num="05" tag="Impact" title="Results in numbers" />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {impact.map((m, i) => (
              <Reveal key={m.label} delay={(i % 3) * 80}>
                <div className="card h-full p-7">
                  <div className="gradient-text text-5xl font-extrabold">
                    <CountUp value={m.value} suffix={m.suffix} />
                  </div>
                  <div className="mt-2 font-semibold">{m.label}</div>
                  <p className="mt-1 text-sm text-muted">{m.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>

          <div className="mt-20">
            <SectionHead tag="Beyond code" title="Education & achievements" />
            <div className="grid gap-5 md:grid-cols-3">
              {achievements.map((a, i) => (
                <Reveal key={a.title} delay={i * 80}>
                  <div className="card h-full p-6">
                    <div className="mb-3 flex items-center justify-between">
                      <span className="text-3xl">{a.icon}</span>
                      <span className="rounded-full bg-accent-2/10 px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wider text-accent-2">{a.tag}</span>
                    </div>
                    <h3 className="font-bold">{a.title}</h3>
                    <p className="mt-1 text-sm text-muted">{a.desc}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* ───────── Contact ───────── */}
        <section id="contact" className="relative overflow-hidden bg-bg-soft/60 py-24">
          <div className="glow -right-40 top-10 h-96 w-96 bg-accent-2" />
          <div className="relative mx-auto max-w-6xl px-5">
            <SectionHead
              num="06"
              tag="Contact"
              title="Let's build something together"
              sub="Hiring for a senior full-stack, backend or AI role, or have a project in mind? I'd love to hear from you."
            />
            <div className="grid gap-8 md:grid-cols-[1fr_1.3fr]">
              <Reveal>
                <div className="space-y-3">
                  {socials.map((s) => (
                    <a
                      key={s.label}
                      href={s.href}
                      target={s.href.startsWith("http") || s.href.endsWith(".pdf") ? "_blank" : undefined}
                      rel="noopener noreferrer"
                      className="card flex items-center gap-4 p-4"
                    >
                      <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-bg-soft text-xl">{s.icon}</span>
                      <span>
                        <span className="block text-xs text-muted">{s.label}</span>
                        <span className="block break-all font-medium">{s.handle}</span>
                      </span>
                      <span className="ml-auto text-muted">↗</span>
                    </a>
                  ))}
                </div>
              </Reveal>
              <Reveal delay={120}>
                <ContactForm />
              </Reveal>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-line py-8">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-5 text-sm text-muted sm:flex-row">
          <p>
            © {2026} {profile.name}. Built with Next.js & Tailwind CSS.
          </p>
          <div className="flex gap-5">
            <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-fg">LinkedIn</a>
            <a href={profile.github} target="_blank" rel="noopener noreferrer" className="hover:text-fg">GitHub</a>
            <a href={`mailto:${profile.email}`} className="hover:text-fg">Email</a>
          </div>
        </div>
      </footer>
    </>
  );
}
