export type MilestoneStatus = "completed" | "in-progress" | "upcoming";

export interface TimelineMilestone {
  readonly step: string;
  readonly date: string;
  readonly title: string;
  readonly status: MilestoneStatus;
}

export const TIMELINE_MILESTONES = [
  {
    step: "01",
    date: "Apr to Aug 2026",
    title: "Background study, literature review, problem formulation, and methodology refinement",
    status: "completed",
  },
  {
    step: "02",
    date: "10 Sep 2026",
    title: "Milestone: Proposal evaluation",
    status: "completed",
  },
  {
    step: "03",
    date: "Sep 2026 to Jan 2027",
    title:
      "Design and implementation: C++17 inference engine, passive Reed Solomon DHT layer, churn handling, fair scheduling, and module integration",
    status: "in-progress",
  },
  {
    step: "04",
    date: "Dec 2026",
    title: "Milestone: Survey paper",
    status: "upcoming",
  },
  {
    step: "05",
    date: "Jan to Feb 2027",
    title: "Testing, functional validation, performance evaluation, and comparative benchmarking",
    status: "upcoming",
  },
  {
    step: "06",
    date: "Mar 2027",
    title: "Milestones: FYP showcase and poster presentations",
    status: "upcoming",
  },
  {
    step: "07",
    date: "Apr to May 2027",
    title: "Final report compilation, draft submission, and final evaluation",
    status: "upcoming",
  },
] as const satisfies readonly TimelineMilestone[];

export const PROJECT_CONCLUSION =
  "By combining pipeline parallelism across volunteer GPUs with Reed Solomon error coded activation caching and query aware Key Value streaming, OpenGP improves batch inference throughput, reliability, and resource utilization under dynamic volunteer churn.";
