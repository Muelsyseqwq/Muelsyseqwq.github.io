export interface SeriesMeta {
  title: string;
  badge: string;
  description: string;
  order: "asc" | "desc";
  priority: number;
}

const KNOWN_SERIES: Record<string, SeriesMeta> = {
  "MIT 6.S081": {
    title: "MIT 6.S081 · 操作系统",
    badge: "Systems",
    description:
      "基于 RISC-V 与 xv6 的操作系统实验记录，从系统调用、进程通信到内核机制逐步拆解实现细节。",
    order: "asc",
    priority: 1,
  },
  CS144: {
    title: "CS144 · 计算机网络",
    badge: "Networking",
    description:
      "Stanford CS144 计算机网络实验笔记，动手用现代 C++ 从零构建 ByteStream、流重组器与 TCP 协议栈。",
    order: "asc",
    priority: 2,
  },
  "Paper Reading": {
    title: "Paper Reading · 论文精读",
    badge: "Research",
    description:
      "聚焦多模态大模型（LMM）、端边协同推理、特征压缩与参数高效微调的论文笔记与复现思考。",
    order: "desc",
    priority: 3,
  },
};

export function getSeriesMeta(seriesName: string): SeriesMeta {
  return (
    KNOWN_SERIES[seriesName] ?? {
      title: seriesName,
      badge: "Series",
      description: `${seriesName} 专题系列文章与学习笔记。`,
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
