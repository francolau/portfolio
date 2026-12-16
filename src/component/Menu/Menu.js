import React from "react";

const navItems = [
  { label: "ABOUT", href: "#info" },
  { label: "EXPERIENCE", href: "#experience" },
  { label: "SKILLS", href: "#skills" },
  { label: "PROJECTS", href: "#projects" },
  { label: "EDUCATION", href: "#education" },
  { label: "CONTACT", href: "#contact" },
];

const Menu = ({ mobile, onClose }) => {
  const handleScrollTo = (e, href) => {
    e.preventDefault();
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
    if (onClose) {
      onClose();
    }
  };

  return (
    <ul
      id={mobile ? "mobile-nav-menu" : undefined}
      className={
        mobile
          ? "mt-2 min-w-[195px] list-none flex flex-col bg-[#011627]/95 backdrop-blur-md p-2 rounded-xl border border-[#0b426e] shadow-2xl"
          : "list-none space-y-2 flex flex-col bg-[#011627]/80 backdrop-blur-sm px-4 py-3 rounded-xl border border-[#0b426e]/50"
      }
    >
      {navItems.map(({ label, href }) => (
        <li key={href} className={mobile ? "w-full" : undefined}>
          <a
            href={href}
            onClick={(e) => handleScrollTo(e, href)}
            className={
              mobile
                ? "block w-full text-right py-2.5 px-3 rounded-lg text-sm text-gray-200 hover:text-[#fd0] hover:bg-[#072c4b]/70 transition-colors cursor-pointer"
                : "hover:text-[#fd0] opacity-80 hover:opacity-100 hover:scale-[1.15] transform transition w-fit duration-300 cursor-pointer inline-block"
            }
          >
            {label}
          </a>
        </li>
      ))}
    </ul>
  );
};

export default Menu;
