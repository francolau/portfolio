import React, { useContext, useState } from "react";
import { WindowContext } from "../../context/WindowContext";

import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

import TitleMove from "../TitleMove/TitleMove";
import SkillContainer from "./Container/SkillContainer";
import Slider from "react-slick";

const STACK_SLIDES = [
  {
    title: "PERN Architecture",
    badge: "5+ yrs · Production Web",
    stack: "PostgreSQL · Express · React / Next.js · Node.js",
    summary: "Scalable relational web platforms, REST APIs, and real-time dashboards.",
  },
  {
    title: "MERN Architecture",
    badge: "5+ yrs · Full Stack SaaS",
    stack: "MongoDB · Express · React · Node.js",
    summary: "End-to-end document-driven products, analytics, and cloud integrations.",
  },
  {
    title: "Cloud & DevOps",
    badge: "Containers & CI/CD",
    stack: "Docker · Kubernetes · Jenkins · GitLab CI/CD · Nginx · AWS",
    summary: "Automated testing, zero-downtime deployments, and infrastructure setup.",
  },
  {
    title: "Backend & Systems",
    badge: "APIs & Desktop / Linux",
    stack: "Python (Django) · Go · PyQt · Linux · Advanced SQL",
    summary: "High-throughput services, embedded Linux lane apps, and process automation.",
  },
  {
    title: "Geospatial & UI State",
    badge: "Maps & Data-Heavy UI",
    stack: "OpenLayers · Cesium · TanStack Query · Zustand · TypeScript",
    summary: "Interactive earth-data mapping and resilient client-side state management.",
  },
];

const FILTERS = ["All", "Frontend", "Backend & Systems", "DevOps & Cloud"];

const TECH_TAGS = [
  { name: "Next.js", category: "Frontend" },
  { name: "React", category: "Frontend" },
  { name: "TypeScript", category: "Frontend" },
  { name: "TanStack Query", category: "Frontend" },
  { name: "Tailwind CSS", category: "Frontend" },
  { name: "Zustand", category: "Frontend" },
  { name: "Bootstrap", category: "Frontend" },
  { name: "OpenLayers", category: "Frontend" },
  { name: "Cesium", category: "Frontend" },
  { name: "ChartJS", category: "Frontend" },
  { name: "Node.js", category: "Backend & Systems" },
  { name: "Express", category: "Backend & Systems" },
  { name: "Django", category: "Backend & Systems" },
  { name: "Go", category: "Backend & Systems" },
  { name: "Python", category: "Backend & Systems" },
  { name: "PyQt", category: "Backend & Systems" },
  { name: "PostgreSQL", category: "Backend & Systems" },
  { name: "MongoDB", category: "Backend & Systems" },
  { name: "Docker", category: "DevOps & Cloud" },
  { name: "Kubernetes", category: "DevOps & Cloud" },
  { name: "Jenkins", category: "DevOps & Cloud" },
  { name: "GitLab CI/CD", category: "DevOps & Cloud" },
  { name: "Nginx", category: "DevOps & Cloud" },
  { name: "AWS", category: "DevOps & Cloud" },
  { name: "Linux", category: "DevOps & Cloud" },
  { name: "Git", category: "DevOps & Cloud" },
  { name: "Jira", category: "DevOps & Cloud" },
  { name: "Notion", category: "DevOps & Cloud" },
];

const Skills = () => {
  const { windowSize } = useContext(WindowContext);
  const [activeFilter, setActiveFilter] = useState("All");

  const settings = {
    dots: false,
    autoplay: true,
    infinite: true,
    slidesToShow: windowSize.width < 940 ? 1 : 2,
    slidesToScroll: 1,
  };

  const filteredTags =
    activeFilter === "All"
      ? TECH_TAGS
      : TECH_TAGS.filter((t) => t.category === activeFilter);

  return (
    <div
      data-section-root="true"
      className="mt-4 min-h-[500px] w-full pt-6 pb-32 relative flex flex-col items-center"
      id="skills"
    >
      {windowSize.width < 940 ? (
        <h2 className="font-rubikmono text-2xl text-[#fd0] tracking-wider mb-6">
          SKILLS
        </h2>
      ) : (
        <TitleMove title={"SKILLS"} />
      )}

      <section className="w-[82%] extra:w-[92%] pr-44 extra:pr-0 mx-auto relative mt-10 z-10">
        <Slider {...settings}>
          {STACK_SLIDES.map((item) => (
            <SkillContainer
              key={item.title}
              title={item.title}
              badge={item.badge}
              stack={item.stack}
              summary={item.summary}
            />
          ))}
        </Slider>

        {/* Unified minimal filter bar + individual tech tags directly below the carousel */}
        <div className="mt-10 flex flex-col items-center">
          <div className="flex flex-wrap justify-center gap-2 mb-5">
            {FILTERS.map((filter) => (
              <button
                key={filter}
                type="button"
                onClick={() => setActiveFilter(filter)}
                className={`font-firamono text-xs px-3.5 py-1.5 rounded-full border transition cursor-pointer ${
                  activeFilter === filter
                    ? "bg-[#fd0] text-[#011627] border-[#fd0] font-semibold"
                    : "bg-[#072c4b]/40 text-gray-300 border-[#0b426e] hover:border-[#fd0]/60 hover:text-white"
                }`}
              >
                {filter}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap justify-center gap-2 max-w-[820px]">
            {filteredTags.map((tag) => (
              <span
                key={tag.name}
                className="font-firamono text-xs px-3 py-1 rounded-md bg-[#011627]/80 border border-[#0b426e] text-gray-200 hover:border-[#fd0]/60 transition"
              >
                {tag.name}
              </span>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Skills;
