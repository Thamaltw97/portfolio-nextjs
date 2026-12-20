"use client";

import React from "react";
import SectionHeading from "./section-heading";
import { motion } from "framer-motion";
import { useSectionInView } from "@/lib/hooks";

export default function About() {
  const { ref } = useSectionInView("About");

  return (
    <motion.section
      ref={ref}
      className="mb-28 max-w-[45rem] text-center leading-8 sm:mb-40 scroll-mt-28"
      initial={{ opacity: 0, y: 100 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.175 }}
      id="about"
    >
      <SectionHeading>About me</SectionHeading>
      <p className="mb-3">
        After graduating with a degree in{" "}
        <span className="font-medium">
          Information Technology, specializing in Software Engineering
        </span>
        , I started my career building web systems and ERP in Sri Lanka, then
        moved to Canada and completed a postgraduate certificate in Computer
        Software &amp; Database Development. Today I&apos;m a{" "}
        <span className="font-medium">Full-Stack Software Engineer</span>{" "}
        building internal systems for production tracking, service management,
        forms and dashboards.{" "}
        <span className="italic">My favorite part of programming</span> is the
        problem-solving aspect. I love the feeling of finally figuring out a
        solution to a problem. My core stack is{" "}
        <span className="font-medium">
          React, Next.js, C#, .NET and SQL Server
        </span>
        . I am also familiar with Node.js, MongoDB, Java, Python and
        TypeScript, and I am always looking to learn new technologies. I am
        based in <span className="font-medium">Canada</span> and open to new
        opportunities across North America.
      </p>

      <p>
        <span className="italic">When I'm not coding</span>, I enjoy playing
        video games, watching movies, and playing with my dog. I also enjoy{" "}
        <span className="font-medium">learning new things</span> like,{" "}
        <span className="font-medium">history and science</span>. I also love to play badminton.
      </p>
    </motion.section>
  );
}
