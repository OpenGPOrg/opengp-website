export const DELIVERABLES = [
  "Design and develop a peer to peer volunteer computing system for distributed LLM batch inference.",
  "Develop an erasure code based fault tolerance mechanism to handle node churn during inference.",
  "Integrate Key Value cache offloading strategies to keep GPU VRAM load bounded.",
  "Evaluate the developed system and mechanisms against established distributed serving baselines.",
] as const;

export interface Hypothesis {
  readonly code: "H1" | "H2" | "H3";
  readonly title: string;
  readonly claim: string;
}

export const HYPOTHESES = [
  {
    code: "H1",
    title: "Recovery latency",
    claim:
      "Decentralized activation based fault tolerance reduces recovery time compared with Petals' client based recovery mechanism.",
  },
  {
    code: "H2",
    title: "Context capacity",
    claim:
      "Query aware bounded Key Value cache streaming enables larger batch contexts within fixed physical VRAM without quantization loss or out of memory crashes.",
  },
  {
    code: "H3",
    title: "Throughput resilience",
    claim:
      "The combined system sustains higher aggregate batch throughput under simulated volunteer churn than reactive reroute or fail closed baselines.",
  },
] as const satisfies readonly Hypothesis[];
