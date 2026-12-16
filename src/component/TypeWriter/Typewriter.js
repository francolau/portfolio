import React, { useState, useEffect } from "react";

const TypeWriter = ({ text }) => {
  const [currentText, setCurrentText] = useState("");

  useEffect(() => {
    let index = 0;
    const interval = setInterval(() => {
      setCurrentText(text.slice(0, index));
      index++;
      if (index > text.length) {
        clearInterval(interval);
      }
    }, 30);
    return () => clearInterval(interval);
  }, [text]);

  return (
    <p className="text-center sm:text-base text-lg mt-2 max-w-[640px] w-full px-4 min-h-[76px] sm:min-h-[96px] leading-relaxed mx-auto text-gray-200">
      {currentText}
    </p>
  );
};

export default TypeWriter;
