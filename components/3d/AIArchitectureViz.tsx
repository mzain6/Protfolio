"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Video, Cpu, Server, Bot, Monitor } from "lucide-react";

interface PipelineStage {
  id: string;
  name: string;
  sub: string;
  icon: React.ElementType;
  tech: string[];
  metrics: { label: string; value: string }[];
  description: string;
}

const STAGES: PipelineStage[] = [
  {
    id: "ingestion",
    name: "01 Ingestion",
    sub: "RTSP / WebSockets / Scrapers",
    icon: Video,
    tech: ["FFmpeg", "OpenCV", "GStreamer", "cURL-cffi"],
    metrics: [
      { label: "Throughput", value: "50 RTSP Streams" },
      { label: "Network IO", value: "1.2 Gbps" },
      { label: "Drop Rate", value: "< 0.01%" }
    ],
    description: "High-concurrency capture pipeline orchestrating 50+ RTSP camera feeds and asynchronous web scraping workers without frame drop."
  },
  {
    id: "inference",
    name: "02 Inference",
    sub: "YOLOv8 / TensorRT / CUDA",
    icon: Cpu,
    tech: ["YOLOv8", "TensorRT", "PyTorch", "ONNX Runtime"],
    metrics: [
      { label: "Speed", value: "40 FPS per stream" },
      { label: "Precision", value: "mAP@50: 91.4%" },
      { label: "Latency", value: "14ms per frame" }
    ],
    description: "GPU-accelerated computer vision core performing real-time multi-class object detection and safety compliance checks."
  },
  {
    id: "orchestration",
    name: "03 Orchestration",
    sub: "FastAPI / Celery / Redis",
    icon: Server,
    tech: ["FastAPI", "Redis", "Celery", "PostgreSQL"],
    metrics: [
      { label: "API Latency", value: "< 8ms" },
      { label: "Queue Depth", value: "0 msgs backlogged" },
      { label: "Uptime", value: "99.98%" }
    ],
    description: "Asynchronous backend microservices handling queue management, alert thresholds, telemetry aggregation, and event publishing."
  },
  {
    id: "intelligence",
    name: "04 Intelligence",
    sub: "RAG / LangChain / Vector DB",
    icon: Bot,
    tech: ["LangChain", "Qdrant", "ChromaDB", "Ollama / GPT-4o"],
    metrics: [
      { label: "Retrieval", value: "< 120ms" },
      { label: "Context", value: "8K tokens" },
      { label: "Accuracy", value: "96.2%" }
    ],
    description: "Retrieval-augmented intelligence layer for semantic search, historical anomaly analysis, and natural-language incident summaries."
  },
  {
    id: "presentation",
    name: "05 Presentation",
    sub: "Next.js / Real-Time Dashboard",
    icon: Monitor,
    tech: ["Next.js 14", "TypeScript", "Tailwind CSS", "WebSocket API"],
    metrics: [
      { label: "Refresh Rate", value: "60 FPS UI" },
      { label: "TTFB", value: "< 45ms" },
      { label: "Client Latency", value: "18ms live" }
    ],
    description: "Command-center dashboard delivering multi-stream monitoring, violation logs, spatial heatmaps, and actionable alerts."
  }
];

export function AIArchitectureViz() {
  const [selected, setSelected] = useState<string>("inference");
  const currentStage = STAGES.find(s => s.id === selected) ?? STAGES[1];

  return (
    <div className="w-full space-y-8">
      {/* Stage Nodes Row */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
        {STAGES.map((stage) => {
          const isSelected = selected === stage.id;
          const Icon = stage.icon;

          return (
            <button
              key={stage.id}
              onClick={() => setSelected(stage.id)}
              className={`rounded-2xl p-4 text-left transition-all duration-200 ${
                isSelected
                  ? "bg-[#4f6cf7] text-white shadow-lg scale-105"
                  : "bg-white text-slate-700 hover:bg-slate-50 border border-slate-100"
              }`}
            >
              <div
                className={`w-10 h-10 rounded-xl flex items-center justify-center mb-3 ${
                  isSelected ? "bg-white/20 text-white" : "bg-[#f4f7fc] text-[#4f6cf7]"
                }`}
              >
                <Icon className="w-5 h-5" />
              </div>
              <div className="font-extrabold text-xs mb-0.5">{stage.name}</div>
              <div className={`text-[10px] truncate ${isSelected ? "text-white/80" : "text-slate-400"}`}>
                {stage.sub}
              </div>
            </button>
          );
        })}
      </div>

      {/* Selected Stage Panel */}
      <AnimatePresence mode="wait">
        <motion.div
          key={currentStage.id}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.2 }}
          className="bg-white rounded-3xl p-8 sm:p-10 shadow-lg border border-slate-100"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7">
              <span className="text-xs font-bold text-[#4f6cf7] uppercase tracking-wider bg-[#4f6cf7]/10 px-3.5 py-1.5 rounded-full inline-block mb-3">
                Pipeline Stage Architecture
              </span>
              <h3 className="font-display text-2xl font-black text-slate-900 mb-3">
                {currentStage.name} — <span className="text-[#4f6cf7]">{currentStage.sub}</span>
              </h3>
              <p className="text-slate-600 leading-relaxed text-sm sm:text-base mb-6">
                {currentStage.description}
              </p>
              <div className="flex flex-wrap gap-2">
                {currentStage.tech.map((t) => (
                  <span key={t} className="px-3 py-1 rounded-xl bg-[#f4f7fc] text-slate-700 text-xs font-bold border border-slate-100">
                    {t}
                  </span>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5 space-y-3">
              {currentStage.metrics.map((m) => (
                <div key={m.label} className="bg-[#f4f7fc] p-4 rounded-2xl flex items-center justify-between border border-slate-100">
                  <span className="text-xs font-bold text-slate-500 uppercase">{m.label}</span>
                  <span className="font-display text-base font-black text-slate-900">{m.value}</span>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
