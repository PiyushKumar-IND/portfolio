import React from "react";
import { EDUCATION } from "../data";

export default function About() {
  return (
    <section id="about" className="py-10">
      <h2 className="h2">About Me</h2>
      <div className="space-y-3 text-purple-200/85 max-w-3xl">
        <p>
          I'm an aspiring data science professional from New Delhi with hands-on experience in Python, Pandas, NumPy and SQL, built through three end-to-end analytics projects.
        </p>
        <p>
          I enjoy cleaning messy data, asking the right questions of it and showing the answer in clear charts. I also double-check my work, for example by reproducing my e-commerce analysis in both Python and MySQL and confirming the results match.
        </p>
        <p>I'm looking for an entry-level opportunity where I can turn raw data into insights. Languages: Hindi, English.</p>
      </div>

      <h3 className="text-xl font-bold mt-10 mb-4">Education</h3>
      <div className="space-y-3">
        {EDUCATION.map((e) => (
          <div key={e.title} className="card p-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1">
            <div>
              <p className="font-semibold">{e.title}</p>
              <p className="text-sm text-purple-200/70">{e.place}</p>
            </div>
            <span className="text-purple-300 text-sm font-semibold">{e.year}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
