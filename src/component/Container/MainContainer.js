import React from "react";

const MainContainer = ({ children, width, height, id }) => {
  return (
    <div
      data-section-root="true"
      className="flex flex-col items-center duration-300 relative pt-6 pb-32"
      style={{ width: width, minHeight: height }}
      id={id}
    >
      {children}
    </div>
  );
};

export default MainContainer;
