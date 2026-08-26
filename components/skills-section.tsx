"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { skillGroups } from "@/data/portfolio";

export function SkillsSection() {
  const [activeCategory, setActiveCategory] = useState(0);

  return (
    <section id="skills" className="relative scroll-mt-20 px-6 py-28 sm:px-8 lg:px-12 bg-white">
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
            My Skills &amp; Stack
          </span>
          <h2 className="font-display text-4xl sm:text-5xl font-black text-slate-900 tracking-tight mb-4">
            A Practical, <span className="text-[#4f6cf7]">Modern Tech Stack.</span>
          </h2>
          <p className="text-base sm:text-lg max-w-2xl mx-auto text-slate-600">
            Fusing model pipelines, real-time automation networks, and scalable backend services.
          </p>
        </motion.div>

        {/* Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">

          {/* Left Category List */}
          <div className="lg:col-span-4 flex flex-row lg:flex-col gap-3 overflow-x-auto lg:overflow-visible pb-3 lg:pb-0">
            {skillGroups.map((group, idx) => {
              const isActive = activeCategory === idx;
              return (
                <button
                  key={group.title}
                  onClick={() => setActiveCategory(idx)}
                  className={`flex items-center gap-4 rounded-2xl p-4 text-left transition-all duration-200 w-full flex-shrink-0 ${
                    isActive
                      ? "bg-[#4f6cf7] text-white shadow-xl scale-[1.02]"
                      : "bg-[#f4f7fc] text-slate-700 hover:bg-slate-100"
                  }`}
                >
                  <div
                    className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                      isActive ? "bg-white/20 text-white" : "bg-white text-[#4f6cf7] shadow-sm"
                    }`}
                  >
                    <group.icon className="w-5 h-5" />
                  </div>
                  <div className="flex-1">
                    <div className="font-extrabold text-sm sm:text-base">{group.title}</div>
                    <div className={`text-xs ${isActive ? "text-white/80" : "text-slate-500"}`}>
                      {group.skills.length} Technologies
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right Skills Badges Container */}
          <div className="lg:col-span-8 bg-[#f4f7fc] rounded-3xl p-8 sm:p-10 border border-slate-100 shadow-inner">
            <div className="flex items-center justify-between pb-6 mb-8 border-b border-slate-200">
              <h3 className="font-display text-xl font-extrabold text-slate-900">
                {skillGroups[activeCategory].title}
              </h3>
              <span className="text-xs font-bold text-[#4f6cf7] bg-[#4f6cf7]/10 px-3 py-1 rounded-full">
                {skillGroups[activeCategory].skills.length} Tools
              </span>
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={activeCategory}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.2 }}
                className="flex flex-wrap gap-3"
              >
                {skillGroups[activeCategory].skills.map((skill) => (
                  <span
                    key={skill}
                    className="bg-white text-slate-800 font-bold text-sm px-5 py-3 rounded-2xl shadow-sm border border-slate-100 hover:shadow-md hover:border-[#4f6cf7] hover:text-[#4f6cf7] transition-all duration-200"
                  >
                    {skill}
                  </span>
                ))}
              </motion.div>
            </AnimatePresence>
          </div>

        </div>

      </div>
    </section>
  );
}
