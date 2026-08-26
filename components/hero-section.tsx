"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { Trophy, ArrowRight, Github, Linkedin, Mail, Phone } from "lucide-react";
import { socialLinks } from "@/data/portfolio";

export function HeroSection() {
  return (
    <section
      id="home"
      className="relative min-h-[92vh] overflow-hidden flex items-center pt-28 pb-20 px-6 sm:px-8 lg:px-12 hero-gradient"
    >
      {/* Fluid Organic Ambient Curved Background Shapes */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <svg
          className="absolute -right-24 -top-24 w-[750px] h-[750px] opacity-15"
          viewBox="0 0 600 600"
          fill="none"
        >
          <path
            d="M300,50 C450,50 550,150 550,300 C550,450 450,550 300,550 C150,550 50,450 50,300 C50,150 150,50 300,50 Z"
            fill="white"
          />
        </svg>
        <svg
          className="absolute -left-32 bottom-0 w-[600px] h-[600px] opacity-10"
          viewBox="0 0 600 600"
          fill="none"
        >
          <path
            d="M300,100 C420,80 520,180 500,320 C480,440 380,520 250,500 C120,480 80,360 100,240 C120,120 180,120 300,100 Z"
            fill="white"
          />
        </svg>

        {/* Large watermark text behind */}
        <div
          className="absolute left-8 top-1/4 font-display font-black text-[18vw] text-white/5 select-none pointer-events-none leading-none tracking-tighter"
        >
          Zain
        </div>
      </div>

      <div className="relative mx-auto w-full max-w-7xl z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">

          {/* ── Left Column: Intro Content ──────────────────────────────── */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 flex flex-col items-start text-left text-white"
          >
            {/* Greeting */}
            <span className="text-xl sm:text-2xl font-medium tracking-wide text-white/90 mb-2">
              Hello I&apos;m
            </span>

            {/* Name */}
            <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight leading-none mb-4 text-white">
              Muhammad Zain
            </h1>

            {/* Title */}
            <h2 className="text-2xl sm:text-3xl font-bold text-white/95 mb-6">
              AI/ML &amp; Systems Automation Engineer
            </h2>

            {/* Bio */}
            <p className="text-base sm:text-lg leading-relaxed text-white/80 max-w-xl mb-10">
              Designing intelligent systems, scaling YOLOv8 computer vision multi-stream pipelines (50 RTSP at 40 FPS), local RAG architectures, and robust automation microservices.
            </p>

            {/* Action Buttons (matching reference image) */}
            <div className="flex flex-wrap items-center gap-6 mb-10">
              <Link
                href="#projects"
                className="inline-flex items-center justify-center gap-3 rounded-full px-9 py-4 font-bold text-base text-white transition-all duration-200 hover:scale-105"
                style={{
                  background: "#0f172a",
                  boxShadow: "0 10px 30px rgba(15, 23, 42, 0.4)"
                }}
              >
                View Projects
                <ArrowRight className="w-4 h-4" />
              </Link>

              <Link
                href="#about"
                className="text-base font-bold text-white hover:text-white/80 transition-colors duration-200 underline-offset-8 hover:underline"
              >
                About Me
              </Link>
            </div>

            {/* Social Links */}
            <div className="flex items-center gap-3">
              {socialLinks.map((link) => {
                const Icon =
                  link.label === "GitHub" ? Github :
                  link.label === "LinkedIn" ? Linkedin :
                  link.label === "Phone" ? Phone : Mail;

                return (
                  <a
                    key={link.label}
                    href={link.href}
                    target="_blank"
                    rel="noreferrer"
                    className="w-10 h-10 rounded-full bg-white/15 hover:bg-white text-white hover:text-[#4f6cf7] flex items-center justify-center transition-all duration-200"
                    title={link.label}
                  >
                    <Icon className="w-4 h-4" />
                  </a>
                );
              })}
            </div>
          </motion.div>

          {/* ── Right Column: Photo with Floating Stat Badges ────────────── */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 flex justify-center lg:justify-end relative py-6"
          >
            <div className="relative w-[280px] sm:w-[320px] aspect-square">
              {/* Photo Frame Container (Square with rounded corners) */}
              <div
                className="relative w-full h-full rounded-[2rem] overflow-hidden shadow-2xl bg-white/20 backdrop-blur-sm p-2.5"
                style={{
                  border: "2px solid rgba(255, 255, 255, 0.4)",
                  boxShadow: "0 20px 50px rgba(0, 0, 0, 0.25)"
                }}
              >
                <div className="relative w-full h-full rounded-[1.6rem] overflow-hidden bg-slate-100">
                  <Image
                    src="/profile.png"
                    alt="Muhammad Zain Farrukh"
                    fill
                    priority
                    className="object-cover object-top"
                    sizes="(max-width: 768px) 280px, 320px"
                  />
                </div>
              </div>

              {/* ── Floating Badge 1: Top Right Trophy ────────────────────── */}
              <motion.div
                animate={{ y: [0, -5, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -top-3 -right-3 bg-white rounded-2xl p-3 shadow-xl flex items-center justify-center z-20"
                style={{ boxShadow: "0 10px 30px rgba(0, 0, 0, 0.15)" }}
              >
                <div className="w-10 h-10 rounded-xl bg-amber-50 flex items-center justify-center text-amber-500">
                  <Trophy className="w-5 h-5 fill-amber-400 text-amber-500" />
                </div>
              </motion.div>

              {/* ── Floating Badge 2: Mid Left Years Experience ──────────── */}
              <motion.div
                animate={{ y: [0, 6, 0] }}
                transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                className="absolute top-1/3 -left-6 sm:-left-8 bg-white rounded-2xl px-4 py-2.5 shadow-xl flex items-center gap-2.5 z-20"
                style={{ boxShadow: "0 10px 30px rgba(0, 0, 0, 0.15)" }}
              >
                <span className="font-display font-black text-2xl text-[#0284c7]">
                  1+
                </span>
                <div className="flex flex-col text-left">
                  <span className="text-[10px] font-extrabold text-slate-800 uppercase tracking-tight leading-none">Years of</span>
                  <span className="text-[10px] font-bold text-slate-500 leading-tight">Experience</span>
                </div>
              </motion.div>

              {/* ── Floating Badge 3: Bottom Right RTSP Projects ─────────── */}
              <motion.div
                animate={{ y: [0, -6, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
                className="absolute -bottom-4 -right-4 bg-white rounded-2xl px-4 py-2.5 shadow-xl flex items-center gap-2.5 z-20"
                style={{ boxShadow: "0 10px 30px rgba(0, 0, 0, 0.15)" }}
              >
                <span className="font-display font-black text-2xl text-[#ff4d30]">
                  50+
                </span>
                <div className="flex flex-col text-left">
                  <span className="text-[10px] font-extrabold text-slate-800 uppercase tracking-tight leading-none">RTSP Feeds</span>
                  <span className="text-[10px] font-bold text-slate-500 leading-tight">40 FPS Model</span>
                </div>
              </motion.div>

              {/* Circular Rotating Text Decal */}
              <div className="absolute -bottom-8 -left-8 hidden sm:flex items-center justify-center w-24 h-24 pointer-events-none opacity-80 z-10">
                <svg className="w-full h-full animate-spin-slow" viewBox="0 0 100 100">
                  <path
                    id="textCircle"
                    d="M 50, 50 m -37, 0 a 37,37 0 1,1 74,0 a 37,37 0 1,1 -74,0"
                    fill="none"
                  />
                  <text className="text-[8px] font-bold fill-white tracking-[0.18em] uppercase">
                    <textPath href="#textCircle">
                      • AI Systems Engineer • Zain •
                    </textPath>
                  </text>
                </svg>
              </div>

            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
