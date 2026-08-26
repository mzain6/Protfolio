"use client";

import { motion } from "framer-motion";
import { Calendar, MapPin } from "lucide-react";
import { experience } from "@/data/portfolio";

export function ExperienceSection() {
  return (
    <section id="experience" className="relative scroll-mt-20 px-6 py-28 sm:px-8 lg:px-12 bg-[#f4f7fc]">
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
            Experience
          </span>
          <h2 className="font-display text-4xl sm:text-5xl font-black text-slate-900 tracking-tight mb-4">
            Professional <span className="text-[#4f6cf7]">History.</span>
          </h2>
          <p className="text-base sm:text-lg max-w-2xl mx-auto text-slate-600">
            Systems automation, ML optimization, and full-stack software development roles.
          </p>
        </motion.div>

        <div className="max-w-4xl mx-auto">
          <div className="relative border-l-2 border-slate-200 ml-4 sm:ml-8 pl-6 sm:pl-10 space-y-12">
            {experience.map((item, idx) => (
              <motion.div
                key={item.role}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="relative"
              >
                {/* Timeline Dot */}
                <div className="absolute -left-[33px] sm:-left-[49px] top-6 w-5 h-5 rounded-full bg-white border-4 border-[#4f6cf7] shadow-md" />

                {/* Card */}
                <div className="bg-white rounded-3xl p-8 sm:p-10 shadow-lg border border-slate-100">
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-6">
                    <div>
                      <h3 className="font-display text-2xl font-black text-slate-900 mb-1">
                        {item.role}
                      </h3>
                      <div className="flex items-center gap-3">
                        <span className="font-bold text-sm text-[#4f6cf7]">{item.company}</span>
                        <div className="flex items-center gap-1 text-slate-400 text-xs">
                          <MapPin className="w-3.5 h-3.5" />
                          <span>{item.location}</span>
                        </div>
                      </div>
                    </div>

                    <div className="inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 bg-[#f4f7fc] text-slate-700 font-bold text-xs self-start sm:self-auto border border-slate-200">
                      <Calendar className="w-3.5 h-3.5 text-[#4f6cf7]" />
                      <span>{item.duration}</span>
                    </div>
                  </div>

                  <ul className="space-y-3">
                    {item.bullets.map((bullet, bi) => (
                      <li key={bi} className="flex items-start gap-3 text-slate-600 text-sm sm:text-base leading-relaxed">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#4f6cf7] mt-2.5 flex-shrink-0" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
