import React from "react";
import { FaGithub } from "react-icons/fa";
import { PROJECTS } from "../data";

export default function Project() {
  return (
    <section id="projects" className="py-10">
      <h2 className="h2">Projects</h2>
      <div className="space-y-5">
        {PROJECTS.map((p) => (
          <article key={p.title} className="card p-5 sm:p-6">
            <h3 className="text-lg sm:text-xl font-bold">{p.title}</h3>
            <div className="flex flex-wrap gap-2 mt-3">
              {p.stack.map((s) => (
                <span key={s} className="chip">
                  {s}
                </span>
              ))}
            </div>
            <ul className="mt-4 space-y-2 list-disc pl-5 marker:text-purple-400 text-purple-200/85">
              {p.points.map((pt) => (
                <li key={pt}>{pt}</li>
              ))}
            </ul>
            <a
              href={p.link}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 mt-4 font-semibold text-purple-300 hover:text-white"
            >
              <FaGithub /> GitHub Project
            </a>
          </article>
        ))}
      </div>
    </section>
  );
}
