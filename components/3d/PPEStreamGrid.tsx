"use client";

import { motion } from "framer-motion";

const CAM_COUNT = 12;
const STATUSES = ["ACTIVE", "ACTIVE", "ACTIVE", "DETECT", "ACTIVE", "ACTIVE", "DETECT", "ACTIVE", "ACTIVE", "ACTIVE", "DETECT", "ACTIVE"];
const DETECTIONS = [
  ["HARD HAT ✓", "VEST ✓"],
  ["HARD HAT ✓", "VEST ✓", "GOGGLES ✓"],
  ["VEST ✓"],
  ["NO HELMET !", "VEST ✓"],
  ["HARD HAT ✓", "VEST ✓"],
  ["HARD HAT ✓"],
  ["NO VEST !", "HAT ✓"],
  ["HARD HAT ✓", "VEST ✓"],
  ["VEST ✓", "GOGGLES ✓"],
  ["HARD HAT ✓"],
  ["NO HELMET !", "NO VEST !"],
  ["HARD HAT ✓", "VEST ✓"],
];

function CameraFeed({ index }: { index: number }) {
  const status = STATUSES[index];
  const detections = DETECTIONS[index];
  const hasAlert = detections.some(d => d.includes("!"));

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.03, duration: 0.4 }}
      className="relative rounded-xl overflow-hidden shadow-sm"
      style={{
        background: "#140f0c",
        border: `1px solid ${hasAlert ? "rgba(239, 68, 68, 0.6)" : "rgba(245, 158, 11, 0.2)"}`,
        aspectRatio: "4/3",
      }}
    >
      {/* Corner brackets */}
      {[
        "top-1 left-1",
        "top-1 right-1",
        "bottom-1 left-1",
        "bottom-1 right-1"
      ].map((pos, ci) => (
        <div key={ci} className={`absolute ${pos} w-3 h-3 pointer-events-none`}
          style={{
            borderTop: ci < 2 ? `1.5px solid ${hasAlert ? "#ef4444" : "#f59e0b"}` : "none",
            borderBottom: ci >= 2 ? `1.5px solid ${hasAlert ? "#ef4444" : "#f59e0b"}` : "none",
            borderLeft: ci % 2 === 0 ? `1.5px solid ${hasAlert ? "#ef4444" : "#f59e0b"}` : "none",
            borderRight: ci % 2 !== 0 ? `1.5px solid ${hasAlert ? "#ef4444" : "#f59e0b"}` : "none",
          }}
        />
      ))}

      {/* Header bar */}
      <div className="absolute top-0 left-0 right-0 px-2 py-1 flex items-center justify-between"
        style={{ background: "rgba(10,8,7,0.8)" }}>
        <span className="mono text-[7px] tracking-widest font-bold text-[#faf5ef]">
          CAM {String(index + 1).padStart(2, "0")}
        </span>
        <div className="flex items-center gap-1">
          <span className="w-1.5 h-1.5 rounded-full"
            style={{ background: hasAlert ? "#ef4444" : "#f59e0b" }} />
          <span className="mono text-[6px] tracking-widest text-[#fbbf24] font-bold">
            {status}
          </span>
        </div>
      </div>

      {/* Detection boxes simulation */}
      <div className="absolute inset-0 flex items-center justify-center pt-4">
        <div className="relative" style={{ width: "45%", height: "55%" }}>
          <div className="absolute inset-0 rounded border"
            style={{ borderColor: hasAlert ? "#ef4444" : "#f59e0b" }} />
          <span className="absolute -top-3.5 left-0 mono text-[6px] font-bold"
            style={{ color: hasAlert ? "#ef4444" : "#fbbf24" }}>
            PERSON
          </span>
        </div>
      </div>

      {/* Footer detections */}
      <div className="absolute bottom-0 left-0 right-0 px-1.5 py-1 space-y-0.5"
        style={{ background: "rgba(10,8,7,0.85)" }}>
        {detections.slice(0, 2).map((d, di) => (
          <div key={di} className="mono text-[6px] tracking-wider font-bold"
            style={{ color: d.includes("!") ? "#fca5a5" : "#fde68a" }}>
            {d}
          </div>
        ))}
      </div>
    </motion.div>
  );
}

export function PPEStreamGrid() {
  return (
    <div className="w-full space-y-4">
      {/* Grid of cameras */}
      <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-2">
        {Array.from({ length: CAM_COUNT }).map((_, i) => (
          <CameraFeed key={i} index={i} />
        ))}
      </div>

      {/* System stats bar */}
      <div className="rounded-xl px-4 py-3 flex flex-wrap items-center justify-between gap-4"
        style={{
          background: "rgba(26, 19, 16, 0.9)",
          border: "1px solid rgba(245, 158, 11, 0.2)",
          boxShadow: "0 4px 20px rgba(0, 0, 0, 0.6)"
        }}>
        {[
          { label: "ACTIVE STREAMS", value: "50 / 50" },
          { label: "INFERENCE FPS", value: "40 FPS" },
          { label: "GPU UTIL", value: "94%" },
          { label: "DETECTIONS/SEC", value: "218" },
          { label: "ALERTS", value: "3" },
          { label: "MODEL", value: "YOLOv8" },
        ].map((s) => (
          <div key={s.label} className="flex flex-col items-center gap-0.5">
            <span className="mono text-[8px] tracking-widest text-[#a8a29e] font-medium">{s.label}</span>
            <span className="mono text-xs font-bold text-[#fbbf24]">{s.value}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
