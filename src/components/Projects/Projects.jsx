import React from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { ExternalLink, Github, ArrowRight } from "lucide-react";
import { projectsData } from "../../data/projects";
import ImageLoader from "../Common/ImageLoader";

const ProjectCard = ({ project, navigate }) => {
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x, { stiffness: 150, damping: 20 });
  const mouseYSpring = useSpring(y, { stiffness: 150, damping: 20 });

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["7deg", "-7deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-7deg", "7deg"]);

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const xPct = (e.clientX - rect.left) / rect.width - 0.5;
    const yPct = (e.clientY - rect.top) / rect.height - 0.5;
    x.set(xPct);
    y.set(yPct);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={() => navigate("/projects")}
      style={{
        rotateX,
        rotateY,
        transformStyle: "preserve-3d",
      }}
      whileHover={{ y: -8, scale: 1.01 }}
      transition={{ type: "spring", stiffness: 300, damping: 22 }}
      variants={{
        hidden: { opacity: 0, y: 30 },
        visible: { opacity: 1, y: 0 },
      }}
      className="relative group w-full bg-[#4A3F4B]/30 backdrop-blur-md border border-[#806C79]/50 rounded-2xl overflow-hidden shadow-xl transition-all duration-300 hover:border-[#F0D9E4]/55 hover:shadow-[0_20px_40px_rgba(0,0,0,0.55)] cursor-pointer flex flex-col"
    >
      <div
        style={{ transform: "translateZ(40px)", transformStyle: "preserve-3d" }}
        className="w-full h-full flex flex-col"
      >
        {/* Project Cover Preview */}
        <div className="relative h-48 overflow-hidden bg-[#16131F]">
          <ImageLoader
            src={project.coverImage}
            alt={`${project.name} preview`}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          />

          {/* Category badge */}
          <span className="absolute top-3 left-3 z-10 px-2.5 py-1 rounded-full bg-[#16131F]/85 border border-[#806C79]/50 text-[10px] font-outfit uppercase tracking-wider text-[#F0D9E4]">
            {project.category}
          </span>

          {/* Reference-style blurred hover description overlay */}
          <div className="absolute inset-0 bg-[#16131F]/90 backdrop-blur-md opacity-0 group-hover:opacity-100 transition-all duration-400 flex items-center justify-center p-5 z-20">
            <p className="text-[#F0D9E4]/95 text-xs font-outfit leading-relaxed text-center">
              {project.description}
            </p>
          </div>
        </div>

        {/* Card Content */}
        <div
          className="p-5 flex flex-col justify-between flex-1 gap-4"
          style={{ transform: "translateZ(25px)" }}
        >
          <div>
            <h3 className="font-outfit text-xl font-bold text-white group-hover:text-[#F0D9E4] transition-colors duration-300 tracking-tight leading-snug">
              {project.name}
            </h3>
            <p className="text-xs text-[#C1A0AC] font-outfit mt-1.5 line-clamp-2 leading-relaxed">
              {project.description}
            </p>
          </div>

          {/* Bottom Row: Tech Pills + Action Icons */}
          <div className="flex items-center justify-between gap-3 pt-2 border-t border-[#806C79]/25">
            <div className="flex flex-wrap gap-1.5 flex-1">
              {project.technologies.slice(0, 3).map((tech) => (
                <span
                  key={tech}
                  className="px-2.5 py-0.5 bg-[#16131F]/80 border border-[#806C79]/40 text-[#C1A0AC] rounded-full text-[10px] font-medium font-outfit uppercase tracking-wider group-hover:border-[#F0D9E4]/35 group-hover:text-[#F0D9E4] transition-all duration-300"
                >
                  {tech}
                </span>
              ))}
              {project.technologies.length > 3 && (
                <span className="text-[#806C79] text-[10px] font-outfit self-center ml-0.5 whitespace-nowrap">
                  +{project.technologies.length - 3} more
                </span>
              )}
            </div>

            <div
              className="flex gap-2 z-30 shrink-0"
              onClick={(e) => e.stopPropagation()}
              onMouseDown={(e) => e.stopPropagation()}
              onPointerDown={(e) => e.stopPropagation()}
            >
              {project.liveLink && (
                <a
                  href={project.liveLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${project.name} Live Demo`}
                  title="Live Demo"
                  className="w-8 h-8 rounded-full flex items-center justify-center bg-[#16131F]/90 border border-[#F0D9E4]/40 text-[#F0D9E4] hover:text-[#16131F] hover:bg-[#F0D9E4] transition-all duration-300"
                >
                  <ExternalLink size={14} />
                </a>
              )}
              <a
                href={project.githubLink}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${project.name} GitHub Repository`}
                title="GitHub Repository"
                className="w-8 h-8 rounded-full flex items-center justify-center bg-[#16131F]/90 border border-[#F0D9E4]/40 text-[#F0D9E4] hover:text-[#16131F] hover:bg-[#F0D9E4] transition-all duration-300"
              >
                <Github size={14} />
              </a>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

const Projects = () => {
  const navigate = useNavigate();

  return (
    <section
      id="projects"
      className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8 lg:px-12 border-b border-[#806C79]/35 pb-20 cursor-default perspective-1000"
    >
      <motion.h2
        initial={{ opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false, amount: 0.2 }}
        transition={{ type: "spring", stiffness: 100, damping: 20 }}
        className="font-outfit text-3xl md:text-4xl m-auto text-center mt-14 text-white"
      >
        <span className="text-[#F0D9E4] font-bold">F</span>eatured Projects
      </motion.h2>

      <motion.div
        variants={{
          visible: { transition: { staggerChildren: 0.14 } },
        }}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: false, amount: 0.1 }}
        className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-14"
      >
        {projectsData.slice(0, 4).map((project) => (
          <ProjectCard key={project.id} project={project} navigate={navigate} />
        ))}
      </motion.div>

      <div className="text-center mt-14">
        <motion.button
          type="button"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => navigate("/projects")}
          className="bg-[#F0D9E4] px-8 py-3.5 text-[#16131F] rounded-xl font-bold font-outfit inline-flex items-center gap-2 mx-auto hover:bg-white transition-all duration-300 shadow-[0_0_24px_rgba(240,217,228,0.18)] cursor-pointer"
        >
          <span>View All Projects</span>
          <ArrowRight className="w-5 h-5" />
        </motion.button>
      </div>
    </section>
  );
};

export default Projects;
