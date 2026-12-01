import React, { useState } from "react";
import { HiMenu, HiX } from "react-icons/hi";

const LINKS = [
  ["Home", "#home"],
  ["About", "#about"],
  ["Tech", "#tech"],
  ["Projects", "#projects"],
  ["Contact", "#contact"],
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  return (
    <nav className="grad-bar sticky top-0 z-50">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-2 flex items-center justify-between">
        <a href="#home" className="flex items-center gap-3">
          <img
            src="/Logo.png"
            alt="Logo"
            className="h-15 mb-1  w-15 rounded-full bg-white mt-1"
          />
          <span className="text-white font-bold text-xl sm:text-2xl  animate-bounce">
            Piyush Portfolio
          </span>
        </a>
        <div className="hidden md:flex gap-7">
          {LINKS.map(([n, h]) => (
            <a
              key={h}
              href={h}
              className="text-purple-100 hover:text-white font-medium"
            >
              {n}
            </a>
          ))}
        </div>
        <button
          className="md:hidden text-white text-3xl"
          onClick={() => setOpen(!open)}
          aria-label="Menu"
        >
          {open ? <HiX /> : <HiMenu />}
        </button>
      </div>
      {open && (
        <div className="md:hidden flex flex-col px-4 pb-3">
          {LINKS.map(([n, h]) => (
            <a
              key={h}
              href={h}
              onClick={() => setOpen(false)}
              className="text-purple-50 font-medium py-2 border-t border-white/10"
            >
              {n}
            </a>
          ))}
        </div>
      )}
    </nav>
  );
}
