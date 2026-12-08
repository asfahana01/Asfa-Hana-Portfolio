import React from "react";
import { motion } from "framer-motion";
import { personalInfo } from "../../data/personalInfo";
import { Github, Linkedin, Mail } from "lucide-react";

const Floating = () => {
  return (
    <>
      {/* Left side vertical handle */}
      <div className="text-[#C1A0AC] fixed bottom-36 -left-12 rotate-90 hidden xl:flex items-center gap-3 z-30">
        <motion.a
          initial={{ y: 40, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          href="#contact"
          className="font-outfit text-xs tracking-[0.2em] uppercase hover:text-[#F0D9E4] transition-colors flex items-center gap-2"
        >
          <Mail className="w-3.5 h-3.5 -rotate-90" />
          <span>Asfa Hana • Portfolio</span>
        </motion.a>
      </div>

      {/* Right side vertical social icons */}
      <div className="text-[#C1A0AC] fixed top-44 right-3 hidden xl:flex flex-col items-center gap-4 z-30">
        <motion.div
          initial={{ y: -40, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="flex flex-col items-center gap-4"
        >
          <a
            href={personalInfo.social.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="p-2 rounded-full border border-[#806C79]/30 bg-[#16131F]/80 hover:text-[#16131F] hover:bg-[#F0D9E4] hover:border-[#F0D9E4] transition-all duration-300"
          >
            <Github className="w-4 h-4" />
          </a>
          <a
            href={personalInfo.social.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="p-2 rounded-full border border-[#806C79]/30 bg-[#16131F]/80 hover:text-[#16131F] hover:bg-[#F0D9E4] hover:border-[#F0D9E4] transition-all duration-300"
          >
            <Linkedin className="w-4 h-4" />
          </a>
          <div className="w-[1px] h-16 bg-gradient-to-b from-[#806C79] to-transparent" />
        </motion.div>
      </div>
    </>
  );
};

export default Floating;
