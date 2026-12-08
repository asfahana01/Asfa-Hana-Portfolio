import React from "react";
import NavProject from "../components/Navbar/NavProject";
import ProjectList from "../components/Projects/ProjectList";
import Footer from "../components/Footer/Footer";
import Floating from "../components/Common/Floating";
import FollowCursor from "../components/Common/FollowCursor";
import PageTransition from "../components/Common/PageTransition";

const ProjectPage = () => {
  return (
    <PageTransition>
      <div className="min-h-screen bg-[#16131F] text-white">
        <NavProject />
        <main>
          <ProjectList />
        </main>
        <Footer />
        <Floating />
        <FollowCursor />
      </div>
    </PageTransition>
  );
};

export default ProjectPage;
