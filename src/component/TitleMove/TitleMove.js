import React, { useCallback, useEffect, useRef, useState } from "react";
import { useSpring, animated } from "react-spring";

const TitleMove = ({ title }) => {
  const [{ xy }, api] = useSpring(() => ({
    xy: [0, 0],
    config: { tension: 180, friction: 22 },
  }));
  const buttonRef = useRef(null);
  const [corner, setCorner] = useState(0);

  const computeCoords = useCallback((targetCorner) => {
    const btn = buttonRef.current;
    const sectionEl = btn?.closest("[data-section-root]");
    const wrapperEl = btn?.parentElement;
    if (!btn || !sectionEl || !wrapperEl) return [0, 0];

    const baseLeft = wrapperEl.offsetLeft + btn.offsetLeft;
    const baseTop = wrapperEl.offsetTop + btn.offsetTop;

    const maxX = Math.max(
      0,
      sectionEl.clientWidth - baseLeft - btn.offsetWidth - 32
    );
    const maxY = Math.max(
      0,
      sectionEl.clientHeight - baseTop - btn.offsetHeight - 28
    );

    switch (targetCorner) {
      case 1:
        return [0, maxY];
      case 2:
        return [maxX, maxY];
      case 3:
        return [maxX, 0];
      default:
        return [0, 0];
    }
  }, []);

  useEffect(() => {
    const handleResize = () => {
      if (corner !== 0) {
        api.start({ xy: computeCoords(corner), immediate: true });
      }
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [corner, api, computeCoords]);

  const handleClick = () => {
    const next = (corner + 1) % 4;
    setCorner(next);
    api.start({ xy: computeCoords(next) });
  };

  return (
    <div
      className="w-full h-20 pointer-events-none relative z-[5]"
      data-aos="slide-right"
      data-aos-duration="500"
      data-aos-offset="100"
    >
      <animated.button
        type="button"
        ref={buttonRef}
        onClick={handleClick}
        aria-label={`Move ${title} title to next corner`}
        className="pointer-events-auto cursor-pointer font-rubikmono text-6xl lg:text-5xl relative self-start top-4 left-8 blur text-[#fd0] select-none focus:outline-none"
        style={{
          color: "#fd0",
          transform: xy.to((x, y) => `translate3d(${x}px, ${y}px, 0)`),
        }}
      >
        {title}
      </animated.button>
    </div>
  );
};

export default TitleMove;
