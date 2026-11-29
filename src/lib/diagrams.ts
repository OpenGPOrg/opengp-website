import { readFile } from "node:fs/promises";
import path from "node:path";
import { cacheLife } from "next/cache";

const DIAGRAM_FILES = {
  "system-overview": "system-overview.mmd",
  "active-passive-recovery": "active-passive-recovery.mmd",
  "kv-cache-streaming": "kv-cache-streaming.mmd",
  "inference-engine-pipeline": "inference-engine-pipeline.mmd",
  "passive-dht-storage": "passive-dht-storage.mmd",
  "experiment-ttft": "experiment-ttft.mmd",
  "experiment-tps": "experiment-tps.mmd",
} as const;

export type DiagramId = keyof typeof DIAGRAM_FILES;

const DIAGRAMS_DIR = path.join(process.cwd(), "src", "diagrams");

export async function getDiagramSource(id: DiagramId): Promise<string> {
  "use cache";
  cacheLife("max");
  const filename = DIAGRAM_FILES[id];
  const filePath = path.join(DIAGRAMS_DIR, filename);
  const content = await readFile(filePath, "utf8");
  return content.trim();
}

export async function getAllDiagrams(): Promise<Record<DiagramId, string>> {
  "use cache";
  cacheLife("max");
  const entries = await Promise.all(
    (Object.keys(DIAGRAM_FILES) as DiagramId[]).map(async (id) => {
      const source = await getDiagramSource(id);
      return [id, source] as const;
    })
  );
  return Object.fromEntries(entries) as Record<DiagramId, string>;
}
