"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ExternalLink, Github, X, ChevronRight, Play } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { projects } from "@/data/portfolio";
import { PPEStreamGrid } from "@/components/3d/PPEStreamGrid";

type IconComponent = LucideIcon;

interface Project {
  title: string;
  description: string;
  tech: string[];
  codeHref: string;
  liveHref: string;
  icon: IconComponent;
}

function ProjectModal({ project, onClose }: { project: Project; onClose: () => void }) {
  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[200] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm"
        onClick={onClose}
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.92, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 10 }}
          transition={{ type: "spring", stiffness: 300, damping: 30 }}
          className="relative w-full max-w-2xl rounded-3xl overflow-hidden shadow-2xl bg-white p-8 sm:p-10 border border-slate-100"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header */}
          <div className="flex items-start justify-between mb-6">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-2xl bg-[#4f6cf7]/10 text-[#4f6cf7] flex items-center justify-center">
                <project.icon className="w-7 h-7" />
              </div>
              <div>
                <h3 className="font-display text-2xl font-black text-slate-900">
                  {project.title}
                </h3>
                <span className="text-xs font-bold text-emerald-600 bg-emerald-50 px-3 py-1 rounded-full inline-block mt-1">
                  Active &amp; Deployed
                </span>
              </div>
            </div>

            <button
              onClick={onClose}
              className="w-9 h-9 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-600 flex items-center justify-center transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <p className="text-slate-600 leading-relaxed text-base mb-8">
            {project.description}
          </p>

          {/* Tech Stack */}
          <div className="mb-8">
            <div className="text-xs font-extrabold text-slate-400 uppercase tracking-wider mb-3">
              Technologies Used
            </div>
            <div className="flex flex-wrap gap-2">
              {project.tech.map((tech) => (
                <span
                  key={tech}
                  className="rounded-xl px-4 py-1.5 text-xs font-bold bg-[#f4f7fc] text-slate-700 border border-slate-200"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {/* Actions */}
          <div className="flex flex-wrap gap-4 pt-6 border-t border-slate-100">
            {project.codeHref !== "#" && (
              <a
                href={project.codeHref}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full px-7 py-3 text-sm font-bold text-white bg-[#0f172a] hover:scale-105 transition-all shadow-md"
              >
                <Github className="w-4 h-4" />
                Source Code
              </a>
            )}
            {project.liveHref !== "#" && (
              <a
                href={project.liveHref}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full px-7 py-3 text-sm font-bold text-white bg-[#4f6cf7] hover:scale-105 transition-all shadow-md"
              >
                <ExternalLink className="w-4 h-4" />
                Live Demo
              </a>
            )}
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}

function ProjectCard({ project, onClick }: { project: Project; onClick: () => void }) {
  return (
    <div
      onClick={onClick}
      className="bg-white rounded-3xl p-8 shadow-md hover:shadow-2xl transition-all duration-300 border border-slate-100 flex flex-col justify-between group cursor-pointer hover:-translate-y-1.5"
    >
      <div>
        <div className="flex items-center justify-between mb-6">
          <div className="w-12 h-12 rounded-2xl bg-[#4f6cf7]/10 text-[#4f6cf7] group-hover:bg-[#4f6cf7] group-hover:text-white flex items-center justify-center transition-colors duration-300">
            <project.icon className="w-6 h-6" />
          </div>
          <ChevronRight className="w-5 h-5 text-slate-300 group-hover:text-[#4f6cf7] group-hover:translate-x-1 transition-all duration-200" />
        </div>

        <h3 className="font-display text-xl font-black text-slate-900 mb-3 group-hover:text-[#4f6cf7] transition-colors">
          {project.title}
        </h3>

        <p className="text-slate-500 text-sm leading-relaxed mb-6 line-clamp-3">
          {project.description}
        </p>
      </div>

      <div>
        <div className="flex flex-wrap gap-1.5 mb-6">
          {project.tech.slice(0, 3).map((t) => (
            <span key={t} className="text-[11px] font-bold px-3 py-1 rounded-lg bg-[#f4f7fc] text-slate-600">
              {t}
            </span>
          ))}
          {project.tech.length > 3 && (
            <span className="text-[11px] font-bold px-2 py-1 rounded-lg bg-slate-100 text-slate-400">
              +{project.tech.length - 3}
            </span>
          )}
        </div>

        <div className="pt-4 border-t border-slate-100 flex items-center justify-between text-xs font-bold text-[#4f6cf7]">
          <span>View Details</span>
          <Play className="w-3 h-3 fill-[#4f6cf7]" />
        </div>
      </div>
    </div>
  );
}

export function ProjectsSection() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const ppeProject = projects.find((p) => p.title === "Multi-Stream PPE Detection")!;
  const otherProjects = projects.filter((p) => p.title !== "Multi-Stream PPE Detection");

  return (
    <section id="projects" className="relative scroll-mt-20 px-6 py-28 sm:px-8 lg:px-12 bg-[#f4f7fc]">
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
            Portfolio
          </span>
          <h2 className="font-display text-4xl sm:text-5xl font-black text-slate-900 tracking-tight mb-4">
            Completed Operational <span className="text-[#4f6cf7]">Systems.</span>
          </h2>
          <p className="text-base sm:text-lg max-w-2xl mx-auto text-slate-600">
            Fidelity dashboards, multi-device accessibility services, RTSP visual monitors, and asynchronous scraping clusters.
          </p>
        </motion.div>

        {/* ── Featured: Multi-Stream PPE Detection ──────────────────── */}
        <div className="bg-white rounded-3xl p-8 sm:p-12 shadow-xl border border-slate-100 mb-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">

            {/* Left Content */}
            <div className="lg:col-span-6">
              <span className="text-xs font-extrabold text-[#4f6cf7] uppercase tracking-wider bg-[#4f6cf7]/10 px-3.5 py-1.5 rounded-full inline-block mb-4">
                Featured Production System
              </span>
              <h3 className="font-display text-3xl sm:text-4xl font-black text-slate-900 mb-4">
                Multi-Stream PPE Detection
              </h3>
              <p className="text-slate-600 leading-relaxed text-base mb-6">
                {ppeProject.description}
              </p>

              {/* Metrics */}
              <div className="grid grid-cols-2 gap-4 mb-8">
                <div className="bg-[#f4f7fc] rounded-2xl p-4">
                  <div className="text-xs font-bold text-slate-400 uppercase">Streams</div>
                  <div className="font-display text-2xl font-black text-[#4f6cf7]">50 RTSP</div>
                </div>
                <div className="bg-[#f4f7fc] rounded-2xl p-4">
                  <div className="text-xs font-bold text-slate-400 uppercase">Throughput</div>
                  <div className="font-display text-2xl font-black text-[#4f6cf7]">40 FPS</div>
                </div>
              </div>

              {/* Actions */}
              <div className="flex flex-wrap gap-4">
                <a
                  href={ppeProject.codeHref}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-sm font-bold text-white bg-[#0f172a] hover:scale-105 transition-all shadow-md"
                >
                  <Github className="w-4 h-4" />
                  Source Code
                </a>
              </div>
            </div>

            {/* Right Visual */}
            <div className="lg:col-span-6">
              <div className="bg-slate-900 rounded-2xl p-4 shadow-2xl">
                <PPEStreamGrid />
              </div>
            </div>

          </div>
        </div>

        {/* ── Other Projects Grid ─────────────────────────────────── */}
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {otherProjects.map((p) => (
            <ProjectCard
              key={p.title}
              project={p}
              onClick={() => setSelectedProject(p)}
            />
          ))}
        </div>

      </div>

      {/* Modal */}
      {selectedProject && (
        <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
      )}
    </section>
  );
}
