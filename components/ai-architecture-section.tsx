"use client";

import { motion } from "framer-motion";
import { AIArchitectureViz } from "@/components/3d/AIArchitectureViz";

export function AIArchitectureSection() {
  return (
    <section id="architecture" className="relative scroll-mt-20 px-6 py-28 sm:px-8 lg:px-12 bg-white">
      <div className="mx-auto max-w-7xl">

        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center"
        >
          <span className="text-xs font-extrabold uppercase tracking-widest text-[#4f6cf7] bg-[#4f6cf7]/10 px-4 py-1.5 rounded-full inline-block mb-3">
            System Architecture
          </span>
          <h2 className="font-display text-4xl sm:text-5xl font-black text-slate-900 tracking-tight mb-4">
            From Model <span className="text-[#4f6cf7]">to Production.</span>
          </h2>
          <p className="text-base sm:text-lg max-w-2xl mx-auto text-slate-600">
            I don&apos;t just train models — I architect complete AI systems that ingest data,
            run inference, expose APIs, automate workflows, and deliver actionable intelligence.
          </p>
        </motion.div>

        {/* Pipeline Viz */}
        <div className="bg-[#f4f7fc] rounded-3xl p-6 sm:p-10 border border-slate-100">
          <AIArchitectureViz />
        </div>

      </div>
    </section>
  );
}
