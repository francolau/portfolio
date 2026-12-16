import React, { useEffect, useRef } from "react";
import memojiClouds from "../../images/Fondo.png";

const LEFT_LINKS = [
  { label: "ABOUT", href: "#info" },
  { label: "EXPERIENCE", href: "#experience" },
  { label: "SKILLS", href: "#skills" },
];

const RIGHT_LINKS = [
  { label: "PROJECTS", href: "#projects" },
  { label: "EDUCATION", href: "#education" },
  { label: "CONTACT", href: "#contact" },
];

const ALL_LINKS = [...LEFT_LINKS, ...RIGHT_LINKS];

const MemojiStage = () => {
  const stageRef = useRef(null);
  const imgRef = useRef(null);
  const shadowRef = useRef(null);
  const pointerTargetRef = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const handlePointerMove = (e) => {
      if (!stageRef.current) return;
      const rect = stageRef.current.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const halfW = Math.max(window.innerWidth * 0.5, 320);
      const halfH = Math.max(window.innerHeight * 0.5, 240);
      const rawX = (e.clientX - cx) / halfW;
      const rawY = (e.clientY - cy) / halfH;
      pointerTargetRef.current = {
        x: Math.tanh(rawX) * 0.9,
        y: Math.tanh(rawY) * 0.9,
      };
    };

    const handleMouseLeave = () => {
      pointerTargetRef.current = { x: 0, y: 0 };
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    document.addEventListener("mouseleave", handleMouseLeave);
    return () => {
      window.removeEventListener("pointermove", handlePointerMove);
      document.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, []);

  useEffect(() => {
    let curX = 0;
    let curY = 0;
    let prevTime = performance.now() * 0.001;
    let rafId;

    const animate = () => {
      const nowSec = performance.now() * 0.001;
      const dt = Math.min(0.05, Math.max(0.001, nowSec - prevTime));
      prevTime = nowSec;

      curX += (pointerTargetRef.current.x - curX) * (1 - Math.exp(-8.0 * dt));
      curY += (pointerTargetRef.current.y - curY) * (1 - Math.exp(-8.0 * dt));

      const floatY = Math.sin(nowSec * 1.6) * 5.0;
      const tiltY = curX * 10;
      const tiltX = -curY * 8;
      const shiftX = curX * 8;

      if (imgRef.current) {
        imgRef.current.style.transform = `perspective(900px) translate3d(${shiftX.toFixed(
          2
        )}px, ${floatY.toFixed(2)}px, 0) rotateY(${tiltY.toFixed(
          2
        )}deg) rotateX(${tiltX.toFixed(2)}deg)`;
      }

      if (shadowRef.current) {
        const shadowScale = 1 - floatY * 0.01;
        shadowRef.current.style.transform = `translateX(${(
          shiftX * 0.6
        ).toFixed(1)}px) scaleX(${shadowScale.toFixed(3)})`;
      }

      rafId = requestAnimationFrame(animate);
    };

    rafId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(rafId);
  }, []);

  const handleScrollTo = (e, href) => {
    e.preventDefault();
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div
      ref={stageRef}
      className="w-full max-w-[960px] mx-auto px-4 mt-3 z-10 flex flex-col items-center"
    >
      <div className="grid grid-cols-[1fr_auto_1fr] extra:grid-cols-1 items-center gap-8 extra:gap-4 w-full">
        {/* Left Navigation Column */}
        <nav
          aria-label="Hero navigation left"
          className="flex flex-col items-end gap-3 extra:hidden"
        >
          {LEFT_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={(e) => handleScrollTo(e, item.href)}
              className="group flex items-center gap-3 py-1.5 px-2 font-rubikmono text-sm tracking-wider transition-colors duration-200 cursor-pointer text-gray-300 hover:text-[#fd0]"
            >
              <span className="inline-block transition-transform duration-200 group-hover:-translate-x-1.5">
                {item.label}
              </span>
              <span className="h-[2px] w-3 opacity-40 group-hover:w-8 group-hover:opacity-100 transition-all duration-200 bg-[#fd0]" />
            </a>
          ))}
        </nav>

        {/* Center Memoji Among Clouds */}
        <div className="relative flex flex-col items-center justify-center mx-auto select-none">
          <img
            ref={imgRef}
            src={memojiClouds}
            alt="Franco Laurino Memoji"
            draggable={false}
            className="w-[290px] h-[290px] lg:w-[250px] lg:h-[250px] sm:w-[215px] sm:h-[215px] object-contain drop-shadow-[0_18px_35px_rgba(0,0,0,0.55)] will-change-transform pointer-events-none"
          />

          <div
            ref={shadowRef}
            aria-hidden="true"
            className="w-40 sm:w-32 h-3.5 mt-1 rounded-full bg-black/65 blur-md will-change-transform"
          />
        </div>

        {/* Right Navigation Column */}
        <nav
          aria-label="Hero navigation right"
          className="flex flex-col items-start gap-3 extra:hidden"
        >
          {RIGHT_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={(e) => handleScrollTo(e, item.href)}
              className="group flex items-center gap-3 py-1.5 px-2 font-rubikmono text-sm tracking-wider transition-colors duration-200 cursor-pointer text-gray-300 hover:text-[#fd0]"
            >
              <span className="h-[2px] w-3 opacity-40 group-hover:w-8 group-hover:opacity-100 transition-all duration-200 bg-[#fd0]" />
              <span className="inline-block transition-transform duration-200 group-hover:translate-x-1.5">
                {item.label}
              </span>
            </a>
          ))}
        </nav>
      </div>

      {/* Compact Section Pills for Mobile / Tablet */}
      <div className="hidden extra:flex flex-wrap justify-center gap-2 mt-4">
        {ALL_LINKS.map((item) => (
          <a
            key={item.href}
            href={item.href}
            onClick={(e) => handleScrollTo(e, item.href)}
            className="font-rubikmono text-[11px] px-3 py-1.5 rounded-lg border border-[#0b426e] bg-[#072c4b]/40 text-gray-200 hover:text-[#fd0] hover:border-[#fd0] transition"
          >
            {item.label}
          </a>
        ))}
      </div>
    </div>
  );
};

export default MemojiStage;
