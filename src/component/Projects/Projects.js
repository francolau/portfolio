import React, { useContext } from "react";
import { WindowContext } from "../../context/WindowContext";

import geodeOsu from "../../images/projects/geode-osu.jpg";
import picxVia from "../../images/projects/picx-via.jpg";
import picxLogo from "../../images/projects/picx-logo.png";
import saxParx from "../../images/projects/sax-parx.jpg";
import saxLogo from "../../images/projects/sax-logo.png";
import parxLogo from "../../images/projects/parx-logo.png";
import onebricBanner from "../../images/projects/onebric-banner.png";
import OBlogo from "../../images/projects/OBlogo.svg";

import MainContainer from "../Container/MainContainer";
import TitleMove from "../TitleMove/TitleMove";
import ProjectCards from "./ProjectCards/ProjectCards";

const PROJECTS = [
  {
    name: "GeoDE — GNSS Geodetic Engine",
    type: "Ohio State University · Geospatial Web & Data Visualization",
    banner: geodeOsu,
    bannerFit: "contain-light",
    info: "Open-source GNSS processing and geodetic visualization platform developed with The Ohio State University (Geodesy / Parallel.GAMIT). Built the OpenLayers mapping layer and web workflows to explore high-precision station networks and NSRS alignment.",
    tech: ["OpenLayers", "React", "Django", "PostgreSQL", "GNSS / GAMIT"],
    links: [
      {
        label: "GPS World Article",
        url: "https://www.gpsworld.com/aligning-non-noaa-cors-to-the-new-nsrs/",
      },
      {
        label: "GitHub",
        url: "https://github.com/demiangomez/geode",
      },
    ],
  },
  {
    name: "PICx — Linux Highway Toll System",
    type: "DynaGroup · Linux Lane Software & Digital Payments",
    banner: picxVia,
    logos: [picxLogo],
    info: "Configurable toll-lane control and billing software running under Linux on field hardware (DAC barriers, PLC controllers, and automated lanes). Contributed across legacy Python 2.5 / PyQt desktop interfaces, Linux Window Manager operation, and MercadoPago & EKTEC digital payment integrations.",
    tech: [
      "Python 2.5",
      "PyQt",
      "Linux / WM",
      "React",
      "MercadoPago",
      "EKTEC",
    ],
    links: [
      {
        label: "PICx Details",
        url: "http://www.dynagroup.com.ar/peaje.php",
      },
    ],
  },
  {
    name: "SAx & PARx — Access & Smart Parking",
    type: "DynaGroup · Real-Time Web Suites & Automated Billing",
    banner: saxParx,
    logos: [saxLogo, parxLogo],
    info: "Modular web administration and resident portals for vehicle/pedestrian access control (SAx) and automated parking management (PARx) — featuring real-time event/photo auditing, antipassback rules, license-plate OCR, QR/RFID kiosks, and containerized CI/CD delivery.",
    tech: ["React", "TypeScript", "Node.js", "Docker", "Nginx", "GitLab CI/CD"],
    links: [
      {
        label: "SAx",
        url: "http://www.dynagroup.com.ar/sax.php",
      },
      {
        label: "PARx",
        url: "http://www.dynagroup.com.ar/parx.php",
      },
    ],
  },
  {
    name: "OneBric — Investment Platform",
    type: "Fintech & PropTech · Full Stack Web App",
    banner: onebricBanner,
    logos: [OBlogo],
    info: "Full-stack real-estate investment platform allowing users to track fractional assets, review returns via interactive ChartJS analytics, and manage portfolios backed by Express, MongoDB, and AWS cloud services.",
    tech: ["React", "Tailwind CSS", "Express", "MongoDB", "AWS", "ChartJS"],
    links: [
      {
        label: "Visit App",
        url: "https://app.onebric.com",
      },
    ],
  },
];

const Projects = () => {
  const { windowSize } = useContext(WindowContext);

  return (
    <MainContainer height={"700px"} width={"100%"} id={"projects"}>
      {windowSize.width < 940 ? (
        <h2 className="font-rubikmono text-2xl text-[#fd0] tracking-wider mb-6">
          PROJECTS
        </h2>
      ) : (
        <TitleMove title={"PROJECTS"} />
      )}

      <div
        data-aos="fade-up"
        data-aos-duration="500"
        data-aos-offset="100"
        className="relative w-[82%] extra:w-[92%] pr-44 extra:pr-0 mx-auto z-10 mt-10"
      >
        <div className="grid grid-cols-2 md:grid-cols-1 gap-7 relative z-10">
          {PROJECTS.map((project) => (
            <ProjectCards
              key={project.name}
              name={project.name}
              type={project.type}
              banner={project.banner}
              bannerFit={project.bannerFit}
              logos={project.logos}
              info={project.info}
              tech={project.tech}
              links={project.links}
            />
          ))}
        </div>
      </div>
    </MainContainer>
  );
};

export default Projects;
