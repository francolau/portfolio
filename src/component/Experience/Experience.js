import React, { useContext, useState } from "react";
import { WindowContext } from "../../context/WindowContext";
import MainContainer from "../Container/MainContainer";
import TitleMove from "../TitleMove/TitleMove";

const EXPERIENCES = [
  {
    company: "DynaGroup",
    role: "Team Lead / Full Stack Developer & DevOps",
    period: "Oct 2023 – Present",
    current: true,
    summary:
      "Lead the frontend team and contribute across backend architecture, desktop/Linux tooling, and Cloud DevOps automation — coordinating agile releases, unblocking cross-stack dependencies, and standardizing containerized CI/CD workflows.",
    highlights: [
      "Frontend Team Leadership",
      "Cross-Stack Architecture",
      "Linux & Desktop Tooling",
      "Cloud DevOps & Automation",
    ],
    primaryStack: [
      "React",
      "Next.js",
      "TypeScript",
      "Node.js",
      "Python (Django)",
      "Go",
    ],
    extraStack: [
      "PyQt",
      "Python 2.5",
      "PostgreSQL",
      "OpenLayers",
      "Docker",
      "Kubernetes",
      "Nginx",
      "GitLab CI/CD",
      "Linux / Window Manager",
      "Process Automation",
    ],
  },
  {
    company: "Onebric",
    role: "Full Stack Developer",
    period: "Dec 2021 – Apr 2023",
    current: false,
    summary:
      "Owned end-to-end delivery of web investment applications — building responsive React interfaces, REST APIs with Express and MongoDB, AWS integrations, and interactive data visualizations.",
    highlights: ["MERN Stack Delivery", "AWS Services", "Data Visualization"],
    primaryStack: ["React", "Node.js", "Express", "MongoDB", "AWS", "ChartJS"],
    extraStack: [],
  },
  {
    company: "TowerTravel",
    role: "Frontend Developer",
    period: "Jul 2022 – Jan 2023",
    current: false,
    summary:
      "Developed user-facing tourism interfaces with React, Node.js, and Tailwind CSS inside agile Kanban sprints backed by Docker dev environments and Jest unit tests.",
    highlights: ["UI Engineering", "Agile / Kanban", "Unit Testing"],
    primaryStack: ["React", "Node.js", "Tailwind CSS", "Docker", "Jest", "Jira"],
    extraStack: [],
  },
];

const Experience = () => {
  const { windowSize } = useContext(WindowContext);
  const [expandedMap, setExpandedMap] = useState({});

  const toggleStack = (company) => {
    setExpandedMap((prev) => ({ ...prev, [company]: !prev[company] }));
  };

  return (
    <MainContainer width={"100%"} height={"600px"} id={"experience"}>
      {windowSize.width < 940 ? (
        <h2 className="font-rubikmono text-2xl text-[#fd0] tracking-wider mb-6">
          EXPERIENCE
        </h2>
      ) : (
        <TitleMove title={"EXPERIENCE"} />
      )}

      <div className="w-[82%] extra:w-[92%] pr-44 extra:pr-0 mx-auto z-10 mt-10">
        <div className="relative pl-6 sm:pl-4 border-l-2 border-[#0b426e] space-y-6">
          {EXPERIENCES.map((exp) => {
            const isExpanded = !!expandedMap[exp.company];
            const visibleStack = isExpanded
              ? [...exp.primaryStack, ...exp.extraStack]
              : exp.primaryStack;

            return (
              <article
                key={`${exp.company}-${exp.period}`}
                data-aos="fade-up"
                data-aos-duration="500"
                data-aos-offset="100"
                className="relative rounded-xl border border-[#0b426e] bg-[#072c4b]/30 hover:border-[#fd0]/60 transition duration-300 p-6 sm:p-4"
              >
                <span
                  className={`absolute -left-[33px] sm:-left-[25px] top-7 w-4 h-4 rounded-full border-2 border-[#011627] ${
                    exp.current ? "bg-[#fd0]" : "bg-[#0b426e]"
                  }`}
                />

                <div className="flex flex-wrap items-start justify-between gap-2 mb-3">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="font-daysone text-xl sm:text-lg text-[#fd0]">
                        {exp.company}
                      </h3>
                      {exp.current && (
                        <span className="font-firamono text-xs px-2.5 py-0.5 rounded-full bg-green-500/20 text-green-300 border border-green-500/40">
                          Current
                        </span>
                      )}
                    </div>
                    <p className="text-base sm:text-sm font-semibold text-white mt-0.5">
                      {exp.role}
                    </p>
                  </div>
                  <span className="font-firamono text-xs sm:text-[11px] text-gray-300 bg-[#011627]/70 border border-[#0b426e] px-3 py-1 rounded-lg">
                    {exp.period}
                  </span>
                </div>

                <p className="text-sm sm:text-xs text-gray-200 leading-relaxed">
                  {exp.summary}
                </p>

                <div className="flex flex-wrap gap-2 mt-4">
                  {exp.highlights.map((item) => (
                    <span
                      key={item}
                      className="font-firamono text-[11px] px-2.5 py-1 rounded-full bg-[#fd0]/10 border border-[#fd0]/30 text-[#fd0]"
                    >
                      {item}
                    </span>
                  ))}
                </div>

                <div className="flex flex-wrap items-center gap-2 mt-4 pt-3 border-t border-[#0b426e]/60">
                  {visibleStack.map((tech) => (
                    <span
                      key={tech}
                      className="font-firamono text-xs px-2.5 py-1 rounded-md bg-[#011627]/70 border border-[#0b426e] text-gray-200"
                    >
                      {tech}
                    </span>
                  ))}

                  {exp.extraStack.length > 0 && (
                    <button
                      type="button"
                      onClick={() => toggleStack(exp.company)}
                      title={
                        isExpanded
                          ? "Collapse extra technologies"
                          : "Show all technologies"
                      }
                      className="font-firamono text-xs px-2.5 py-1 rounded-md bg-[#fd0]/15 border border-[#fd0]/50 text-[#fd0] hover:bg-[#fd0] hover:text-[#011627] transition cursor-pointer"
                    >
                      {isExpanded
                        ? "Show less"
                        : `... (+${exp.extraStack.length})`}
                    </button>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </MainContainer>
  );
};

export default Experience;
