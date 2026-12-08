import React from "react";
import { motion } from "framer-motion";
import {
  Brain,
  Code2,
  Cpu,
  Database,
  Globe,
  Layers,
  Lock,
  Server,
  Sparkles,
  Terminal,
  Wrench,
} from "lucide-react";
import { skillCategories } from "../../data/skills";

const getCategoryIcon = (title) => {
  if (title.includes("Programming")) return Code2;
  if (title.includes("Frontend")) return Globe;
  if (title.includes("Backend")) return Server;
  if (title.includes("Databases")) return Database;
  if (title.includes("Generative AI")) return Brain;
  return Wrench;
};

const getSkillBadgeIcon = (name) => {
  if (name.includes("LLM") || name.includes("RAG") || name.includes("Groq"))
    return Sparkles;
  if (name.includes("TensorFlow") || name.includes("Keras") || name.includes("XGBoost"))
    return Cpu;
  if (name.includes("JWT")) return Lock;
  if (name.includes("MongoDB") || name.includes("ChromaDB") || name.includes("Vector"))
    return Database;
  if (name.includes("React") || name.includes("Redux") || name.includes("Vite"))
    return Layers;
  return Terminal;
};

const Skills = () => {
  return (
    <section
      id="skills"
      className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8 lg:px-12 border-b border-[#806C79]/35 cursor-default pb-16"
    >
      <motion.h2
        initial={{ opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false, amount: 0.2 }}
        transition={{ type: "spring", stiffness: 100, damping: 20 }}
        className="text-white text-3xl md:text-4xl m-auto md:text-center mt-14 font-outfit"
      >
        <span className="text-[#F0D9E4] font-bold">T</span>echnologies &amp; Skills
      </motion.h2>

      <div className="my-12 space-y-12">
        {skillCategories.map((section) => {
          const CategoryIcon = getCategoryIcon(section.title);
          return (
            <motion.div
              key={section.title}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: false, amount: 0.1 }}
              variants={{
                visible: { transition: { staggerChildren: 0.05 } },
              }}
              className="md:flex justify-between items-start gap-8"
            >
              {/* Left Category Title (Bebas Neue, matching reference) */}
              <motion.div
                variants={{
                  hidden: { opacity: 0, x: -28 },
                  visible: { opacity: 1, x: 0 },
                }}
                transition={{ type: "spring", stiffness: 100, damping: 20 }}
                className="md:w-72 shrink-0 md:mb-0 mb-6"
              >
                <div className="flex items-center gap-3 mb-2">
                  <span className="p-2 rounded-lg bg-[#4A3F4B]/50 border border-[#806C79]/40 text-[#F0D9E4]">
                    <CategoryIcon className="w-4 h-4" />
                  </span>
                  <span className="text-[10px] uppercase tracking-[0.25em] text-[#806C79] font-outfit">
                    Category
                  </span>
                </div>
                <h3 className="font-bebas text-4xl md:text-5xl text-white font-bold tracking-tight leading-none">
                  {section.title}
                </h3>
              </motion.div>

              {/* Right Skill Items Grid */}
              <div className="md:flex-1 grid grid-cols-2 sm:grid-cols-3 gap-3.5">
                {section.items.map((item) => {
                  const ItemIcon = getSkillBadgeIcon(item.name);
                  return (
                    <motion.div
                      key={item.name}
                      variants={{
                        hidden: { opacity: 0, scale: 0.88 },
                        visible: { opacity: 1, scale: 1 },
                      }}
                      whileHover={{ scale: 1.04, y: -3 }}
                      transition={{ type: "spring", stiffness: 300, damping: 18 }}
                      className="flex items-center gap-3 px-4 py-3 rounded-xl bg-[#4A3F4B]/25 border border-[#806C79]/35 hover:border-[#F0D9E4]/55 hover:bg-[#4A3F4B]/55 transition-colors duration-300 group"
                    >
                      <div className="w-8 h-8 shrink-0 rounded-lg bg-[#16131F] border border-[#806C79]/50 flex items-center justify-center text-[#F0D9E4] group-hover:bg-[#F0D9E4] group-hover:text-[#16131F] transition-colors duration-300">
                        <span className="font-bebas text-sm tracking-wider leading-none">
                          {item.code || <ItemIcon className="w-4 h-4" />}
                        </span>
                      </div>
                      <p className="text-white font-josefin text-sm sm:text-base leading-snug group-hover:text-[#F0D9E4] transition-colors">
                        {item.name}
                      </p>
                    </motion.div>
                  );
                })}
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
};

export default Skills;
