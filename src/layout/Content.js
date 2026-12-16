import React, { useContext } from "react";
import About from "../component/About/About";
import Contact from "../component/Contact/Contact";
import Education from "../component/Education/Education";
import Experience from "../component/Experience/Experience";
import Projects from "../component/Projects/Projects";
import Separator from "../component/Separator/Separator";
import Skills from "../component/Skills/Skills";
import Header from "./Header";

import { WindowContext } from "../context/WindowContext";

const Content = () => {
  const { windowSize } = useContext(WindowContext);
  const sepCount = windowSize.width < 940 ? 6 : 10;

  return (
    <>
      <Header />
      <About />
      <Separator q={6} />
      <Experience />
      <Separator q={sepCount} />
      <Skills />
      <Separator q={sepCount} />
      <Projects />
      <Separator q={sepCount} />
      <Education />
      <Separator q={sepCount} />
      <Contact />
    </>
  );
};

export default Content;
