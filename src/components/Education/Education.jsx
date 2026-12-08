import React from "react";
import { motion } from "framer-motion";
import { GraduationCap } from "lucide-react";
import { educationData } from "../../data/experience";

const Education = () => {
  return (
    <section
      id="education"
      className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8 lg:px-12 border-b border-[#806C79]/35 cursor-default pb-20"
    >
      <motion.h2
        initial={{ opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false, amount: 0.2 }}
        transition={{ type: "spring", stiffness: 100, damping: 20 }}
        className="text-white text-3xl md:text-4xl m-auto md:text-center mt-14 font-outfit"
      >
        <span className="text-[#F0D9E4] font-bold">E</span>ducation
      </motion.h2>

      <div className="my-14 space-y-8">
        {educationData.map((edu) => (
          <motion.div
            key={edu.institution}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: false, amount: 0.15 }}
            variants={{
              visible: { transition: { staggerChildren: 0.1 } },
            }}
            className="md:flex justify-between items-start gap-8 p-6 md:p-8 rounded-2xl bg-[#4A3F4B]/20 border border-[#806C79]/35 hover:border-[#F0D9E4]/45 transition-colors duration-300"
          >
            {/* Left Side: Duration */}
            <motion.div
              variants={{
                hidden: { opacity: 0, x: -24 },
                visible: { opacity: 1, x: 0 },
              }}
              transition={{ type: "spring", stiffness: 100, damping: 20 }}
              className="md:w-1/4 mb-4 md:mb-0 shrink-0 flex items-center gap-3"
            >
              <span className="p-2.5 rounded-xl bg-[#16131F] border border-[#806C79]/50 text-[#F0D9E4]">
                <GraduationCap className="w-5 h-5" />
              </span>
              <p className="text-[#C1A0AC] font-outfit text-base md:text-lg font-medium">
                {edu.duration}
              </p>
            </motion.div>

            {/* Right Side: Institution & Score */}
            <motion.div
              variants={{
                hidden: { opacity: 0, x: 24 },
                visible: { opacity: 1, x: 0 },
              }}
              transition={{ type: "spring", stiffness: 100, damping: 20 }}
              className="md:w-3/4"
            >
              <h3 className="text-white font-bold text-xl md:text-2xl font-outfit">
                {edu.degree}{" "}
                <span className="text-[#F0D9E4]">@ {edu.institution}</span>
              </h3>
              <div className="inline-flex items-center gap-2 mt-3 px-3.5 py-1 rounded-full bg-[#F0D9E4] text-[#16131F] font-outfit text-sm font-bold">
                <span>
                  {edu.scoreLabel}: {edu.scoreValue}
                </span>
              </div>
              <p className="text-[#C1A0AC] mt-4 leading-relaxed font-outfit text-sm md:text-base">
                {edu.description}
              </p>
            </motion.div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Education;
