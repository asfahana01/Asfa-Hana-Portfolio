import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, ExternalLink, Github } from "lucide-react";
import { projectsData } from "../../data/projects";
import ImageLoader from "../Common/ImageLoader";

const ImageSlider = ({ images = [], name }) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    if (images.length > 0 && currentIndex >= images.length) {
      setCurrentIndex(0);
    }
  }, [images.length, currentIndex]);

  if (!images || images.length === 0) {
    return (
      <div className="relative w-full aspect-video flex items-center justify-center bg-[#4A3F4B]/30 rounded-xl border border-[#806C79]/40">
        <span className="text-[#C1A0AC] font-outfit text-sm">
          Visual placeholder
        </span>
      </div>
    );
  }

  const nextImage = (e) => {
    e?.preventDefault();
    e?.stopPropagation();
    setCurrentIndex((prev) => (prev + 1) % images.length);
  };

  const prevImage = (e) => {
    e?.preventDefault();
    e?.stopPropagation();
    setCurrentIndex((prev) => (prev - 1 + images.length) % images.length);
  };

  return (
    <div className="relative group/slider w-full overflow-hidden rounded-2xl border border-[#806C79]/50 bg-[#16131F] shadow-2xl">
      <AnimatePresence mode="wait">
        {/\.(mp4|webm|ogg)(\?.*)?$/i.test(images[currentIndex]) ? (
          <motion.video
            key={`${name}-${currentIndex}`}
            src={images[currentIndex]}
            autoPlay
            muted
            controls
            playsInline
            preload="auto"
            className="w-full aspect-video object-cover bg-[#16131F]"
            aria-label={`${name} demo video`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          />
        ) : (
          <ImageLoader
            key={`${name}-${currentIndex}`}
            src={images[currentIndex]}
            alt={`${name} visual ${currentIndex + 1}`}
            className="w-full aspect-video"
            objectFit={currentIndex === 0 ? "cover" : "contain"}
          />
        )}
      </AnimatePresence>

      {images.length > 1 && (
        <>
          <div className="absolute inset-0 flex items-center justify-between p-4 opacity-70 group-hover/slider:opacity-100 transition-opacity duration-300 pointer-events-none">
            <button
              type="button"
              onClick={prevImage}
              aria-label="Previous slide"
              className="pointer-events-auto p-2 rounded-full bg-[#16131F]/80 border border-[#806C79]/50 text-[#F0D9E4] hover:bg-[#F0D9E4] hover:text-[#16131F] transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={nextImage}
              aria-label="Next slide"
              className="pointer-events-auto p-2 rounded-full bg-[#16131F]/80 border border-[#806C79]/50 text-[#F0D9E4] hover:bg-[#F0D9E4] hover:text-[#16131F] transition-colors cursor-pointer"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>

          <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-2">
            {images.map((_, i) => (
              <button
                key={i}
                type="button"
                aria-label={`Slide ${i + 1}`}
                onClick={() => setCurrentIndex(i)}
                className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                  i === currentIndex ? "w-6 bg-[#F0D9E4]" : "w-1.5 bg-[#806C79]"
                }`}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
};

const ProjectList = () => {
  return (
    <div className="min-h-screen bg-transparent pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8 lg:px-12">
        {/* Page Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="pt-4 pb-10 border-b border-[#806C79]/35"
        >
          <p className="text-xs uppercase tracking-[0.3em] text-[#C1A0AC] font-outfit mb-2">
            Selected Works
          </p>
          <h1 className="font-bebas text-5xl sm:text-6xl md:text-7xl text-white tracking-wide">
            ALL <span className="text-[#F0D9E4]">PROJECTS</span>
          </h1>
          <p className="font-outfit text-[#C1A0AC] max-w-2xl mt-2 text-sm md:text-base">
            Full-stack web platforms, Retrieval-Augmented Generation systems,
            and machine learning pipelines built by Asfa Hana.
          </p>
        </motion.div>

        {projectsData.map((project, index) => {
          const isEven = index % 2 === 0;
          return (
            <motion.section
              key={project.id}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: false, amount: 0.15 }}
              className={`flex flex-col ${
                isEven ? "md:flex-row" : "md:flex-row-reverse"
              } items-center gap-10 md:gap-16 py-16 md:py-20 border-b border-[#806C79]/35 last:border-none`}
            >
              {/* Slider */}
              <motion.div
                variants={{
                  hidden: { opacity: 0, x: isEven ? -40 : 40 },
                  visible: { opacity: 1, x: 0 },
                }}
                transition={{ type: "spring", stiffness: 100, damping: 20 }}
                className="w-full md:w-1/2 relative group"
              >
                <ImageSlider
                  images={[project.coverImage, project.architectureImage]}
                  name={project.name}
                />
                <div className="absolute -inset-4 bg-[#F0D9E4]/5 blur-3xl rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-10" />
              </motion.div>

              {/* Details */}
              <motion.div
                variants={{
                  hidden: { opacity: 0, x: isEven ? 40 : -40 },
                  visible: { opacity: 1, x: 0 },
                }}
                transition={{
                  type: "spring",
                  stiffness: 100,
                  damping: 20,
                  staggerChildren: 0.08,
                }}
                className="w-full md:w-1/2 flex flex-col items-start"
              >
                <span className="px-3 py-1 rounded-full bg-[#4A3F4B]/50 border border-[#806C79]/50 text-[#F0D9E4] text-xs font-outfit uppercase tracking-wider mb-3">
                  {project.category}
                </span>

                <h2 className="font-bebas text-4xl sm:text-5xl md:text-6xl text-white mb-3 tracking-wide">
                  {project.name}
                </h2>

                <p className="font-outfit text-[#C1A0AC] text-base md:text-lg leading-relaxed mb-6">
                  {project.description}
                </p>

                {/* Key Features */}
                <div className="mb-7 w-full">
                  <h3 className="text-[#F0D9E4] font-bold mb-3 font-outfit uppercase tracking-wider text-xs">
                    Key Features
                  </h3>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {project.features.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-start gap-2 text-white/90 font-outfit text-sm"
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-[#F0D9E4] mt-2 shrink-0" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Tech Stack */}
                <div className="flex flex-wrap gap-2 mb-7">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1 bg-[#4A3F4B]/40 border border-[#806C79]/50 text-[#F0D9E4] rounded-full text-xs font-medium font-outfit"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Action Buttons */}
                <div className="flex flex-wrap gap-4">
                  {project.liveLink && (
                    <motion.a
                      href={project.liveLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="bg-[#F0D9E4] px-6 py-2.5 text-[#16131F] rounded-xl font-bold font-outfit inline-flex items-center gap-2 transition-colors hover:bg-white"
                    >
                      <ExternalLink className="w-4 h-4" />
                      <span>Live Demo</span>
                    </motion.a>
                  )}
                  <motion.a
                    href={project.githubLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="px-6 py-2.5 border border-[#806C79]/60 bg-[#4A3F4B]/30 text-[#F0D9E4] rounded-xl font-bold font-outfit inline-flex items-center gap-2 hover:bg-[#4A3F4B] hover:border-[#F0D9E4] transition-colors"
                  >
                    <Github className="w-4 h-4" />
                    <span>GitHub</span>
                  </motion.a>
                </div>
              </motion.div>
            </motion.section>
          );
        })}
      </div>
    </div>
  );
};

export default ProjectList;
