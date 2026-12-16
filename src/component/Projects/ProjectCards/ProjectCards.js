import React from "react";

const ProjectCards = ({
  name,
  type,
  banner,
  bannerFit = "cover",
  logos = [],
  info,
  tech = [],
  links = [],
}) => {
  const isContainLight = bannerFit === "contain-light";

  return (
    <article className="group overflow-hidden border border-[#0b426e] bg-[#072c4b]/30 hover:bg-[#072c4b]/45 hover:border-[#fd0] hover:-translate-y-1 transition duration-300 rounded-xl flex flex-col justify-between">
      <div>
        <div
          className={`relative h-48 sm:h-40 w-full overflow-hidden border-b border-[#0b426e]/70 ${
            isContainLight ? "bg-[#f4f5f7]" : "bg-[#011627]"
          }`}
        >
          <img
            src={banner}
            alt={`${name} preview`}
            className={`w-full h-full transition duration-500 ${
              isContainLight
                ? "object-contain p-3 group-hover:scale-[1.03]"
                : "object-cover group-hover:scale-105"
            }`}
          />
          {!isContainLight && (
            <div className="absolute inset-0 bg-gradient-to-t from-[#011627] via-[#011627]/25 to-transparent" />
          )}

          {logos.length > 0 && (
            <div className="absolute bottom-3 left-4 flex items-center gap-2">
              {logos.map((logoSrc, idx) => (
                <div
                  key={idx}
                  className="px-3 py-1.5 rounded-lg border border-[#0b426e] bg-[#011627]/85 backdrop-blur-sm"
                >
                  <img
                    src={logoSrc}
                    alt={`${name} badge ${idx + 1}`}
                    className="h-5 max-w-[110px] object-contain"
                  />
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="p-5 sm:p-4">
          <h3 className="font-daysone text-lg sm:text-base text-white">
            {name}
          </h3>
          <p className="font-firamono text-xs text-[#fd0]/90 mt-1">{type}</p>
          <p className="font-light text-sm sm:text-xs text-gray-200 opacity-90 mt-3 leading-relaxed">
            {info}
          </p>
        </div>
      </div>

      <div className="px-5 pb-5 sm:px-4 sm:pb-4 pt-3 border-t border-[#0b426e]/50 flex flex-col gap-3">
        <div className="flex flex-wrap gap-1.5">
          {tech.map((item) => (
            <span
              key={item}
              className="font-firamono text-[11px] px-2 py-0.5 rounded bg-[#011627]/80 border border-[#0b426e] text-gray-200"
            >
              {item}
            </span>
          ))}
        </div>

        {links.length > 0 && (
          <div className="flex flex-wrap items-center gap-4">
            {links.map((lnk) => (
              <a
                key={lnk.url}
                href={lnk.url}
                target="_blank"
                rel="noopener noreferrer"
                className="font-firamono text-xs text-[#fd0] hover:underline"
              >
                {lnk.label} &#8599;
              </a>
            ))}
          </div>
        )}
      </div>
    </article>
  );
};

export default ProjectCards;
