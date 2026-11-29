import type { DiagramId } from "@/lib/diagrams";

export type ProgressModuleId = "inference-system" | "reed-solomon";

export interface ProgressModule {
  readonly id: ProgressModuleId;
  readonly tabLabel: string;
  readonly repoName: string;
  readonly repoUrl?: string;
  readonly stack: string;
  readonly statusLabel: string;
  readonly summary: string;
  readonly diagramId: DiagramId;
  readonly diagramCaption: string;
  readonly highlights: readonly {
    readonly title: string;
    readonly detail: string;
  }[];
  readonly codeTitle: string;
  readonly codeLanguage: string;
  readonly codeSnippet: string;
}

export const PROGRESS_MODULES: readonly ProgressModule[] = [
  {
    id: "inference-system",
    tabLabel: "Active inference engine",
    repoName: "OpenGPOrg/Inference-System",
    repoUrl: "https://github.com/OpenGPOrg/Inference-System",
    stack: "C++17 / GGML / GGUF / CUDA / Metal / Vulkan",
    statusLabel: "Implemented",
    summary:
      "A self contained C++17 LLM inference engine built from first principles on vendored GGML and GGUF. Execution is split into three independent phases so any volunteer node can map and execute an arbitrary contiguous layer slice.",
    diagramId: "inference-engine-pipeline",
    diagramCaption:
      "Three phase C++17 execution flow from GGUF file ingestion through distributed layer slicing to streaming UTF 8 token output.",
    highlights: [
      {
        title: "Zero hardcoding GGUF loader",
        detail:
          "Reads general.architecture, model hyperparameters, RoPE mode (NORM or NEOX), QK Norm weights, and EOT stop tokens directly from GGUF headers.",
      },
      {
        title: "Unified fused GPU graph and SSM hybrid support",
        detail:
          "Runs fused resident layers with FlashAttention (including padded GQA Tensor Core MMA reads and d_head=48), SwiGLU, CUDA warmup, and SSM hybrid architecture support.",
      },
      {
        title: "KV first memory budgeting and auto halving",
        detail:
          "Reserves the fixed Key Value cache upfront (halving cleanly at init when VRAM is constrained), pins leading layers in VRAM, and streams remaining layers from zero copy host mmap.",
      },
      {
        title: "Automatic hardware fallback across GPUs",
        detail:
          "Prioritizes CUDA, Apple Metal, Vulkan (AMD and Intel GPUs with startup smoke test and iGPU versus CPU micro benchmark), and native SIMD CPU fallback.",
      },
      {
        title: "Distributed layer range slicing",
        detail:
          "ReasoningEngine accepts --layer-start, --layer-end, and --no-final-norm, exchanging ActivationPacket payloads via forward_packet() with verified multi stage pipeline parity.",
      },
    ],
    codeTitle: "Verify 3 stage pipeline parity and sliced execution",
    codeLanguage: "bash",
    codeSnippet: `# Build with automatic CUDA / Metal / Vulkan / CPU detection
make

# Verify 3 stage distributed pipeline parity on any GGUF model
./build/opengp_reasoner --model models/your_model.gguf \\
  --prompt "Once upon a time" --verify-pipeline 3

# Execute a single volunteer node slice (layers 0 to 16)
./build/opengp_reasoner --model models/your_model.gguf \\
  --layer-start 0 --layer-end 16 --no-final-norm`,
  },
  {
    id: "reed-solomon",
    tabLabel: "Passive storage layer",
    repoName: "reed-solomon (rs_p2p)",
    stack: "Python / gRPC / Protobuf / zfec / Kademlia DHT",
    statusLabel: "Implemented & tested",
    summary:
      "A decoupled peer to peer checkpoint storage overlay built with Reed Solomon erasure coding, Kademlia DHT routing, and 64 MiB gRPC channels. Active GPU peers offload serialization and RAID dispersal to random passive relays without polluting DHT buckets.",
    diagramId: "passive-dht-storage",
    diagramCaption:
      "Client Mode active nodes offload activation tensors to a random passive relay, which encodes k+m shards across XOR closest peers and publishes manifests to the DHT.",
    highlights: [
      {
        title: "Server Mode and Client Mode isolation",
        detail:
          "Only routable passive servers (role=passive, port > 0) enter Kademlia K buckets. Active compute nodes connect in Client Mode (port=0) so GPU churn never pollutes storage routing.",
      },
      {
        title: "Passive layer RAID offload with failover",
        detail:
          "ActiveNodeClient picks a random passive relay via 160 bit lookup and sends StoreCheckpoint. The relay stores chunk #0 locally, encodes RS(k=4, m=2) via zfec, and disperses remaining shards across XOR closest peers with backup failover.",
      },
      {
        title: "Fast path parallel recovery",
        detail:
          "Replacement GPU nodes fetch the checkpoint manifest from DHT namespace storage_index, pull shards in parallel via gRPC GetChunk, and decode immediately once any k valid shards arrive.",
      },
      {
        title: "Disk backed DHT persistence and restart resilience",
        detail:
          "Passive peers atomically persist routing_table.json and dht_store.json, re ping saved contacts on restart without seed arguments, and run periodic bucket refresh and manifest republishing.",
      },
      {
        title: "Verified bit for bit dropout recovery",
        detail:
          "Automated integration suites spin up 6 passive peers, kill m=2 nodes simultaneously (including the bootstrap seed), and verify 100% bit exact tensor reconstruction across LAN and localhost.",
      },
    ],
    codeTitle: "Offload and recover a tensor activation checkpoint",
    codeLanguage: "python",
    codeSnippet: `from rs_p2p import ActiveNodeClient

client = ActiveNodeClient(seed_endpoints=["192.168.1.10:7000"])

# Offload activation tensor to a random passive relay (RS k=4, m=2)
manifest = client.send_checkpoint_activations(
    activation_payload=activation_tensor_bytes,
    checkpoint_id="chk_stage2_step42",
    k=4, m=2, serializer_name="tensor",
    metadata={"shape": [1, 64, 4096], "dtype": "bfloat16"},
)

# Replacement GPU recovers directly from any k=4 surviving passive peers
restored_tensor, meta = client.receive_backup(
    "chk_stage2_step42", serializer_name="tensor"
)`,
  },
];
