import React, { useState } from "react";
import { IoMdMail } from "react-icons/io";
import { BsTelephoneOutboundFill } from "react-icons/bs";
import { FaMapMarkerAlt } from "react-icons/fa";
import { PROFILE } from "../data";

export default function Contact() {
  const [f, setF] = useState({
    name: "",
    email: "",
    message: "",
  });

  const on = (k) => (e) =>
    setF({ ...f, [k]: e.target.value });

  const send = (e) => {
    e.preventDefault();

    const subject = encodeURIComponent(
      `Portfolio message from ${f.name}`
    );

    const body = encodeURIComponent(
      `Name: ${f.name}\nEmail: ${f.email}\n\nMessage:\n${f.message}`
    );

    const gmailURL = `https://mail.google.com/mail/?view=cm&fs=1&to=piyushkv2@gmail.com&su=${subject}&body=${body}`;

    window.open(gmailURL, "_blank");
  };

  const input =
    "w-full rounded-lg bg-white/5 border border-purple-400/30 px-4 py-3 text-white placeholder-purple-300/50 focus:outline-none focus:border-purple-400";

  const info = [
    [IoMdMail, "Email", PROFILE.email, `mailto:${PROFILE.email}`],
    [
      BsTelephoneOutboundFill,
      "Phone",
      PROFILE.phone,
      `tel:${PROFILE.phone.replace(/\s/g, "")}`,
    ],
    [FaMapMarkerAlt, "Location", PROFILE.address, null],
  ];

  return (
    <section id="contact" className="py-10">
      <h2 className="h2">Get In Touch</h2>

      <p className="text-purple-200/80 -mt-3 mb-6">
        Open to entry-level data analyst and data science opportunities. Let's
        talk.
      </p>

      <div className="grid md:grid-cols-2 gap-6">
        <div className="space-y-4">
          {info.map(([Icon, label, val, href]) => (
            <div
              key={label}
              className="card p-5 flex items-center gap-4"
            >
              <span className="bg-purple-500/30 rounded-lg p-3 text-purple-200 text-lg shrink-0">
                <Icon />
              </span>

              <div>
                <p className="text-sm text-purple-300">
                  {label}
                </p>

                {href ? (
                  <a
                    href={href}
                    className="font-semibold break-all hover:text-purple-300"
                  >
                    {val}
                  </a>
                ) : (
                  <p className="font-semibold">{val}</p>
                )}
              </div>
            </div>
          ))}
        </div>

        <form onSubmit={send} className="card p-6 space-y-4">
          <input
            required
            className={input}
            placeholder="Your name"
            value={f.name}
            onChange={on("name")}
          />

          <input
            required
            type="email"
            className={input}
            placeholder="Your email"
            value={f.email}
            onChange={on("email")}
          />

          <textarea
            required
            rows="5"
            className={input}
            placeholder="Your message"
            value={f.message}
            onChange={on("message")}
          />

          <button
            type="submit"
            className="btn btn-primary w-full"
          >
            <IoMdMail className="inline mr-2" />
            Send Message
          </button>
        </form>
      </div>
    </section>
  );
}
