import React from "react";
import { FaGithub, FaLinkedin, FaInstagram, FaWhatsapp } from "react-icons/fa";
import { PROFILE } from "../data";

const YEAR = new Date().getFullYear();
const LINKS = [
  ["Home", "#home"],
  ["About", "#about"],
  ["Tech", "#tech"],
  ["Projects", "#projects"],
  ["Contact", "#contact"],
];

export default function Footer() {
  return (
    <footer className="bg-[#0f0720] border-t border-purple-500/20 mt-12">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8 grid gap-6 sm:grid-cols-3 text-center sm:text-left">
        <div className="flex flex-col items-center sm:items-start gap-3">
          <img
            src="/Logo.png"
            alt="Logo"
            className="h-15 w-15 rounded-full bg-white p-0.5"
          />
          <div className="flex gap-4 text-2xl text-purple-300">
            <a
              href={PROFILE.github}
              target=""
              rel="noreferrer"
              aria-label="GitHub"
            >
              <FaGithub />
            </a>
            <a
              href={PROFILE.linkedin}
              target=""
              rel="noreferrer"
              aria-label="LinkedIn"
            >
              <FaLinkedin />
            </a>
            <a
              href={PROFILE.instagram}
              target=""
              rel="noreferrer"
              aria-label="Instagram"
            >
              <FaInstagram />
            </a>
            <a
              href={PROFILE.whatsapp}
              target=""
              rel="noreferrer"
              aria-label="WhatsApp"
            >
              <FaWhatsapp />
            </a>
          </div>
        </div>
        <div>
          <p className="font-bold text-purple-200 mb-2">Quick Links</p>
          <div className="flex flex-wrap justify-center sm:flex-col gap-x-4 gap-y-1 text-purple-300/80">
            {LINKS.map(([n, h]) => (
              <a key={h} href={h} className="hover:text-white">
                {n}
              </a>
            ))}
          </div>
        </div>
        <div>
          <p className="font-bold text-purple-200 mb-2">Contact</p>
          <div className="flex flex-col gap-1 text-purple-300/80 wrap-break-word">
            <a href={`mailto:${PROFILE.email}`}>{PROFILE.email}</a>
            <a href={`tel:${PROFILE.phone.replace(/\s/g, "")}`}>
              {PROFILE.phone}
            </a>
            <span>{PROFILE.address}</span>
          </div>
        </div>
      </div>
      {/* <p className="text-center text-xs text-purple-300/60 py-3 border-t border-purple-500/10">© {YEAR} Piyush Kumar. All rights reserved.</p> */}
    </footer>
  );
}
