import React from "react";
import { motion } from "framer-motion";
import { ArrowUp, Github, Linkedin } from "lucide-react";
import { useLocation, useNavigate } from "react-router-dom";
import { personalInfo } from "../../data/personalInfo";
import { useSmoothScroll } from "../Common/SmoothScroll";

const Footer = () => {
  const lenis = useSmoothScroll();
  const navigate = useNavigate();
  const location = useLocation();

  const handleNav = (id) => {
    if (location.pathname !== "/") {
      navigate(`/#${id}`);
      return;
    }
    const target = document.getElementById(id);
    if (target) {
      if (lenis) {
        lenis.scrollTo(target, { offset: -80 });
      } else {
        target.scrollIntoView({ behavior: "smooth" });
      }
    }
  };

  const scrollToTop = () => {
    if (lenis) {
      lenis.scrollTo(0);
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const links = [
    { id: "about", label: "About" },
    { id: "skills", label: "Skills" },
    { id: "projects", label: "Projects" },
    { id: "experience", label: "Experience" },
    { id: "education", label: "Education" },
    { id: "contact", label: "Contact" },
  ];

  return (
    <footer className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8 lg:px-12 py-10 font-outfit">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false }}
        transition={{ duration: 0.6 }}
        className="flex flex-col md:flex-row items-center justify-between gap-6 pb-8 border-b border-[#806C79]/30"
      >
        <div className="text-center md:text-left">
          <div className="flex items-center justify-center md:justify-start gap-2.5">
            <img src="/icons/logo.svg" alt="Asfa Hana" className="w-8 h-8 rounded-lg" />
            <span className="font-bebas text-2xl tracking-wider text-white">
              ASFA <span className="text-[#F0D9E4]">HANA</span>
            </span>
          </div>
          <p className="text-xs sm:text-sm text-[#C1A0AC] mt-2 max-w-md">
            {personalInfo.tagline}
          </p>
        </div>

        <nav aria-label="Footer navigation" className="flex flex-wrap justify-center gap-5">
          {links.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => handleNav(item.id)}
              className="text-xs sm:text-sm text-[#C1A0AC] hover:text-[#F0D9E4] transition-colors cursor-pointer"
            >
              {item.label}
            </button>
          ))}
          <button
            type="button"
            onClick={() => navigate("/projects")}
            className="text-xs sm:text-sm text-[#F0D9E4] hover:underline cursor-pointer"
          >
            All Projects
          </button>
        </nav>

        <div className="flex items-center gap-3">
          <a
            href={personalInfo.social.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="p-2.5 rounded-full bg-[#4A3F4B]/40 border border-[#806C79]/40 text-[#F0D9E4] hover:bg-[#F0D9E4] hover:text-[#16131F] transition-all duration-300"
          >
            <Github className="w-4 h-4" />
          </a>
          <a
            href={personalInfo.social.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="p-2.5 rounded-full bg-[#4A3F4B]/40 border border-[#806C79]/40 text-[#F0D9E4] hover:bg-[#F0D9E4] hover:text-[#16131F] transition-all duration-300"
          >
            <Linkedin className="w-4 h-4" />
          </a>
          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Back to top"
            title="Back to top"
            className="p-2.5 rounded-full bg-[#F0D9E4] text-[#16131F] hover:bg-white transition-all duration-300 cursor-pointer"
          >
            <ArrowUp className="w-4 h-4" />
          </button>
        </div>
      </motion.div>

      <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-[#806C79]">
        <p>Copyright © {new Date().getFullYear()} Asfa Hana. All rights reserved.</p>
        <p>Crafted with React, Tailwind CSS, Framer Motion &amp; Lenis</p>
      </div>
    </footer>
  );
};

export default Footer;
