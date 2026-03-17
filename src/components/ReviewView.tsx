"use client";

import { useState } from "react";
import { DayLog, Stats } from "@/lib/storage";
import { Project } from "@/lib/projects";
import { generateSummary } from "@/lib/summary";

interface Props {
  last7: DayLog[];
  s7: Stats;
  s28: Stats;
  activeProject: Project;
}

function statColor(val: number, good: number, ok: number): string {
  if (val >= good) return "text-green-500";
  if (val >= ok) return "text-yellow-500";
  return "text-red-500";
}

export default function ReviewView({ last7, s7, s28, activeProject }: Props) {
  const [copied, setCopied] = useState(false);

  const copySummary = async () => {
    const text = generateSummary(last7, s7, s28, activeProject);
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const ta = document.createElement("textarea");
      ta.value = text;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      document.body.removeChild(ta);
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 3000);
  };

  return (
    <div>
      <div className="text-xs font-semibold tracking-[0.08em] uppercase text-white/40 mb-2">
        Friday Review
      </div>
      <div className="text-[13px] text-white/25 mb-6 leading-relaxed">
        Generates a formatted summary of your week. Copy it and paste into Claude for your
        Friday review. Claude analyses it against your master plan.
      </div>

      {/* This Week Numbers */}
      <div className="bg-white/[0.03] border border-white/[0.08] rounded-xl p-5 mb-5">
        <div className="text-[11px] text-white/25 uppercase tracking-[0.1em] mb-4">This Week</div>
        <div className="grid grid-cols-2 gap-4">
          {[
            { label: "Days logged", value: s7.daysLogged, color: "text-white" },
            { label: "Win rate", value: `${s7.winRate}%`, color: statColor(s7.winRate, 65, 40) },
            { label: "Gym", value: `${s7.gymDays}/3`, color: statColor(s7.gymDays, 3, 2) },
            { label: "Meals", value: `${s7.mealDays}/5`, color: statColor(s7.mealDays, 4, 2) },
          ].map((item) => (
            <div key={item.label}>
              <div className="text-[11px] text-white/20">{item.label}</div>
              <div className={`text-xl font-semibold ${item.color}`}>{item.value}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Summary Includes */}
      <div className="bg-white/[0.03] border border-white/[0.08] rounded-xl p-5 mb-6">
        <div className="text-[11px] text-white/25 uppercase tracking-[0.1em] mb-3">
          Summary Includes
        </div>
        {[
          "Full scorecard with 4-week trends",
          "Every daily win and outcome",
          "Project progress notes",
          "Energy patterns (red/green)",
          "Auto pattern detection (perfectionism, health drift)",
          "Pre-built prompt for Claude review",
        ].map((item, i) => (
          <div
            key={i}
            className="text-[13px] text-white/45 leading-[1.7] pl-3 border-l-2 border-white/[0.08]"
          >
            {item}
          </div>
        ))}
      </div>

      {/* Copy Button */}
      <button
        onClick={copySummary}
        className={`w-full py-4 rounded-[10px] text-sm font-semibold transition-all ${
          copied ? "bg-green-500 text-white" : "bg-white text-black hover:bg-white/90"
        }`}
      >
        {copied ? "✓ Copied — Paste into Claude" : "Copy Weekly Summary for Claude"}
      </button>

      {last7.length < 3 && (
        <div className="mt-4 p-3.5 bg-yellow-500/[0.04] border border-yellow-500/[0.08] rounded-[10px] text-center">
          <div className="text-[13px] text-yellow-500">
            Log at least 3 days for a meaningful review.
          </div>
        </div>
      )}
    </div>
  );
}
