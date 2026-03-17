"use client";

import { DayLog } from "@/lib/storage";
import { Project } from "@/lib/projects";

interface Props {
  today: DayLog;
  activeProject: Project;
  saved: boolean;
  onUpdate: (data: DayLog) => void;
  onCommit: () => void;
}

export default function TodayView({ today, activeProject, saved, onUpdate, onCommit }: Props) {
  const updateWin = (i: number, val: string) => {
    const wins = [...today.wins];
    wins[i] = val;
    onUpdate({ ...today, wins });
  };

  const toggleWinHit = (i: number) => {
    const winsHit = [...today.winsHit];
    winsHit[i] = !winsHit[i];
    onUpdate({ ...today, winsHit });
  };

  return (
    <div>
      {/* Current Project Banner */}
      <div className="rounded-xl border border-white/[0.08] bg-white/[0.03] px-5 py-4 mb-6">
        <div className="text-[10px] font-medium tracking-[0.12em] uppercase text-white/30 mb-1.5">
          Current Project
        </div>
        <div className="text-[15px] font-medium text-white">{activeProject.name}</div>
        <div className="text-xs text-white/30 mt-1">Target: {activeProject.deadline}</div>
      </div>

      {/* 3 Wins */}
      <div className="mb-7">
        <div className="text-xs font-semibold tracking-[0.08em] uppercase text-white/40 mb-3">
          Today&apos;s 3 Wins
        </div>
        {today.wins.map((w, i) => (
          <div key={i} className="flex items-center gap-2.5 mb-2.5">
            <button
              onClick={() => toggleWinHit(i)}
              className={`w-7 h-7 rounded-lg flex-shrink-0 flex items-center justify-center text-sm font-bold transition-all ${
                today.winsHit[i]
                  ? "bg-green-500 text-white border-0"
                  : "bg-transparent border-[1.5px] border-white/[0.12] text-transparent"
              }`}
            >
              ✓
            </button>
            <input
              value={w}
              onChange={(e) => updateWin(i, e.target.value)}
              placeholder={`Win ${i + 1}${i === 0 ? " (hardest — do first)" : ""}`}
              className="w-full bg-white/[0.04] border border-white/[0.08] rounded-lg px-3.5 py-2.5 text-sm text-white/90 placeholder:text-white/20 outline-none focus:border-white/20 transition-colors"
            />
          </div>
        ))}
      </div>

      {/* Health Toggles */}
      <div className="mb-7">
        <div className="text-xs font-semibold tracking-[0.08em] uppercase text-white/40 mb-3">
          Health
        </div>
        <div className="flex gap-3">
          {(["gym", "meals"] as const).map((k) => (
            <button
              key={k}
              onClick={() => onUpdate({ ...today, [k]: !today[k] })}
              className={`flex-1 py-3 px-4 rounded-[10px] text-[13px] font-medium transition-all ${
                today[k]
                  ? "border-[1.5px] border-green-500 bg-green-500/[0.08] text-green-500"
                  : "border-[1.5px] border-white/[0.08] bg-white/[0.03] text-white/30"
              }`}
            >
              {today[k] ? "✓ " : ""}
              {k === "gym" ? "Gym" : "Planned Meals"}
            </button>
          ))}
        </div>
      </div>

      {/* Project Progress */}
      <div className="mb-7">
        <div className="text-xs font-semibold tracking-[0.08em] uppercase text-white/40 mb-3">
          Project Progress
        </div>
        <input
          value={today.projectNote}
          onChange={(e) => onUpdate({ ...today, projectNote: e.target.value })}
          placeholder="What did you advance on the current project?"
          className="w-full bg-white/[0.04] border border-white/[0.08] rounded-lg px-3.5 py-2.5 text-sm text-white/90 placeholder:text-white/20 outline-none focus:border-white/20 transition-colors"
        />
      </div>

      {/* End of Day */}
      <div className="mb-7">
        <div className="text-xs font-semibold tracking-[0.08em] uppercase text-white/40 mb-3">
          End of Day
        </div>
        {(
          [
            ["red", "What drained me today?"],
            ["green", "What energised me today?"],
            ["changeTomorrow", "One thing to change tomorrow"],
          ] as const
        ).map(([k, p]) => (
          <div key={k} className="mb-2.5">
            <input
              value={today[k]}
              onChange={(e) => onUpdate({ ...today, [k]: e.target.value })}
              placeholder={p}
              className="w-full bg-white/[0.04] border border-white/[0.08] rounded-lg px-3.5 py-2.5 text-sm text-white/90 placeholder:text-white/20 outline-none focus:border-white/20 transition-colors"
            />
          </div>
        ))}
      </div>

      {/* Save Button */}
      <button
        onClick={onCommit}
        className={`w-full py-3.5 rounded-[10px] text-sm font-semibold transition-all ${
          saved
            ? "bg-green-500 text-white"
            : "bg-white text-black hover:bg-white/90"
        }`}
      >
        {saved ? "✓ Saved" : "Save Today's Log"}
      </button>
    </div>
  );
}
