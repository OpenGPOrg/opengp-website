export interface FaqItem {
  readonly id: string;
  readonly question: string;
  readonly answer: string;
}

export const FAQ_ITEMS = [
  {
    id: "batch-vs-chat",
    question: "Why does OpenGP focus on batch inference instead of interactive chat?",
    answer:
      "Our 2 node TCP benchmark with Qwen2.5-7B showed that network hops compound sequential decode latency. At 5 or more hops, inter token latency exceeds 100 ms (under 10 tokens per second), which breaks interactive chat. Non interactive batch workloads absorb per hop latency while maximizing aggregate throughput across volunteer GPUs.",
  },
  {
    id: "gpu-free-volunteers",
    question: "How can volunteers without a GPU contribute to the network?",
    answer:
      "OpenGP separates compute from checkpoint durability. Volunteers with standard RAM and SSD storage join the Passive Storage Network in Kademlia Server Mode, encoding and holding Reed Solomon activation shards so GPU peers never exhaust their upload links.",
  },
  {
    id: "reed-solomon-choice",
    question: "Why use Reed Solomon erasure coding instead of full checkpoint replication?",
    answer:
      "With RS(k=4, m=2), checkpoints incur only 1.5x storage overhead while tolerating any 2 simultaneous peer dropouts (including the bootstrap seed). A replacement GPU fetches any 4 surviving shards in parallel and reconstructs the activation tensor bit for bit.",
  },
  {
    id: "bounded-vram",
    question: "How does OpenGP avoid out of memory crashes on consumer GPUs?",
    answer:
      "Two complementary mechanisms protect VRAM: the C++17 engine reserves the fixed Key Value cache first (auto halving on tight GPUs) and streams non resident layers from host mmap, while query aware Key Value streaming keeps the full cache in CPU RAM and streams only the top 5% to 10% relevant entries per decode step.",
  },
  {
    id: "implemented-today",
    question: "Which parts of OpenGP are already implemented and tested?",
    answer:
      "Both core subsystems are running today: Inference-System (C++17 GGML/GGUF engine with CUDA, Metal, Vulkan, CPU backends, unified fused GPU graph, FlashAttention, SSM hybrid support, and distributed layer slicing) and rs_p2p (Python gRPC + Kademlia DHT passive storage overlay with RS(4, 2) offload, disk persistence, and passing dropout recovery tests).",
  },
  {
    id: "heterogeneous-hardware",
    question: "How does the inference engine handle mixed NVIDIA, AMD, Intel, and Apple hardware?",
    answer:
      "At startup, BackendSelector automatically selects CUDA, Apple Metal, Vulkan, or multi threaded SIMD CPU. On Vulkan devices, it runs an op support preflight and an iGPU versus CPU micro benchmark so low power integrated GPUs stay on CPU unless explicitly forced.",
  },
] as const satisfies readonly FaqItem[];
