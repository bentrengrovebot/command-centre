"use client";

import { PROJECTS, RULES } from "@/lib/projects";

export default function ProjectsView() {
  return (
    <div>
      <div className="text-xs font-semibold tracking-[0.08em] uppercase text-white/40 mb-5">
        2026 Project Sequence
      </div>
      <div className="text-[11px] text-white/25 mb-5">Follow the sequence. No skipping ahead.</div>

      {PROJECTS.map((p, i) => (
        <div
          key={p.id}
          className={`flex items-start gap-3.5 py-4 ${
            i < PROJECTS.length - 1 ? "border-b border-white/[0.04]" : ""
          }`}
        >
          <div
            className={`w-8 h-8 rounded-lg flex-shrink-0 flex items-center justify-center text-[13px] font-bold ${
              p.status === "active"
                ? "bg-white text-black"
                : p.status === "parallel"
                  ? "bg-green-500/10 text-green-500 border border-white/[0.08]"
                  : "bg-white/[0.04] text-white/20 border border-white/[0.08]"
            }`}
          >
            {p.id}
          </div>
          <div>
            <div
              className={`text-sm font-medium ${
                p.status === "active"
                  ? "text-white"
                  : p.status === "parallel"
                    ? "text-green-500"
                    : "text-white/30"
              }`}
            >
              {p.name}
            </div>
            <div className="text-[11px] text-white/20 mt-0.5">
              {p.deadline} ·{" "}
              {p.status === "active"
                ? "▸ In progress"
                : p.status === "parallel"
                  ? "↻ Parallel"
                  : "Queued"}
            </div>
          </div>
        </div>
      ))}

      {/* The Rules */}
      <div className="mt-8 p-5 bg-white/[0.03] border border-white/[0.08] rounded-xl">
        <div className="text-xs font-semibold tracking-[0.08em] uppercase text-white/40 mb-3.5">
          The Rules
        </div>
        {RULES.map((r, i) => (
          <div
            key={i}
            className="text-[13px] text-white/45 leading-[1.7] pl-3 border-l-2 border-white/[0.1] mb-1.5"
          >
            {r}
          </div>
        ))}
      </div>
    </div>
  );
}
