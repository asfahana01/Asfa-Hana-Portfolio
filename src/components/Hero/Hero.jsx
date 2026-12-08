import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowDownRight, FileText, Github, Linkedin, Mail, Sparkles } from "lucide-react";
import { personalInfo } from "../../data/personalInfo";
import { useSmoothScroll } from "../Common/SmoothScroll";
import Magnetic from "../Common/Magnetic";

const Hero = ({ isLoading }) => {
  const [roleIndex, setRoleIndex] = useState(0);
  const lenis = useSmoothScroll();

  useEffect(() => {
    const interval = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % personalInfo.roles.length);
    }, 3200);
    return () => clearInterval(interval);
  }, []);

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (!el) return;
    if (lenis) {
      lenis.scrollTo(el, { offset: -80 });
    } else {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  const greeting = "Hello, I am ".split("");
  const nameChars = personalInfo.name.split("");

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.04,
        delayChildren: 0.2,
      },
    },
  };

  const letterVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { type: "spring", damping: 14, stiffness: 120 },
    },
  };

  return (
    <section
      id="home"
      className="grid grid-cols-1 lg:grid-cols-12 items-center gap-12 lg:gap-10 text-white font-outfit max-w-7xl mx-auto px-4 sm:px-6 md:px-8 lg:px-12 border-b border-[#806C79]/35 pt-28 md:pt-36 pb-16 md:pb-24"
    >
      {/* Left Column */}
      <div className="lg:col-span-7 flex items-center text-center lg:text-left">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={!isLoading ? "visible" : "hidden"}
          className="flex flex-col items-center lg:items-start w-full"
        >
          {/* Role pill */}
          <motion.div
            variants={{
              hidden: { opacity: 0, y: 16 },
              visible: { opacity: 1, y: 0 },
            }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#4A3F4B]/50 border border-[#806C79]/50 mb-6"
          >
            <Sparkles className="w-3.5 h-3.5 text-[#F0D9E4]" />
            <div className="h-5 overflow-hidden flex items-center">
              <AnimatePresence mode="wait">
                <motion.span
                  key={personalInfo.roles[roleIndex]}
                  initial={{ y: 14, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: -14, opacity: 0 }}
                  transition={{ duration: 0.35 }}
                  className="text-xs sm:text-sm font-medium text-[#F0D9E4] tracking-wide"
                >
                  {personalInfo.roles[roleIndex]}
                </motion.span>
              </AnimatePresence>
            </div>
          </motion.div>

          {/* Main Name Heading */}
          <h1 className="font-extrabold mb-5 text-white flex flex-wrap justify-center lg:justify-start items-baseline leading-none">
            <span className="flex flex-wrap justify-center lg:justify-start mr-2">
              {greeting.map((char, index) => (
                <motion.span
                  key={`g-${index}`}
                  variants={letterVariants}
                  className="inline-block whitespace-pre text-3xl sm:text-4xl md:text-5xl text-white/90"
                >
                  {char}
                </motion.span>
              ))}
            </span>
            <span className="flex flex-wrap justify-center lg:justify-start text-[#F0D9E4] font-bebas tracking-wide text-6xl sm:text-7xl md:text-8xl">
              {nameChars.map((char, index) => (
                <motion.span
                  key={`n-${index}`}
                  variants={letterVariants}
                  className="inline-block whitespace-pre"
                >
                  {char}
                </motion.span>
              ))}
            </span>
          </h1>

          {/* Full Headline */}
          <motion.p
            variants={{
              hidden: { y: 18, opacity: 0 },
              visible: { y: 0, opacity: 1 },
            }}
            transition={{ duration: 0.7, delay: 0.55 }}
            className="text-sm sm:text-base font-medium text-[#F0D9E4]/90 tracking-wide mb-4"
          >
            {personalInfo.headline}
          </motion.p>

          {/* Introduction Paragraphs */}
          <motion.div
            variants={{
              hidden: { y: 20, opacity: 0 },
              visible: { y: 0, opacity: 1 },
            }}
            transition={{ duration: 0.75, delay: 0.7 }}
            className="space-y-3 text-sm md:text-base text-[#C1A0AC] max-w-2xl leading-relaxed"
          >
            {personalInfo.heroIntro.map((paragraph, i) => (
              <p key={i}>{paragraph}</p>
            ))}
          </motion.div>

          {/* CTA Buttons */}
          <motion.div
            variants={{
              hidden: { y: 20, opacity: 0 },
              visible: { y: 0, opacity: 1 },
            }}
            transition={{ duration: 0.75, delay: 0.85 }}
            className="flex flex-wrap items-center justify-center lg:justify-start gap-3.5 mt-8"
          >
            <Magnetic>
              <button
                type="button"
                onClick={() => scrollToSection("projects")}
                className="bg-[#F0D9E4] px-6 py-3.5 text-[#16131F] rounded-2xl font-bold text-sm md:text-base cursor-pointer transition-all duration-300 hover:bg-white hover:scale-105 active:scale-95 shadow-[0_0_24px_rgba(240,217,228,0.2)] flex items-center gap-2"
              >
                <span>View My Work</span>
                <ArrowDownRight className="w-4 h-4" />
              </button>
            </Magnetic>

            <Magnetic>
              <a
                href={personalInfo.resumePath}
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3.5 rounded-2xl font-bold text-sm md:text-base border border-[#C1A0AC]/60 bg-[#4A3F4B]/40 text-[#F0D9E4] hover:bg-[#4A3F4B] hover:border-[#F0D9E4] transition-all duration-300 flex items-center gap-2"
              >
                <FileText className="w-4 h-4" />
                <span>View Resume</span>
              </a>
            </Magnetic>

            <Magnetic>
              <button
                type="button"
                onClick={() => scrollToSection("contact")}
                className="px-6 py-3.5 rounded-2xl font-semibold text-sm md:text-base border border-[#806C79]/50 text-[#C1A0AC] hover:text-[#F0D9E4] hover:border-[#F0D9E4]/60 transition-all duration-300 cursor-pointer flex items-center gap-2"
              >
                <Mail className="w-4 h-4" />
                <span>Contact Me</span>
              </button>
            </Magnetic>
          </motion.div>

          {/* Direct Social Links */}
          <motion.div
            variants={{
              hidden: { y: 16, opacity: 0 },
              visible: { y: 0, opacity: 1 },
            }}
            transition={{ duration: 0.7, delay: 1 }}
            className="flex items-center gap-4 mt-7"
          >
            <a
              href={personalInfo.social.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub Profile"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#4A3F4B]/35 border border-[#806C79]/40 text-xs font-medium text-[#C1A0AC] hover:text-[#16131F] hover:bg-[#F0D9E4] hover:border-[#F0D9E4] transition-all duration-300"
            >
              <Github className="w-4 h-4" />
              <span>GitHub</span>
            </a>
            <a
              href={personalInfo.social.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn Profile"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#4A3F4B]/35 border border-[#806C79]/40 text-xs font-medium text-[#C1A0AC] hover:text-[#16131F] hover:bg-[#F0D9E4] hover:border-[#F0D9E4] transition-all duration-300"
            >
              <Linkedin className="w-4 h-4" />
              <span>LinkedIn</span>
            </a>
          </motion.div>
        </motion.div>
      </div>

      {/* Right Column: Reference-Inspired Visual Centerpiece */}
      <motion.div
        variants={{
          hidden: { x: 40, opacity: 0, scale: 0.92 },
          visible: { x: 0, opacity: 1, scale: 1 },
        }}
        initial="hidden"
        animate={!isLoading ? "visible" : "hidden"}
        transition={{ type: "spring", stiffness: 60, damping: 16, delay: 0.45 }}
        className="lg:col-span-5 flex justify-center relative py-6"
      >
        <div className="relative w-[290px] sm:w-[340px] md:w-[370px] aspect-[4/4.6] flex items-center justify-center">
          {/* Ambient Glow */}
          <motion.div
            animate={{ scale: [1, 1.08, 1], opacity: [0.25, 0.45, 0.25] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            className="absolute inset-4 bg-[#F0D9E4]/15 blur-[75px] rounded-full -z-10"
          />

          {/* Orbital Dashed Rings */}
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 28, repeat: Infinity, ease: "linear" }}
            className="absolute -inset-4 border border-dashed border-[#C1A0AC]/25 rounded-full pointer-events-none"
          >
            <span className="absolute top-2 left-1/2 -translate-x-1/2 w-2 h-2 rounded-full bg-[#F0D9E4] shadow-[0_0_10px_#F0D9E4]" />
          </motion.div>

          <motion.div
            animate={{ rotate: -360 }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            className="absolute inset-4 border border-dashed border-[#806C79]/30 rounded-full pointer-events-none"
          />

          {/* Glass Crest Card */}
          <div className="relative w-full h-full rounded-3xl bg-gradient-to-br from-[#4A3F4B]/65 via-[#16131F]/90 to-[#4A3F4B]/40 border border-[#806C79]/50 backdrop-blur-xl p-6 sm:p-8 flex flex-col justify-between shadow-[0_24px_60px_rgba(0,0,0,0.55)] overflow-hidden group">
            <div className="flex items-center justify-between">
              <span className="text-[10px] uppercase tracking-[0.28em] text-[#C1A0AC] font-semibold">
                Portfolio • 2026
              </span>
              <span className="px-2.5 py-1 rounded-full bg-[#16131F]/80 border border-[#806C79]/40 text-[10px] text-[#F0D9E4] font-medium">
                CSE • 2023–2027
              </span>
            </div>

            <div className="flex flex-col items-center text-center my-auto">
              <motion.div
                whileHover={{ rotate: 6, scale: 1.05 }}
                transition={{ type: "spring", stiffness: 250, damping: 16 }}
                className="w-28 h-28 sm:w-32 sm:h-32 rounded-3xl bg-[#16131F] border border-[#F0D9E4]/40 flex items-center justify-center shadow-[0_0_35px_rgba(240,217,228,0.16)] mb-5"
              >
                <img
                  src="/icons/logo.svg"
                  alt="Asfa Hana Emblem"
                  className="w-20 h-20 sm:w-24 sm:h-24"
                />
              </motion.div>
              <h2 className="font-bebas text-4xl sm:text-5xl tracking-wider text-white">
                ASFA <span className="text-[#F0D9E4]">HANA</span>
              </h2>
              <p className="text-xs sm:text-sm text-[#C1A0AC] mt-1 font-josefin">
                Full Stack &amp; Generative AI Builder
              </p>
            </div>

            <div className="grid grid-cols-3 gap-2 pt-4 border-t border-[#806C79]/35 text-center">
              <div className="bg-[#16131F]/60 rounded-xl py-2 px-1">
                <p className="font-bebas text-xl text-[#F0D9E4]">8.9</p>
                <p className="text-[10px] text-[#C1A0AC] uppercase tracking-wider">CGPA</p>
              </div>
              <div className="bg-[#16131F]/60 rounded-xl py-2 px-1">
                <p className="font-bebas text-xl text-[#F0D9E4]">200+</p>
                <p className="text-[10px] text-[#C1A0AC] uppercase tracking-wider">LeetCode</p>
              </div>
              <div className="bg-[#16131F]/60 rounded-xl py-2 px-1">
                <p className="font-bebas text-xl text-[#F0D9E4]">MERN</p>
                <p className="text-[10px] text-[#C1A0AC] uppercase tracking-wider">&amp; RAG AI</p>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
};

export default Hero;
