import React, { useEffect, useState, useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";

const Preloader = ({ onComplete, speed = "normal" }) => {
  const [percent, setPercent] = useState(0);
  const completedRef = useRef(false);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springConfig = { damping: 25, stiffness: 150 };
  const smoothX = useSpring(mouseX, springConfig);
  const smoothY = useSpring(mouseY, springConfig);

  const rotateX = useTransform(smoothY, [-500, 500], [5, -5]);
  const rotateY = useTransform(smoothX, [-500, 500], [-5, 5]);
  const translateX = useTransform(smoothX, [-500, 500], [-10, 10]);
  const translateY = useTransform(smoothY, [-500, 500], [-10, 10]);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) {
      setPercent(100);
      const timer = setTimeout(() => {
        if (!completedRef.current) {
          completedRef.current = true;
          onComplete();
        }
      }, 250);
      return () => clearTimeout(timer);
    }

    const handleMouseMove = (e) => {
      const { clientX, clientY } = e;
      const { innerWidth, innerHeight } = window;
      mouseX.set(clientX - innerWidth / 2);
      mouseY.set(clientY - innerHeight / 2);
    };

    window.addEventListener("mousemove", handleMouseMove);

    const intervalDuration = speed === "fast" ? 10 : 20;
    const interval = setInterval(() => {
      setPercent((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => {
            if (!completedRef.current) {
              completedRef.current = true;
              onComplete();
            }
          }, speed === "fast" ? 250 : 550);
          return 100;
        }
        return prev + 1;
      });
    }, intervalDuration);

    // Safety fallback so preloader can never hang
    const safetyTimeout = setTimeout(() => {
      if (!completedRef.current) {
        completedRef.current = true;
        onComplete();
      }
    }, 4500);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      clearInterval(interval);
      clearTimeout(safetyTimeout);
    };
  }, [onComplete, speed, mouseX, mouseY]);

  const nameChars = "ASFA HANA".split("");

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{
        y: "-100%",
        opacity: 0,
        transition: {
          duration: 1.0,
          ease: [0.76, 0, 0.24, 1],
          opacity: { duration: 0.7 },
        },
      }}
      className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-[#16131F] text-white overflow-hidden perspective-1000"
    >
      {/* Subtle Grid Background */}
      <motion.div
        style={{ x: translateX, y: translateY, rotateX, rotateY }}
        className="absolute inset-0 z-0 opacity-25"
      >
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#806C7922_1px,transparent_1px),linear-gradient(to_bottom,#806C7922_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]" />
      </motion.div>

      {/* Scanning Line Effect */}
      <motion.div
        animate={{
          top: ["0%", "100%", "0%"],
          opacity: [0, 0.45, 0],
        }}
        transition={{
          duration: 4,
          repeat: Infinity,
          ease: "linear",
        }}
        className="absolute left-0 right-0 h-[100px] bg-gradient-to-b from-transparent via-[#F0D9E4]/10 to-transparent z-10 pointer-events-none"
      />

      <div className="relative flex flex-col items-center z-20 px-4">
        {/* Animated Bracket Decor */}
        <motion.div
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9 }}
          className="absolute -inset-16 pointer-events-none hidden md:block mb-10"
        >
          <div className="absolute top-0 left-0 w-8 h-8 border-t-2 border-l-2 border-[#F0D9E4]/35" />
          <div className="absolute top-0 right-0 w-8 h-8 border-t-2 border-r-2 border-[#F0D9E4]/35" />
          <div className="absolute bottom-0 left-0 w-8 h-8 border-b-2 border-l-2 border-[#F0D9E4]/35" />
          <div className="absolute bottom-0 right-0 w-8 h-8 border-b-2 border-r-2 border-[#F0D9E4]/35" />
        </motion.div>

        {/* Logo Animation with Orbital Progress Ring */}
        <motion.div
          style={{ rotateX, rotateY, x: translateX, y: translateY }}
          initial={{ scale: 0.6, opacity: 0, filter: "blur(16px)" }}
          animate={{ scale: 1, opacity: 1, filter: "blur(0px)" }}
          transition={{ duration: 1.2, ease: [0.23, 1, 0.32, 1] }}
          className="relative mb-12 flex items-center justify-center"
        >
          <svg
            viewBox="0 0 100 100"
            className="w-[170px] h-[170px] md:w-[230px] md:h-[230px] -rotate-90 pointer-events-none"
          >
            <circle
              cx="50"
              cy="50"
              r="46"
              className="stroke-[#4A3F4B]/50 fill-none"
              strokeWidth="1.5"
            />
            <motion.circle
              cx="50"
              cy="50"
              r="46"
              className="stroke-[#F0D9E4] fill-none"
              strokeWidth="2.5"
              strokeLinecap="round"
              pathLength={percent / 100}
              style={{
                filter: "drop-shadow(0 0 8px rgba(240, 217, 228, 0.55))",
              }}
            />
          </svg>

          {/* Sonar Pulse Rings */}
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none overflow-visible z-0">
            {[1, 2, 3].map((i) => (
              <motion.div
                key={i}
                initial={{ scale: 0.75, opacity: 0 }}
                animate={{ scale: 2.5, opacity: [0, 0.25, 0] }}
                transition={{
                  duration: 3.8,
                  repeat: Infinity,
                  delay: i * 1,
                  ease: "easeOut",
                }}
                className="absolute w-40 h-40 md:w-52 md:h-52 border border-[#C1A0AC]/25 rounded-full"
              />
            ))}
          </div>

          <motion.img
            src="/icons/logo.svg"
            alt="Asfa Hana Logo"
            animate={{ y: [0, -8, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="absolute w-20 h-20 md:w-28 md:h-28 object-contain z-10 drop-shadow-[0_0_24px_rgba(240,217,228,0.3)]"
          />

          <motion.div
            animate={{ scale: [1, 1.15, 1], opacity: [0.15, 0.28, 0.15] }}
            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
            className="absolute inset-0 bg-[#F0D9E4]/20 blur-[55px] rounded-full scale-125 z-0"
          />
        </motion.div>

        {/* Staggered Name Animation */}
        <div className="flex flex-col items-center mb-10">
          <div className="flex items-center space-x-1 md:space-x-2.5">
            {nameChars.map((letter, i) => (
              <motion.span
                key={i}
                initial={{ y: 20, opacity: 0, scale: 0.6 }}
                animate={{ y: 0, opacity: 1, scale: 1 }}
                transition={{
                  duration: 0.55,
                  delay: 0.25 + i * 0.06,
                  ease: "backOut",
                }}
                whileHover={{ y: -8, color: "#F0D9E4" }}
                className={`font-bebas text-5xl sm:text-6xl md:text-8xl tracking-tight cursor-default whitespace-pre ${
                  i >= 5 ? "text-[#F0D9E4]" : "text-white"
                }`}
              >
                {letter}
              </motion.span>
            ))}
          </div>

          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ delay: 0.9, duration: 1.2, ease: "circOut" }}
            className="h-[1px] w-full mt-3 bg-gradient-to-r from-transparent via-[#C1A0AC]/70 to-transparent"
          />
        </div>

        {/* Progress Counter */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9 }}
          className="flex flex-col items-center"
        >
          <div className="flex items-center space-x-4">
            <motion.span
              animate={{ opacity: [0.45, 1, 0.45] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="font-outfit text-[10px] md:text-xs text-[#C1A0AC] uppercase tracking-[0.5em] md:tracking-[0.7em]"
            >
              Loading Portfolio
            </motion.span>
            <span className="font-josefin text-xl md:text-2xl text-[#F0D9E4] font-bold tabular-nums">
              {percent}%
            </span>
          </div>

          <div className="w-28 md:w-36 h-[2px] bg-[#4A3F4B]/60 rounded-full mt-3 overflow-hidden">
            <motion.div
              style={{ width: `${percent}%` }}
              className="h-full bg-gradient-to-r from-[#806C79] via-[#C1A0AC] to-[#F0D9E4]"
            />
          </div>
        </motion.div>
      </div>

      {/* Ambient Background Glows & Particles */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden z-0">
        <motion.div
          animate={{
            scale: [1, 1.1, 1],
            opacity: [0.14, 0.24, 0.14],
            x: [0, 40, 0],
            y: [0, -25, 0],
          }}
          transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-[-12%] left-[-12%] w-[50%] h-[50%] bg-[#F0D9E4]/10 blur-[180px] rounded-full"
        />
        <motion.div
          animate={{
            scale: [1, 1.15, 1],
            opacity: [0.12, 0.22, 0.12],
            x: [0, -35, 0],
            y: [0, 35, 0],
          }}
          transition={{ duration: 18, repeat: Infinity, ease: "easeInOut", delay: 2 }}
          className="absolute bottom-[-12%] right-[-12%] w-[50%] h-[50%] bg-[#4A3F4B]/40 blur-[180px] rounded-full"
        />

        {[...Array(10)].map((_, i) => (
          <motion.div
            key={i}
            animate={{
              y: [-20, -100, -20],
              x: [0, i % 2 === 0 ? 25 : -25, 0],
              opacity: [0, 0.45, 0],
              scale: [0.5, 1.2, 0.5],
            }}
            transition={{
              duration: 6 + i * 1.4,
              repeat: Infinity,
              delay: i * 0.4,
              ease: "easeInOut",
            }}
            className="absolute w-[2px] h-[2px] bg-[#F0D9E4]/70 rounded-full"
            style={{
              top: `${12 + i * 8}%`,
              left: `${6 + ((i * 9) % 88)}%`,
              boxShadow: "0 0 10px rgba(240, 217, 228, 0.5)",
            }}
          />
        ))}
      </div>
    </motion.div>
  );
};

export default Preloader;
