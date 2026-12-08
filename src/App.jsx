import React, { useState, useEffect } from "react";
import { Route, Routes, useLocation } from "react-router-dom";
import { AnimatePresence } from "framer-motion";
import HomeMain from "./Pages/HomeMain";
import ProjectPage from "./Pages/ProjectPage";
import ScrollToTop from "./components/Common/ScrollToTop";
import Preloader from "./components/Common/Preloader";
import SmoothScroll from "./components/Common/SmoothScroll";
import Chatbot from "./components/Chatbot/Chatbot";

const App = () => {
  const [isLoading, setIsLoading] = useState(true);
  const location = useLocation();

  useEffect(() => {
    if (isLoading) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }
    return () => {
      document.body.style.overflow = "auto";
    };
  }, [isLoading]);

  return (
    <SmoothScroll>
      <AnimatePresence mode="wait">
        {isLoading && <Preloader onComplete={() => setIsLoading(false)} />}
      </AnimatePresence>

      <ScrollToTop />

      <AnimatePresence mode="wait">
        <Routes location={location} key={location.pathname}>
          <Route path="/" element={<HomeMain isLoading={isLoading} />} />
          <Route path="/projects" element={<ProjectPage />} />
          <Route path="*" element={<HomeMain isLoading={isLoading} />} />
        </Routes>
      </AnimatePresence>

      <Chatbot />
    </SmoothScroll>
  );
};

export default App;
