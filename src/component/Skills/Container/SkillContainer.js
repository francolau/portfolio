import React from "react";

const SkillContainer = ({ title, badge, stack, summary }) => {
  return (
    <div className="px-2">
      <div className="w-full p-6 text-center justify-center border border-[#0b426e] bg-[#072c4b]/30 hover:border-[#fd0]/60 transition duration-300 rounded-xl flex flex-col min-h-[190px]">
        <span className="font-firamono text-[11px] uppercase tracking-wider px-3 py-0.5 rounded-full bg-[#fd0]/10 border border-[#fd0]/30 text-[#fd0] mx-auto mb-3">
          {badge}
        </span>
        <h3 className="font-daysone md:text-lg text-xl text-white">{title}</h3>
        <p className="font-firamono text-xs text-[#81c3d7] mt-2">{stack}</p>
        <p className="font-light text-xs text-gray-300 opacity-90 mt-2">
          {summary}
        </p>
      </div>
    </div>
  );
};

export default SkillContainer;
