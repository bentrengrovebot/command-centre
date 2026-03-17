import { DayLog, Stats } from "./storage";
import { Project } from "./projects";

export function generateSummary(
  last7: DayLog[],
  s7: Stats,
  s28: Stats,
  activeProject: Project
): string {
  const sorted = [...last7].sort((a, b) => a.date.localeCompare(b.date));

  const winDetails = sorted
    .map((d) => {
      const day = new Date(d.date + "T12:00:00").toLocaleDateString("en-NZ", {
        weekday: "short",
        day: "numeric",
        month: "short",
      });
      const wins = d.wins
        .map((w, i) => (w.trim() ? `${d.winsHit[i] ? "✅" : "❌"} ${w}` : null))
        .filter(Boolean);
      return `${day}:\n${wins.length > 0 ? wins.join("\n") : "  (no wins logged)"}${d.gym ? "\n🏋️ Gym ✓" : ""}${d.meals ? "\n🍽️ Meals ✓" : ""}`;
    })
    .join("\n\n");

  const reds = last7
    .filter((d) => d.red?.trim())
    .map((d) => `- ${d.red}`)
    .join("\n");
  const greens = last7
    .filter((d) => d.green?.trim())
    .map((d) => `- ${d.green}`)
    .join("\n");
  const changes = last7
    .filter((d) => d.changeTomorrow?.trim())
    .map((d) => `- ${d.changeTomorrow}`)
    .join("\n");
  const pNotes = last7
    .filter((d) => d.projectNote?.trim())
    .map((d) => `- ${d.projectNote}`)
    .join("\n");

  const patterns: string[] = [];
  if (s7.gymDays < 2)
    patterns.push(`⚠️ GYM BELOW TARGET — trained ${s7.gymDays}/3 days. Passion-displaces-health pattern.`);
  if (s7.mealDays < 3)
    patterns.push(`⚠️ MEAL PLANNING SLIPPING — ${s7.mealDays}/5 workdays.`);
  if (s7.winRate < 50 && s7.totalWinsSet > 3)
    patterns.push(`⚠️ WIN RATE CRITICALLY LOW at ${s7.winRate}%.`);
  else if (s7.winRate < 65 && s7.totalWinsSet > 3)
    patterns.push(`⚡ WIN RATE BELOW 65% TARGET at ${s7.winRate}%.`);

  const allWins = last7.flatMap((d) =>
    d.wins.filter((w) => w.trim()).map((w) => w.toLowerCase().trim())
  );
  const wc: Record<string, number> = {};
  allWins.forEach((w) => {
    wc[w] = (wc[w] || 0) + 1;
  });
  const rep = Object.entries(wc)
    .filter(([, c]) => c >= 3)
    .map(([w]) => w);
  if (rep.length > 0)
    patterns.push(`⚠️ PERFECTIONISM TRAP — same win 3+ days: "${rep[0]}"`);

  const endDate = new Date().toLocaleDateString("en-NZ", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  return `WEEKLY REVIEW — Week ending ${endDate}

SCORECARD
- Days logged: ${s7.daysLogged}
- Win rate: ${s7.winRate}% (${s7.totalWinsHit}/${s7.totalWinsSet})
- Gym sessions: ${s7.gymDays}/3
- Planned meals: ${s7.mealDays}/5
- 4-week trailing win rate: ${s28.winRate}%
- 4-week trailing gym: ${s28.gymDays} sessions

CURRENT PROJECT: ${activeProject.name}
Target: ${activeProject.deadline}
${pNotes ? "Notes:\n" + pNotes : "(no project notes)"}

DAILY DETAIL
${winDetails || "(no days logged)"}

ENERGY PATTERNS
Drained (red):
${reds || "(nothing logged)"}

Energised (green):
${greens || "(nothing logged)"}

Changes noted:
${changes || "(nothing logged)"}

${patterns.length > 0 ? "PATTERNS & FLAGS\n" + patterns.join("\n") : "No major flags."}

---
Please review this against my master plan and give me:
1. Honest assessment of my week
2. Am I on track for current project timeline?
3. Patterns I should address
4. My ONE focus next week
5. Trajectory check — at this pace, on track for the 5-year vision or drifting?`;
}
