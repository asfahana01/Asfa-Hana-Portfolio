import React from "react";
import Navbar from "../components/Navbar/Navbar";
import Hero from "../components/Hero/Hero";
import About from "../components/About/About";
import Skills from "../components/Skills/Skills";
import Projects from "../components/Projects/Projects";
import Experience from "../components/Experience/Experience";
import Education from "../components/Education/Education";
import Contact from "../components/Contact/Contact";
import Social from "../components/Social/Social";
import Footer from "../components/Footer/Footer";
import Floating from "../components/Common/Floating";
import FollowCursor from "../components/Common/FollowCursor";
import PageTransition from "../components/Common/PageTransition";

const HomeMain = ({ isLoading }) => {
  return (
    <PageTransition>
      <div className="min-h-screen bg-[#16131F] text-white">
        <Navbar />
        <main>
          <Hero isLoading={isLoading} />
          <About />
          <Skills />
          <Projects />
          <Experience />
          <Education />
          <Contact />
          <Social />
        </main>
        <Footer />
        <Floating />
        <FollowCursor />
      </div>
    </PageTransition>
  );
};

export default HomeMain;
