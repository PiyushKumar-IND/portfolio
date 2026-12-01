import React from "react";
import { SKILLS } from "../data";

export default function Tech() {
  return (
    <section id="tech" className="py-10">
      <h2 className="h2">Technical Skills</h2>
      <div className="grid sm:grid-cols-2 gap-4">
        {SKILLS.map((s) => (
          <div key={s.title} className="card p-5">
            <h3 className="font-bold mb-3">{s.title}</h3>
            <div className="flex flex-wrap gap-2">
              {s.items.map((i) => (
                <span key={i} className="chip">
                  {i}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
