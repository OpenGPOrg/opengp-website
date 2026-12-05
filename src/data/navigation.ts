export interface NavItem {
  readonly label: string;
  readonly href: `#${string}`;
  readonly id: string;
}

export const NAV_ITEMS = [
  { label: "Motivation", href: "#motivation", id: "motivation" },
  { label: "Progress", href: "#progress", id: "progress" },
  { label: "Architecture", href: "#architecture", id: "architecture" },
  { label: "Related work", href: "#related-work", id: "related-work" },
  { label: "Experiment", href: "#experiment", id: "experiment" },
  { label: "Timeline", href: "#timeline", id: "timeline" },
  { label: "Team", href: "#team", id: "team" },
] as const satisfies readonly NavItem[];

export interface ProofItem {
  readonly label: string;
  readonly value: string;
}

export const HERO_PROOF_ITEMS = [
  { label: "Execution Engine", value: "Native C++17 Tensor Core Engine" },
  { label: "Fault Tolerance", value: "Reed-Solomon (4, 2) + Kademlia DHT" },
  { label: "Target Workload", value: "Distributed Batch LLM Inference" },
  { label: "Research Supervision", value: "Dr. Adeesha Wijayasiri" },
] as const satisfies readonly ProofItem[];
