"use client";

import { BriefcaseBusiness, GraduationCap, MapPin, Sparkles } from "lucide-react";
import { motion } from "framer-motion";

const aboutItems = [
  {
    icon: GraduationCap,
    number: "01",
    title: "Computer Science",
    tag: "EDUCATION",
    text: "Recently graduated in BS Computer Science from UCP (University of Central Punjab), Lahore, specializing in AI/ML systems."
  },
  {
    icon: BriefcaseBusiness,
    number: "02",
    title: "Recent Roles",
    tag: "WORK",
    text: "ABAP Developer at Business Line, working on SAP ABAP projects and SAP CPI integration support. Previously an Automation Engineer at Bitbash, building Upwork monitoring bots, Android automation, and the Crypto Sentry platform."
  },
  {
    icon: Sparkles,
    number: "03",
    title: "Professional Experience",
    tag: "EXPERIENCE",
    text: "Nearly four years of experience delivering production systems in computer vision, LLM automation, and full-stack web development, from YOLOv8 multi-stream detection to the MUVEH dispatch platform."
  },
  {
    icon: MapPin,
    number: "04",
    title: "Freelance & Location",
    tag: "FREELANCE",
    text: "Freelance AI/ML engineer: delivered a YOLOv8 PPE detection system for construction sites in KSA and Bahrain. Based in Lahore, Pakistan."
  }
];

export function AboutSection() {
  return (
    <section id="about" className="relative scroll-mt-20 px-6 py-28 sm:px-8 lg:px-12 bg-[#f4f7fc]">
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
            About Me
          </span>
          <h2 className="font-display text-4xl sm:text-5xl font-black text-slate-900 tracking-tight mb-4">
            Engineering Intelligent <span className="text-[#4f6cf7]">System Solutions.</span>
          </h2>
          <p className="text-base sm:text-lg max-w-2xl mx-auto text-slate-600">
            Fusing model architectures with functional microservices, automated scraping loops, and responsive frontend dashboards.
          </p>
        </motion.div>

        {/* Cards Grid */}
        <div className="grid gap-8 md:grid-cols-2">
          {aboutItems.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              className="bg-white rounded-3xl p-8 sm:p-10 shadow-lg hover:shadow-2xl transition-all duration-300 border border-slate-100 flex items-start gap-6 group hover:-translate-y-1"
            >
              {/* Icon */}
              <div className="w-14 h-14 rounded-2xl bg-[#4f6cf7]/10 text-[#4f6cf7] flex items-center justify-center flex-shrink-0 group-hover:bg-[#4f6cf7] group-hover:text-white transition-colors duration-300">
                <item.icon className="w-7 h-7" />
              </div>

              {/* Text */}
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-xs font-bold text-[#4f6cf7] uppercase tracking-wider">
                    {item.tag}
                  </span>
                  <span className="text-xs text-slate-400 font-bold">/{item.number}</span>
                </div>
                <h3 className="font-display text-xl font-black text-slate-900 mb-3">
                  {item.title}
                </h3>
                <p className="text-slate-600 leading-relaxed text-sm sm:text-base">
                  {item.text}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
