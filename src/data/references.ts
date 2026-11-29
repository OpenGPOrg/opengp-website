export interface ReferenceItem {
  readonly id: number;
  readonly authors: string;
  readonly title: string;
  readonly venue: string;
  readonly year: string;
}

export const REFERENCES = [
  {
    id: 1,
    authors: "D. Anderson, J. Cobb, E. Korpela, M. Lebofsky, and D. Werthimer",
    title: "SETI@home: An experiment in public-resource computing",
    venue: "Commun. ACM, vol. 45, pp. 56-61",
    year: "2002",
  },
  {
    id: 2,
    authors: "D. P. Anderson",
    title: "BOINC: A platform for volunteer computing",
    venue: "Journal of Grid Computing, vol. 18, no. 1, pp. 99-122",
    year: "2020",
  },
  {
    id: 3,
    authors: "Y. Jiang, R. Yan, X. Yao, Y. Zhou, B. Chen, and B. Yuan",
    title: "HexGen: Generative inference of large language model over heterogeneous environment",
    venue: "arXiv preprint arXiv:2311.11514",
    year: "2023",
  },
  {
    id: 4,
    authors: "Y. Zhong et al.",
    title: "DistServe: Disaggregating prefill and decoding for goodput-optimized large language model serving",
    venue: "18th USENIX Symposium on Operating Systems Design and Implementation (OSDI '24), pp. 193-210",
    year: "2024",
  },
  {
    id: 5,
    authors: "Y. Jiang, R. Yan, and B. Yuan",
    title: "HexGen-2: Disaggregated generative inference of LLMs in heterogeneous environment",
    venue: "ICLR, pp. 3985-4002",
    year: "2025",
  },
  {
    id: 6,
    authors: "L. Wu, X. Liu, T. Shi, Z. Ye, and D. Song",
    title: "DeServe: Towards affordable offline LLM inference via decentralization",
    venue: "arXiv preprint arXiv:2501.14784",
    year: "2025",
  },
  {
    id: 7,
    authors: "K. Zhang, H. He, S. Song, J. Zhang, and K. B. Letaief",
    title: "Distributed on-device LLM inference with over-the-air computation",
    venue: "arXiv preprint arXiv:2502.12559",
    year: "2025",
  },
  {
    id: 8,
    authors: "N. Gopal and K. Kaffes",
    title: "Harvest: Opportunistic peer-to-peer GPU caching for LLM inference",
    venue: "arXiv preprint arXiv:2602.00328",
    year: "2026",
  },
  {
    id: 9,
    authors: "A. Borzunov et al.",
    title: "Distributed inference and fine-tuning of large language models over the internet",
    venue: "Advances in Neural Information Processing Systems (NeurIPS)",
    year: "2023",
  },
  {
    id: 10,
    authors: "C. Tong et al.",
    title: "Parallax: Efficient LLM inference service over decentralized environment",
    venue: "arXiv preprint arXiv:2509.26182",
    year: "2025",
  },
  {
    id: 11,
    authors: "X. Miao et al.",
    title: "SpotServe: Serving generative large language models on preemptible instances",
    venue: "Proc. 29th ACM ASPLOS, vol. 2, pp. 1112-1127",
    year: "2024",
  },
  {
    id: 12,
    authors: "Y. Sheng et al.",
    title: "FlexGen: High-throughput generative inference of large language models with a single GPU",
    venue: "ICML, PMLR, pp. 31094-31116",
    year: "2023",
  },
  {
    id: 13,
    authors: "W. Kwon et al.",
    title: "Efficient memory management for large language model serving with PagedAttention",
    venue: "Proc. 29th ACM SOSP",
    year: "2023",
  },
  {
    id: 14,
    authors: "S. B. Wicker and V. K. Bhargava",
    title: "Reed-Solomon Codes and Their Applications",
    venue: "John Wiley & Sons",
    year: "1999",
  },
  {
    id: 15,
    authors: "T. Dao, D. Fu, S. Ermon, A. Rudra, and C. Re",
    title: "FlashAttention: Fast and memory-efficient exact attention with IO-awareness",
    venue: "NeurIPS, vol. 35, pp. 16344-16359",
    year: "2022",
  },
] as const satisfies readonly ReferenceItem[];
