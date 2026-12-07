export interface SeriesMeta {
  title: string;
  badge: string;
  description: string;
  order: "asc" | "desc";
  priority: number;
}

const KNOWN_SERIES: Record<string, SeriesMeta> = {
  "MIT 6.S081": {
    title: "MIT 6.S081 · Operating Systems",
    badge: "Systems",
    description:
      "Operating system labs on RISC-V and xv6 — system calls, processes, pipes, page tables, and kernel internals.",
    order: "asc",
    priority: 1,
  },
  CS144: {
    title: "CS144 · Computer Networking",
    badge: "Networking",
    description:
      "Stanford CS144 networking labs — building ByteStream, Stream Reassembler, and a working TCP stack in modern C++.",
    order: "asc",
    priority: 2,
  },
  "Missing Semester": {
    title: "Missing Semester",
    badge: "Tools",
    description:
      "MIT's Missing Semester of Your CS Education — shell scripting, command-line utilities, data wrangling, and Git.",
    order: "asc",
    priority: 3,
  },
  "Paper Reading": {
    title: "Paper Reading",
    badge: "Research",
    description:
      "Notes and experiments on multimodal LLMs, device-edge co-inference, task-oriented feature compression, and quantization.",
    order: "desc",
    priority: 4,
  },
};

export function getSeriesMeta(seriesName: string): SeriesMeta {
  return (
    KNOWN_SERIES[seriesName] ?? {
      title: seriesName,
      badge: "Series",
      description: `Posts and structured notes in the ${seriesName} series.`,
      order: "desc",
      priority: 99,
    }
  );
}

export function getSeriesSlug(seriesName: string): string {
  return seriesName
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9\u4e00-\u9fff]+/g, "-")
    .replace(/^-+|-+$/g, "");
}
