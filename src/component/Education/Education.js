import React, { useContext } from "react";
import { WindowContext } from "../../context/WindowContext";
import MainContainer from "../Container/MainContainer";
import TitleMove from "../TitleMove/TitleMove";

const UNIVERSITY = [
  {
    institution: "UADE — Universidad Argentina de la Empresa",
    program: "B.S. in Information Technology Management",
    period: "2026 – Present",
    status: "In Progress",
  },
  {
    institution: "UTN — Universidad Tecnológica Nacional",
    program: "Information Systems Engineering",
    period: "2021 – 2025",
    status: "Core Coursework",
  },
];

const SPECIALIZATIONS = [
  {
    provider: "EducacionIT",
    title: "Cloud DevOps (Docker, Kubernetes & Jenkins) — Advanced",
    year: "2025",
  },
  {
    provider: "CoderHouse",
    title: "Advanced SQL & Database Modeling",
    year: "2024",
  },
  {
    provider: "Neoris / UTN",
    title: "Full Stack Web Development (Laravel, Angular & MySQL)",
    year: "2021",
  },
];

const Education = () => {
  const { windowSize } = useContext(WindowContext);

  return (
    <MainContainer width={"100%"} height={"500px"} id={"education"}>
      {windowSize.width < 940 ? (
        <h2 className="font-rubikmono text-2xl text-[#fd0] tracking-wider mb-6">
          EDUCATION
        </h2>
      ) : (
        <TitleMove title={"EDUCATION"} />
      )}

      <div className="w-[82%] extra:w-[92%] pr-44 extra:pr-0 mx-auto mt-10 z-10">
        <div className="grid grid-cols-2 md:grid-cols-1 gap-8">
          <section
            data-aos="fade-up"
            data-aos-duration="500"
            data-aos-offset="100"
            className="space-y-4"
          >
            <h3 className="font-daysone text-lg text-[#fd0] tracking-wide">
              University
            </h3>
            {UNIVERSITY.map((item) => (
              <div
                key={`${item.institution}-${item.period}`}
                className="rounded-xl border border-[#0b426e] bg-[#072c4b]/30 hover:border-[#fd0]/60 transition duration-300 p-5"
              >
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <h4 className="font-bold text-base text-white">
                    {item.institution}
                  </h4>
                  <span className="font-firamono text-xs text-gray-300 bg-[#011627]/70 border border-[#0b426e] px-2.5 py-0.5 rounded">
                    {item.period}
                  </span>
                </div>
                <p className="text-sm text-gray-200 mt-2 leading-relaxed">
                  {item.program}
                </p>
                {item.status && (
                  <span
                    className={`inline-block font-firamono text-[11px] mt-3 px-2.5 py-0.5 rounded-full border ${
                      item.status === "In Progress"
                        ? "bg-green-500/20 text-green-300 border-green-500/40"
                        : "bg-[#011627]/70 text-gray-300 border-[#0b426e]"
                    }`}
                  >
                    {item.status}
                  </span>
                )}
              </div>
            ))}
          </section>

          <section
            data-aos="fade-up"
            data-aos-duration="500"
            data-aos-offset="100"
            className="space-y-4"
          >
            <h3 className="font-daysone text-lg text-[#fd0] tracking-wide">
              Specializations
            </h3>
            {SPECIALIZATIONS.map((cert) => (
              <div
                key={`${cert.provider}-${cert.year}`}
                className="rounded-xl border border-[#0b426e] bg-[#072c4b]/30 hover:border-[#fd0]/60 transition duration-300 p-5"
              >
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <h4 className="font-bold text-base text-white">
                    {cert.provider}
                  </h4>
                  <span className="font-firamono text-xs text-[#fd0] bg-[#011627]/70 border border-[#0b426e] px-2.5 py-0.5 rounded">
                    {cert.year}
                  </span>
                </div>
                <p className="text-sm text-gray-200 mt-2 leading-relaxed">
                  {cert.title}
                </p>
              </div>
            ))}
          </section>
        </div>
      </div>
    </MainContainer>
  );
};

export default Education;
