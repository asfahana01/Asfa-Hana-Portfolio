import React from "react";
import { motion } from "framer-motion";
import { personalInfo } from "../../data/personalInfo";

const About = () => {
  return (
    <section
      id="about"
      className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8 lg:px-12 border-b border-[#806C79]/35 cursor-default pb-20"
    >
      <motion.h2
        initial={{ opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false, amount: 0.2 }}
        transition={{ type: "spring", stiffness: 100, damping: 20 }}
        className="text-white text-3xl md:text-4xl m-auto md:text-center mt-14 font-outfit"
      >
        <span className="text-[#F0D9E4] font-bold">A</span>bout Me
      </motion.h2>

      <div className="mt-12 space-y-12">
        {personalInfo.aboutSections.map((item, idx) => (
          <motion.div
            key={item.title}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: false, amount: 0.15 }}
            variants={{
              visible: { transition: { staggerChildren: 0.1 } },
            }}
            className="md:flex justify-between items-start gap-8"
          >
            {/* Left Side: Bebas Neue Title */}
            <motion.div
              variants={{
                hidden: { opacity: 0, x: -28 },
                visible: { opacity: 1, x: 0 },
              }}
              transition={{ type: "spring", stiffness: 100, damping: 20 }}
              className="md:w-72 font-bebas text-4xl md:text-5xl text-white font-bold md:mb-0 mb-5 shrink-0"
            >
              <h3 className="uppercase tracking-tight">
                {item.title.split(" ")[0]}{" "}
                <span className="text-[#F0D9E4]">
                  {item.title.split(" ").slice(1).join(" ")}
                </span>
              </h3>
            </motion.div>

            {/* Right Side: Content with vertical divider */}
            <motion.div
              variants={{
                hidden: { opacity: 0, x: 28 },
                visible: { opacity: 1, x: 0 },
              }}
              transition={{ type: "spring", stiffness: 100, damping: 20 }}
              className="md:flex-1 relative md:pl-6"
            >
              <div className="absolute left-0 top-1 bottom-1 w-[1.5px] bg-gradient-to-b from-[#F0D9E4]/65 via-[#C1A0AC]/35 to-transparent hidden md:block" />
              <p className="text-[#C1A0AC] font-outfit text-base md:text-lg leading-relaxed">
                {item.content}
              </p>
            </motion.div>
          </motion.div>
        ))}
      </div>

      {/* Verified Highlights Row */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false, amount: 0.2 }}
        transition={{ duration: 0.6 }}
        className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-14"
      >
        {personalInfo.aboutHighlights.map((stat) => (
          <div
            key={stat.label}
            className="rounded-2xl bg-[#4A3F4B]/30 border border-[#806C79]/40 p-5 text-center hover:border-[#F0D9E4]/50 transition-colors duration-300"
          >
            <p className="font-bebas text-4xl text-[#F0D9E4] tracking-wide">
              {stat.value}
            </p>
            <p className="font-outfit text-xs uppercase tracking-widest text-[#C1A0AC] mt-1">
              {stat.label}
            </p>
          </div>
        ))}
      </motion.div>
    </section>
  );
};

export default About;
