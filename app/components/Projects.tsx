"use client";

import { useState } from "react";
import { projects, type ProjectCategory } from "../data";
import Reveal from "./Reveal";

const filters: ("All" | ProjectCategory)[] = ["All", "AI", "Data", "Backend", "Mobile", "Frontend"];

export default function Projects() {
  const [filter, setFilter] = useState<(typeof filters)[number]>("All");
  const shown = filter === "All" ? projects : projects.filter((p) => p.categories.includes(filter));

  return (
    <>
      <div className="mb-10 flex flex-wrap gap-2" role="tablist" aria-label="Filter projects">
        {filters.map((f) => (
          <button
            key={f}
            type="button"
            role="tab"
            aria-selected={filter === f}
            onClick={() => setFilter(f)}
            className={`rounded-full border px-4 py-1.5 text-sm transition-colors ${
              filter === f
                ? "border-transparent bg-gradient-to-r from-accent to-accent-2 font-semibold text-bg"
                : "border-line text-muted hover:border-accent hover:text-fg"
            }`}
          >
            {f}
          </button>
        ))}
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {shown.map((p, i) => (
          <Reveal key={p.title} delay={(i % 2) * 100}>
            <article className="card flex h-full flex-col p-6 sm:p-7">
              <div className="mb-4 flex items-start justify-between gap-4">
                <div className="flex items-center gap-3">
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-bg-soft text-2xl">
                    {p.icon}
                  </span>
                  <div>
                    <h3 className="text-lg font-bold leading-tight">{p.title}</h3>
                    <p className="text-sm text-muted">{p.org}</p>
                  </div>
                </div>
                <div className="flex flex-wrap justify-end gap-1">
                  {p.categories.map((c) => (
                    <span key={c} className="rounded-full bg-accent/10 px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wider text-accent">
                      {c}
                    </span>
                  ))}
                </div>
              </div>

              <dl className="space-y-3 text-sm leading-relaxed">
                {(
                  [
                    ["Problem", p.problem],
                    ["Solution", p.solution],
                    ["Impact", p.impact],
                  ] as const
                ).map(([k, v]) => (
                  <div key={k}>
                    <dt className="mb-0.5 text-xs font-bold uppercase tracking-[0.15em] text-accent-2">{k}</dt>
                    <dd className="text-muted">{v}</dd>
                  </div>
                ))}
              </dl>

              <div className="my-6 grid grid-cols-3 gap-2 rounded-xl border border-line bg-bg-soft p-3">
                {p.metrics.map((m) => (
                  <div key={m.label} className="text-center">
                    <div className="gradient-text text-lg font-extrabold sm:text-xl">{m.value}</div>
                    <div className="text-[11px] leading-tight text-muted">{m.label}</div>
                  </div>
                ))}
              </div>

              <div className="mt-auto flex flex-wrap gap-1.5">
                {p.stack.map((s) => (
                  <span key={s} className="chip">
                    {s}
                  </span>
                ))}
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </>
  );
}
