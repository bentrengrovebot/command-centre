export interface Project {
  id: number;
  name: string;
  deadline: string;
  status: "active" | "upcoming" | "parallel";
}

export const PROJECTS: Project[] = [
  { id: 1, name: "Phill Conversation & Operating Rhythm", deadline: "April 2026", status: "active" },
  { id: 2, name: "Office Move & Personal Operating System", deadline: "May 2026", status: "upcoming" },
  { id: 3, name: "Damages & Incident Workflow", deadline: "June 2026", status: "upcoming" },
  { id: 4, name: "TrengroveHub — Focused Build", deadline: "Sep 2026", status: "upcoming" },
  { id: 5, name: "Health System Lock-In", deadline: "Ongoing", status: "parallel" },
  { id: 6, name: "Coaching Business Foundation", deadline: "Q4 2026", status: "upcoming" },
];

export const RULES = [
  "If it's not in the calendar, it's not happening.",
  "3 wins per day. That's the job.",
  "Functionality first, polish second.",
  "The gym is not optional.",
  "5 PM means 5 PM.",
  "Follow the sequence. No skipping.",
  "\"Good enough\" defined BEFORE you start.",
  "2+ days on same detail = perfectionism trap.",
];
