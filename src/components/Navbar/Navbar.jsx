import React, { useState, useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { useNavigate, useLocation } from "react-router-dom";
import Magnetic from "../Common/Magnetic";
import { useSmoothScroll } from "../Common/SmoothScroll";
import useScrollProgress from "../../hooks/useScrollProgress";

const Navbar = () => {
  const scrollProgress = useScrollProgress();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const lenis = useSmoothScroll();
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (location.pathname !== "/") return undefined;

    const sections = ["home", "about", "skills", "projects", "experience", "education", "contact"];
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: "-35% 0px -50% 0px" }
    );

    sections.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [location.pathname]);

  const navItems = [
    { id: "about", label: "About" },
    { id: "skills", label: "Skills" },
    { id: "projects", label: "Projects" },
    { id: "experience", label: "Experience" },
    { id: "education", label: "Education" },
    { id: "contact", label: "Contact" },
  ];

  const handleNavClick = (id) => {
    setIsMenuOpen(false);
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
    setIsMenuOpen(false);
    if (location.pathname !== "/") {
      navigate("/");
      return;
    }
    if (lenis) {
      lenis.scrollTo(0);
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <>
      <nav className="fixed top-0 left-0 w-full z-[100] transition-all duration-500 font-outfit px-4 md:px-0 mt-0 md:mt-2">
        <div
          className={`mx-auto transition-all duration-500 flex justify-between items-center relative ${
            scrolled
              ? "max-w-5xl bg-[#16131F]/85 backdrop-blur-xl border border-[#806C79]/35 py-3 px-6 md:px-8 rounded-full shadow-[0_16px_40px_rgba(0,0,0,0.5)] mt-4"
              : "max-w-7xl bg-transparent py-5 px-4 sm:px-6 md:px-8 lg:px-12"
          }`}
        >
          {/* Logo & Name on Left */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="flex items-center"
          >
            <Magnetic>
              <button
                type="button"
                onClick={scrollToTop}
                className="flex items-center gap-3 cursor-pointer group focus:outline-none"
                aria-label="Scroll to top"
              >
                <img
                  src="/icons/logo.svg"
                  alt="Asfa Hana Logo"
                  className="w-9 h-9 md:w-10 md:h-10 rounded-xl transition-transform duration-300 group-hover:rotate-6"
                />
                <span className="font-bebas text-2xl tracking-wider text-white group-hover:text-[#F0D9E4] transition-colors">
                  ASFA <span className="text-[#F0D9E4]">HANA</span>
                </span>
              </button>
            </Magnetic>
          </motion.div>

          {/* Desktop Links */}
          <ul className="hidden md:flex items-center gap-6 lg:gap-8">
            {navItems.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <Magnetic key={item.id}>
                  <motion.li
                    whileHover={{ y: -2 }}
                    className="relative group flex flex-col items-center"
                  >
                    <button
                      type="button"
                      onClick={() => handleNavClick(item.id)}
                      className={`font-medium tracking-wide text-sm transition-colors cursor-pointer px-2 py-1 ${
                        isActive
                          ? "text-[#F0D9E4]"
                          : "text-[#C1A0AC] hover:text-[#F0D9E4]"
                      }`}
                    >
                      {item.label}
                    </button>
                    <span
                      className={`w-1.5 h-1.5 bg-[#F0D9E4] rounded-full mt-0.5 transition-transform duration-300 ${
                        isActive ? "scale-100" : "scale-0 group-hover:scale-100"
                      }`}
                    />
                  </motion.li>
                </Magnetic>
              );
            })}

            <Magnetic>
              <li>
                <button
                  type="button"
                  onClick={() => navigate("/projects")}
                  className="px-4 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider border border-[#806C79]/60 bg-[#4A3F4B]/50 text-[#F0D9E4] hover:bg-[#F0D9E4] hover:text-[#16131F] hover:border-[#F0D9E4] transition-all duration-300 cursor-pointer"
                >
                  All Projects
                </button>
              </li>
            </Magnetic>
          </ul>

          {/* Mobile Toggle Button */}
          <div className="md:hidden flex items-center">
            <button
              type="button"
              onClick={() => setIsMenuOpen(true)}
              aria-label="Open navigation menu"
              className="text-[#F0D9E4] p-2 hover:bg-[#4A3F4B]/50 rounded-full transition-colors cursor-pointer"
            >
              <Menu size={26} />
            </button>
          </div>

          {/* Integrated Scroll Progress Bar inside Floating Pill */}
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: scrollProgress / 100 }}
            style={{ originX: 0 }}
            className={`absolute bottom-0 left-[8%] right-[8%] h-[1.5px] bg-gradient-to-r from-[#806C79] via-[#C1A0AC] to-[#F0D9E4] transition-opacity duration-500 ${
              scrolled ? "opacity-100" : "opacity-0"
            }`}
          />
        </div>
      </nav>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, x: "100%" }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: "100%" }}
            transition={{ type: "spring", damping: 30, stiffness: 220 }}
            className="fixed inset-0 bg-[#16131F]/98 backdrop-blur-3xl z-[200] md:hidden flex flex-col p-8 overflow-y-auto"
          >
            <div className="flex justify-between items-center mb-12">
              <button
                type="button"
                onClick={scrollToTop}
                className="flex items-center gap-3 cursor-pointer"
              >
                <img src="/icons/logo.svg" alt="Asfa Hana Logo" className="w-10 h-10 rounded-xl" />
                <span className="font-bebas text-2xl tracking-wider text-white">
                  ASFA <span className="text-[#F0D9E4]">HANA</span>
                </span>
              </button>
              <button
                type="button"
                onClick={() => setIsMenuOpen(false)}
                aria-label="Close navigation menu"
                className="text-[#C1A0AC] hover:text-[#F0D9E4] transition-colors p-2 cursor-pointer"
              >
                <X size={30} />
              </button>
            </div>

            <motion.ul
              variants={{
                show: { transition: { staggerChildren: 0.08, delayChildren: 0.15 } },
              }}
              initial="hidden"
              animate="show"
              className="flex flex-col gap-5"
            >
              {navItems.map((item) => (
                <motion.li
                  key={item.id}
                  variants={{
                    hidden: { opacity: 0, x: 24 },
                    show: { opacity: 1, x: 0 },
                  }}
                >
                  <button
                    type="button"
                    onClick={() => handleNavClick(item.id)}
                    className="text-4xl font-bebas tracking-wider text-[#C1A0AC] hover:text-[#F0D9E4] transition-colors uppercase cursor-pointer block text-left"
                  >
                    {item.label}
                  </button>
                </motion.li>
              ))}
              <motion.li
                variants={{
                  hidden: { opacity: 0, x: 24 },
                  show: { opacity: 1, x: 0 },
                }}
                className="pt-4"
              >
                <button
                  type="button"
                  onClick={() => {
                    setIsMenuOpen(false);
                    navigate("/projects");
                  }}
                  className="px-6 py-3 rounded-xl bg-[#F0D9E4] text-[#16131F] font-outfit font-bold text-base uppercase tracking-wider cursor-pointer"
                >
                  View All Projects
                </button>
              </motion.li>
            </motion.ul>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.7 }}
              className="mt-auto pt-8 border-t border-[#806C79]/30"
            >
              <p className="text-[#806C79] text-xs tracking-[0.2em] uppercase">
                © {new Date().getFullYear()} Asfa Hana
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
