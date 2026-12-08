import React from "react";
import { motion } from "framer-motion";
import { Award, Bug, CheckCircle2, Code2, Medal, Sparkles, Trophy, Users } from "lucide-react";
import { experiencesData } from "../../data/experience";
import { achievementsData } from "../../data/achievements";

const achievementIcons = {
  code: Code2,
  trophy: Trophy,
  award: Award,
  medal: Medal,
  sparkles: Sparkles,
  bug: Bug,
  check: CheckCircle2,
  users: Users,
};

const Experience = () => {
  return (
    <section
      id="experience"
      className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8 lg:px-12 border-b border-[#806C79]/35 cursor-default pb-20"
    >
      <motion.h2
        initial={{ opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false, amount: 0.2 }}
        transition={{ type: "spring", stiffness: 100, damping: 20 }}
        className="text-white text-3xl md:text-4xl m-auto md:text-center mt-14 font-outfit"
      >
        <span className="text-[#F0D9E4] font-bold">E</span>xperience
      </motion.h2>

      {/* Timeline List */}
      <div className="my-14 space-y-12 relative">
        {experiencesData.map((exp, idx) => (
          <motion.div
            key={`${exp.organization}-${idx}`}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: false, amount: 0.12 }}
            variants={{
              visible: { transition: { staggerChildren: 0.08 } },
            }}
            className="md:flex justify-between items-start gap-8 p-6 md:p-8 rounded-2xl bg-[#4A3F4B]/20 border border-[#806C79]/35 hover:border-[#F0D9E4]/40 transition-colors duration-300"
          >
            {/* Left Side: Program Type / Label */}
            <motion.div
              variants={{
                hidden: { opacity: 0, x: -24 },
                visible: { opacity: 1, x: 0 },
              }}
              transition={{ type: "spring", stiffness: 100, damping: 20 }}
              className="md:w-1/4 mb-4 md:mb-0 shrink-0"
            >
              <span className="inline-block px-3 py-1 rounded-full bg-[#16131F] border border-[#806C79]/50 text-[#F0D9E4] text-xs font-outfit uppercase tracking-wider mb-2">
                {exp.type}
              </span>
              <p className="text-[#C1A0AC] font-outfit text-sm">{exp.duration}</p>
            </motion.div>

            {/* Right Side: Role, Org, Description & Tags */}
            <motion.div
              variants={{
                hidden: { opacity: 0, x: 24 },
                visible: { opacity: 1, x: 0 },
              }}
              transition={{ type: "spring", stiffness: 100, damping: 20 }}
              className="md:w-3/4"
            >
              <h3 className="text-white font-bold text-xl md:text-2xl font-outfit">
                {exp.role}{" "}
                <span className="text-[#F0D9E4]">— {exp.organization}</span>
              </h3>
              <p className="text-[#C1A0AC] mt-3 leading-relaxed font-outfit text-sm md:text-base">
                {exp.description}
              </p>

              <div className="flex flex-wrap gap-2.5 mt-5">
                {exp.tags.map((tag) => (
                  <motion.span
                    key={tag}
                    whileHover={{
                      scale: 1.06,
                      backgroundColor: "#F0D9E4",
                      color: "#16131F",
                    }}
                    transition={{ type: "spring", stiffness: 300, damping: 16 }}
                    className="px-3.5 py-1 bg-[#16131F]/80 border border-[#806C79]/45 text-[#F0D9E4] rounded-full text-xs font-medium font-outfit transition-colors duration-200"
                  >
                    {tag}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          </motion.div>
        ))}
      </div>

      {/* Achievements and Activities Subsection */}
      <div id="achievements" className="pt-8 border-t border-[#806C79]/25">
        <motion.h3
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.2 }}
          className="text-white text-2xl md:text-3xl md:text-center font-outfit mb-10"
        >
          <span className="text-[#F0D9E4] font-bold">A</span>chievements &amp; Activities
        </motion.h3>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: false, amount: 0.1 }}
          variants={{
            visible: { transition: { staggerChildren: 0.06 } },
          }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"
        >
          {achievementsData.map((item) => {
            const IconComponent = achievementIcons[item.icon] || Award;
            return (
              <motion.div
                key={item.title}
                variants={{
                  hidden: { opacity: 0, y: 18 },
                  visible: { opacity: 1, y: 0 },
                }}
                whileHover={{ y: -4 }}
                className="p-5 rounded-2xl bg-[#4A3F4B]/25 border border-[#806C79]/40 hover:border-[#F0D9E4]/55 transition-all duration-300 flex flex-col justify-between gap-3"
              >
                <div className="flex items-center justify-between">
                  <span className="w-10 h-10 rounded-xl bg-[#16131F] border border-[#806C79]/50 flex items-center justify-center text-[#F0D9E4]">
                    <IconComponent className="w-5 h-5" />
                  </span>
                  <span className="text-[10px] font-outfit uppercase tracking-widest text-[#C1A0AC]">
                    {item.category}
                  </span>
                </div>
                <div>
                  <h4 className="font-outfit font-bold text-base text-white leading-snug">
                    {item.title}
                  </h4>
                  <p className="font-outfit text-xs text-[#C1A0AC] mt-1.5 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
};

export default Experience;
