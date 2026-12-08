import React from "react";
import { motion } from "framer-motion";
import { Github, Linkedin } from "lucide-react";
import { personalInfo } from "../../data/personalInfo";
import Magnetic from "../Common/Magnetic";

const Social = () => {
  return (
    <section
      id="social"
      className="font-outfit max-w-7xl mx-auto px-4 sm:px-6 md:px-8 lg:px-12 xl:hidden block mt-10 pb-8 border-b border-[#806C79]/35"
    >
      <motion.p
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false }}
        className="font-outfit text-2xl text-center my-4 text-white"
      >
        Connect with <span className="text-[#F0D9E4] font-bold">Me</span>
      </motion.p>
      <p className="text-[#C1A0AC] text-center text-sm mb-4">
        {personalInfo.emailPlaceholder}
      </p>
      <div className="flex justify-center gap-4">
        <Magnetic>
          <a
            href={personalInfo.social.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="w-11 h-11 rounded-full bg-[#4A3F4B]/50 border border-[#806C79]/50 text-[#F0D9E4] flex items-center justify-center hover:bg-[#F0D9E4] hover:text-[#16131F] transition-all duration-300"
          >
            <Github className="w-5 h-5" />
          </a>
        </Magnetic>
        <Magnetic>
          <a
            href={personalInfo.social.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="w-11 h-11 rounded-full bg-[#4A3F4B]/50 border border-[#806C79]/50 text-[#F0D9E4] flex items-center justify-center hover:bg-[#F0D9E4] hover:text-[#16131F] transition-all duration-300"
          >
            <Linkedin className="w-5 h-5" />
          </a>
        </Magnetic>
      </div>
    </section>
  );
};

export default Social;
