import React from "react";
import { FaDownload } from "react-icons/fa";
import { PROFILE } from "../data";

export default function Home() {
  return (
    <section id="home" className="py-16 sm:py-24 text-center">
      <p className="text-purple-300 uppercase tracking-widest text-sm">
        Hello, I'm
      </p>
      <h1 className="text-4xl sm:text-6xl font-extrabold mt-2">
        Piyush <span className="grad-text">Kumar</span>
      </h1>
      <p className="text-lg sm:text-2xl text-purple-300 font-semibold mt-3">
        {PROFILE.role}
      </p>
      <p className="max-w-2xl mx-auto mt-4 text-purple-200/80 sm:text-lg">
        I turn raw data into clear, useful insights using Python, Pandas, NumPy
        and SQL, backed by three end-to-end analytics projects.
      </p>
      <div className="flex flex-col sm:flex-row gap-3 justify-center mt-8 max-w-xs sm:max-w-none mx-auto">
        <a href="#projects" className="btn btn-primary">
          View Projects
        </a>
        <a href={PROFILE.resume} download className="btn btn-ghost">
          <FaDownload /> Resume
        </a>
      </div>
    </section>
  );
}
