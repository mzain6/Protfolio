"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Download, Eye, FileText } from "lucide-react";

export function ResumeSection() {
  // Load the PDF preview only when the section is near the viewport. An eagerly
  // loaded PDF iframe grabs focus once ready, which makes the browser scroll
  // straight to this section on page load/reload.
  const previewRef = useRef<HTMLDivElement>(null);
  const showPreview = useInView(previewRef, { once: true, margin: "200px 0px" });

  return (
    <section id="resume" className="relative scroll-mt-20 px-6 py-28 sm:px-8 lg:px-12 bg-white">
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
            Curriculum Vitae
          </span>
          <h2 className="font-display text-4xl sm:text-5xl font-black text-slate-900 tracking-tight mb-4">
            Direct Resume <span className="text-[#4f6cf7]">Download.</span>
          </h2>
          <p className="text-base sm:text-lg max-w-2xl mx-auto text-slate-600">
            View or download the verified PDF resume detailing technical background, certifications, and project builds.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 max-w-5xl mx-auto items-center">

          {/* Left Info */}
          <div className="lg:col-span-5 bg-[#f4f7fc] rounded-3xl p-8 sm:p-10 border border-slate-100 shadow-md">
            <div className="w-14 h-14 rounded-2xl bg-[#4f6cf7] text-white flex items-center justify-center mb-6 shadow-md">
              <FileText className="w-7 h-7" />
            </div>

            <h3 className="font-display text-2xl font-black text-slate-900 mb-1">
              Muhammad Zain Farrukh
            </h3>
            <div className="text-xs font-bold text-[#4f6cf7] uppercase tracking-wider mb-5">
              AI/ML &amp; Systems Automation Engineer
            </div>

            <p className="text-slate-600 text-sm leading-relaxed mb-8">
              AI/ML &amp; Full Stack Engineer with nearly four years of experience in YOLOv8 multi-stream computer
              vision, LLM and n8n automation, SAP CPI integrations, and full-stack web platforms.
            </p>

            <div className="flex flex-col gap-3">
              <a
                href="/resume.pdf"
                download
                className="flex items-center justify-center gap-2.5 rounded-full px-7 py-3.5 font-bold text-sm text-white transition-all duration-200 hover:scale-105 shadow-lg"
                style={{
                  background: "#ff4d30",
                  boxShadow: "0 8px 25px rgba(255, 77, 48, 0.35)"
                }}
              >
                <Download className="w-4 h-4" />
                Download CV (PDF)
              </a>

              <a
                href="/resume.pdf"
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-center gap-2.5 rounded-full px-7 py-3.5 font-bold text-sm text-slate-700 bg-white border border-slate-200 hover:bg-slate-50 transition-all duration-200"
              >
                <Eye className="w-4 h-4 text-[#4f6cf7]" />
                Preview in Tab
              </a>
            </div>
          </div>

          {/* Right Preview */}
          <div ref={previewRef} className="lg:col-span-7 rounded-3xl overflow-hidden shadow-2xl border border-slate-200 bg-white">
            <div className="h-10 bg-slate-100 px-4 flex items-center justify-between border-b border-slate-200">
              <div className="flex gap-1.5">
                <span className="w-3 h-3 rounded-full bg-red-400" />
                <span className="w-3 h-3 rounded-full bg-amber-400" />
                <span className="w-3 h-3 rounded-full bg-emerald-400" />
              </div>
              <span className="text-xs font-bold text-slate-500">CV_Zain_Farrukh.pdf</span>
              <div className="w-12" />
            </div>
            {showPreview ? (
              <iframe
                title="Resume preview"
                src="/resume.pdf"
                className="w-full bg-white"
                style={{ height: "460px", border: "none" }}
              />
            ) : (
              <div className="w-full bg-white" style={{ height: "460px" }} />
            )}
          </div>

        </div>

      </div>
    </section>
  );
}
