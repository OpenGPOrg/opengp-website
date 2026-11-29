export const IN_SCOPE_ITEMS = [
  "Non interactive batch LLM inference workloads",
  "Bounded VRAM query aware Key Value cache streaming",
  "Erasure coded crash recovery via Reed Solomon shards",
  "Heterogeneous volunteer devices and variable networks",
  "Kademlia Decentralized Hash Table (DHT) coordination",
] as const;

export const OUT_OF_SCOPE_ITEMS = [
  "Real time interactive chat serving",
  "Model fine tuning or altering model configurations",
] as const;

export interface EvaluationRow {
  readonly hypothesis: string;
  readonly independentVariable: string;
  readonly dependentVariable: string;
  readonly baselines: string;
}

export const EVALUATION_ROWS = [
  {
    hypothesis: "H1: Recovery latency",
    independentVariable: "Churn under context (node crash mid inference)",
    dependentVariable: "Time to resume",
    baselines: "Petals (client based fault tolerance)",
  },
  {
    hypothesis: "H2: Context capacity",
    independentVariable: "Input context length / number of input tokens",
    dependentVariable: "Maximum context length processed",
    baselines: "FlexGen",
  },
  {
    hypothesis: "H3: Throughput under churn",
    independentVariable: "System runtime under churn (0%, 10%, 20% node dropouts)",
    dependentVariable: "Aggregated throughput (tokens/sec)",
    baselines: "Petals, DeServe",
  },
] as const satisfies readonly EvaluationRow[];
