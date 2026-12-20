"use client";

import React from "react";
import SectionHeading from "./section-heading";
import { projectsData } from "@/lib/data";
import Project from "./project";
import { useSectionInView } from "@/lib/hooks";

export default function Projects() {
  const { ref } = useSectionInView("Projects", 0.5);

  return (
    <section
      ref={ref}
      id="projects"
      className="scroll-mt-28 mb-28 w-[min(100%,56rem)]"
    >
      <SectionHeading>
        Some Additional Projects{" "}
        <span className="text-sm text-gray-500">
          (Company projects are excluded)
        </span>
      </SectionHeading>

      {/* Row 1: featured project (full width). Rows 2-3: two cards per row. */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {projectsData.map((project, index) => (
          <Project key={project.title} {...project} featured={index === 0} />
        ))}
      </div>
    </section>
  );
}
