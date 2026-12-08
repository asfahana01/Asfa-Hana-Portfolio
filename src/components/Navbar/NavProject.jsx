import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft } from "lucide-react";
import Magnetic from "../Common/Magnetic";
import useScrollProgress from "../../hooks/useScrollProgress";

const NavProject = () => {
  const scrollProgress = useScrollProgress();
  const navigate = useNavigate();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 280);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8 lg:px-12 py-8 flex items-center justify-between">
        <motion.button
          type="button"
          initial={{ x: -20, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          whileHover={{ x: -4 }}
          onClick={() => navigate("/")}
          className="flex text-white font-outfit items-center cursor-pointer w-fit gap-3 group"
        >
          <div className="w-10 h-10 rounded-full border border-[#806C79]/60 bg-[#4A3F4B]/30 flex items-center justify-center group-hover:bg-[#F0D9E4] group-hover:border-[#F0D9E4] transition-all duration-300">
            <ArrowLeft
              size={18}
              className="text-[#F0D9E4] group-hover:text-[#16131F] transition-colors duration-300"
            />
          </div>
          <span className="text-base md:text-lg font-medium tracking-tight text-[#F0D9E4]">
            Back to Portfolio
          </span>
        </motion.button>

        <div className="flex items-center gap-2.5">
          <img src="/icons/logo.svg" alt="Asfa Hana" className="w-8 h-8 rounded-lg" />
          <span className="font-bebas text-xl tracking-wider text-white hidden sm:inline">
            ASFA <span className="text-[#F0D9E4]">HANA</span>
          </span>
        </div>
      </div>

      {/* Floating Back Button - Desktop Only */}
      <AnimatePresence>
        {scrolled && (
          <div className="fixed top-10 right-10 z-[1001] hidden md:block">
            <Magnetic>
              <motion.button
                type="button"
                initial={{ scale: 0, opacity: 0, y: -40 }}
                animate={{ scale: 1, opacity: 1, y: 0 }}
                exit={{ scale: 0, opacity: 0, y: -40 }}
                whileHover={{ scale: 1.05, y: -3 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => navigate("/")}
                className="bg-[#16131F]/80 backdrop-blur-xl border border-[#806C79]/50 text-white px-5 py-2.5 rounded-2xl font-bold shadow-[0_20px_40px_rgba(0,0,0,0.45)] cursor-pointer flex items-center gap-3 group hover:border-[#F0D9E4]/60 transition-colors"
              >
                <div className="w-9 h-9 rounded-full bg-[#F0D9E4] text-[#16131F] flex items-center justify-center">
                  <ArrowLeft size={17} />
                </div>
                <span className="font-outfit tracking-widest text-xs uppercase text-[#F0D9E4]">
                  Back
                </span>
              </motion.button>
            </Magnetic>
          </div>
        )}
      </AnimatePresence>

      {/* Scroll Progress Bar */}
      <motion.div
        initial={{ scaleX: 0 }}
        animate={{ scaleX: scrollProgress / 100 }}
        style={{ originX: 0 }}
        className="fixed top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-[#806C79] via-[#C1A0AC] to-[#F0D9E4] z-[1000]"
      />
    </>
  );
};

export default NavProject;
