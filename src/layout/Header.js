import React, { useContext, useState, useEffect, useRef } from "react";

import { WindowContext } from "../context/WindowContext";
import { MenuIcon, XIcon } from "@heroicons/react/outline";
import Menu from "../component/Menu/Menu";

const Header = () => {
  const { windowSize } = useContext(WindowContext);

  const [isMenu, setIsMenu] = useState(() =>
    typeof window !== "undefined" ? window.innerWidth >= 940 : true
  );
  const [isOpen, setIsOpen] = useState(false);
  const [scrolledPastHero, setScrolledPastHero] = useState(false);

  const headerRef = useRef(null);
  const openScrollYRef = useRef(0);
  const isOpenRef = useRef(false);

  useEffect(() => {
    isOpenRef.current = isOpen;
  }, [isOpen]);

  const toggleMenu = () => {
    setIsOpen((prev) => {
      const next = !prev;
      if (next && typeof window !== "undefined") {
        openScrollYRef.current = window.scrollY;
      }
      return next;
    });
  };

  useEffect(() => {
    if (windowSize.width < 940) {
      setIsMenu(false);
    } else {
      setIsMenu(true);
      setIsOpen(false);
    }
  }, [windowSize]);

  useEffect(() => {
    setScrolledPastHero(window.scrollY > 360);

    const handleScroll = () => {
      const currentY = window.scrollY;
      setScrolledPastHero(currentY > 360);
      if (
        isOpenRef.current &&
        Math.abs(currentY - openScrollYRef.current) > 24
      ) {
        setIsOpen(false);
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  useEffect(() => {
    if (!isOpen) return;

    const handleOutside = (e) => {
      if (headerRef.current && !headerRef.current.contains(e.target)) {
        setIsOpen(false);
      }
    };

    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleOutside);
    document.addEventListener("touchstart", handleOutside, { passive: true });
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("mousedown", handleOutside);
      document.removeEventListener("touchstart", handleOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen]);

  return (
    <div className="fixed mr-12 sm:mr-4 mt-12 sm:mt-4 right-0 top-0 font-rubikmono z-[200] pointer-events-none">
      {isMenu ? (
        <div
          className={`transition-all duration-300 ${
            scrolledPastHero
              ? "opacity-100 translate-y-0 pointer-events-auto"
              : "opacity-0 -translate-y-2 pointer-events-none"
          }`}
        >
          <Menu />
        </div>
      ) : (
        <div
          ref={headerRef}
          className="flex flex-col items-end pointer-events-auto"
        >
          <button
            type="button"
            onClick={toggleMenu}
            aria-label="Toggle navigation menu"
            aria-expanded={isOpen}
            aria-controls="mobile-nav-menu"
            className="text-gray-300 bg-[#011627]/85 backdrop-blur-sm border border-[#0b426e]/70 hover:border-[#fd0] transition-colors rounded-lg p-2 focus:outline-none self-end"
          >
            {isOpen ? (
              <XIcon className="h-7 w-7 text-[#fd0]" aria-hidden="true" />
            ) : (
              <MenuIcon className="h-7 w-7" aria-hidden="true" />
            )}
          </button>
          {isOpen && <Menu mobile onClose={() => setIsOpen(false)} />}
        </div>
      )}
    </div>
  );
};

export default Header;
