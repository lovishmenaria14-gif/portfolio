
import CustomCursor from "./components/CustomCursor";
import IntroAnimation from "./components/IntroAnimation";
import Navbar from "./components/Navbar";
import ParticlesBackground from "./components/ParticlesBackground";
import About from "./sections/About";
import Contact from "./sections/Contact";
import Experience from "./sections/Experience";
import Footer from "./sections/Footer";
import Home from "./sections/Home";
import Project from "./sections/Projects";
import Skills from "./sections/Skills";
import Testimonials from "./sections/Testimonials";
import Sponsor from "./sections/Sponsor";
import React, { useState } from "react";

export default function App() {
  const [introDone, setIntroDone] = useState(false);

  return (
    <>
      <div className="relative gradient text-white">
        <CustomCursor />
        <Navbar />
        <Home />
        <About />
        <Skills />
        <Project />
        <Experience />
        <Testimonials />

        {/* GitHub Sponsors Section */}
        <Sponsor />

        <Contact />
        <Footer />
      </div>

      {!introDone && (
        <IntroAnimation onFinish={() => setIntroDone(true)} />
      )}
    </>
  );
}
