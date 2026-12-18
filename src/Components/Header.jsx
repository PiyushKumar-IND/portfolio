import React from "react";
import { FaInstagram, FaLinkedin, FaGithub, FaWhatsapp } from "react-icons/fa";
import { IoMdMail } from "react-icons/io";
import { BsTelephoneOutboundFill } from "react-icons/bs";
import { PROFILE } from "../data";

export default function Header() {
  const social = [
    [FaInstagram, PROFILE.instagram, "text-pink-500", "Instagram"],
    [FaLinkedin, PROFILE.linkedin, "text-blue-500", "LinkedIn"],
    [FaGithub, PROFILE.github, "text-white", "GitHub"],
    [FaWhatsapp, PROFILE.whatsapp, "text-green-500", "WhatsApp"],
  ];
  return (
    <div className="bg-black text-white text-sm px-4 sm:px-6 py-2 flex flex-col sm:flex-row items-center justify-between gap-2">
      <div className="flex flex-wrap justify-center gap-x-5 gap-y-1">
        <a
          href={`mailto:${PROFILE.email}`}
          className="flex items-center gap-2 break-all"
        >
          <IoMdMail className="text-red-500 text-lg shrink-0" /> {PROFILE.email}
        </a>
        <a
          href={`tel:${PROFILE.phone.replace(/\s/g, "")}`}
          className="flex items-center gap-2"
        >
          <BsTelephoneOutboundFill className="text-blue-500 shrink-0" />{" "}
          {PROFILE.phone}
        </a>
      </div>
      <div className="flex gap-4">
        {social.map(([Icon, href, color, label]) => (
          <a
            key={label}
            href={href}
            target="_blank"
            rel="noreferrer"
            aria-label={label}
          >
            <Icon className={`text-xl ${color}`} />
          </a>
        ))}
      </div>
    </div>
  );
}
