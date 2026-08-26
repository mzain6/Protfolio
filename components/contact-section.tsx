"use client";

import { motion } from "framer-motion";
import { Github, Linkedin, Mail, Phone, ArrowUpRight } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { socialLinks } from "@/data/portfolio";

type IconComponent = LucideIcon;

const iconMap: Record<string, IconComponent> = {
  GitHub: Github,
  LinkedIn: Linkedin,
  Email: Mail,
  Phone: Phone
};

const contactDescriptions: Record<string, string> = {
  GitHub: "github.com/mzain6",
  LinkedIn: "linkedin.com/in/mzain6",
  Email: "mz2456654@gmail.com",
  Phone: "+92 321-8832033"
};

export function ContactSection() {
  return (
    <section id="contact" className="relative scroll-mt-20 px-6 py-28 sm:px-8 lg:px-12 hero-gradient text-white">
      <div className="mx-auto max-w-4xl text-center">

        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="text-xs font-extrabold uppercase tracking-widest text-white/90 bg-white/15 px-4 py-1.5 rounded-full inline-block mb-4">
            Contact Me
          </span>
          <h2 className="font-display text-5xl sm:text-6xl font-black text-white tracking-tight mb-6">
            Let&apos;s Build Something <br />
            <span className="text-white drop-shadow-md">Intelligent.</span>
          </h2>
          <p className="text-base sm:text-lg text-white/80 max-w-xl mx-auto mb-12">
            Have an AI, automation, or software system in mind? I am open to corporate roles, consulting contracts, and freelance automation projects.
          </p>
        </motion.div>

        {/* Contact Links */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-16">
          {socialLinks.map((link) => {
            const Icon = iconMap[link.label] ?? Mail;
            const description = contactDescriptions[link.label] ?? "";
            const isExternal = !link.href.startsWith("mailto:") && !link.href.startsWith("tel:");

            return (
              <a
                key={link.label}
                href={link.href}
                target={isExternal ? "_blank" : undefined}
                rel={isExternal ? "noreferrer" : undefined}
                className="bg-white/10 hover:bg-white text-white hover:text-slate-900 rounded-3xl p-6 flex items-center justify-between transition-all duration-300 border border-white/20 hover:shadow-2xl hover:scale-[1.02] group"
              >
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-white/20 group-hover:bg-[#4f6cf7] group-hover:text-white flex items-center justify-center transition-colors">
                    <Icon className="w-6 h-6" />
                  </div>
                  <div className="text-left">
                    <div className="font-extrabold text-base">{link.label}</div>
                    <div className="text-xs text-white/70 group-hover:text-slate-500 font-medium">
                      {description}
                    </div>
                  </div>
                </div>
                <ArrowUpRight className="w-5 h-5 opacity-70 group-hover:opacity-100 group-hover:translate-x-1 group-hover:-translate-y-1 transition-all" />
              </a>
            );
          })}
        </div>

        {/* Footer */}
        <div className="pt-8 border-t border-white/15 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-bold text-white/70">
          <div>
            © 2026 Muhammad Zain Farrukh • AI/ML &amp; Systems Engineer
          </div>
          <div>
            Built with Next.js &amp; Tailwind CSS
          </div>
        </div>

      </div>
    </section>
  );
}
