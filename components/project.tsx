"use client";

import { projectsData } from "@/lib/data";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";

type ProjectProps = (typeof projectsData)[number] & { featured?: boolean };

export default function ProjectCard({
  title,
  description,
  tags,
  githubUrl,
  exploreUrl,
  featured = false,
}: ProjectProps) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["0 1", "1.33 1"],
  });
  const scaleProgess = useTransform(scrollYProgress, [0, 1], [0.95, 1]);
  const opacityProgess = useTransform(scrollYProgress, [0, 1], [0.85, 1]);

  // only show the button for real links (ignores empty strings and "#")
  const hasExplore = Boolean(exploreUrl) && exploreUrl.startsWith("http");

  return (
    <motion.div
      ref={ref}
      style={{
        scale: scaleProgess,
        opacity: opacityProgess,
      }}
      className={`flex h-full flex-col bg-white border border-gray-200 rounded-lg shadow-lg p-6 dark:bg-gray-800 dark:border-gray-700 transition hover:shadow-xl ${
        featured ? "md:col-span-2" : ""
      }`}
    >
      {featured && (
        <span className="mb-2 w-fit rounded-full bg-gray-900 px-3 py-1 text-[0.7rem] font-medium uppercase tracking-wider text-white dark:bg-white/10 dark:text-white/80">
          Featured
        </span>
      )}

      <h3
        className={`font-semibold text-gray-900 dark:text-white ${
          featured ? "text-2xl sm:text-3xl" : "text-xl"
        }`}
      >
        {title}
      </h3>

      <p className="mt-3 text-base text-gray-700 dark:text-gray-300">
        {description}
      </p>

      <div className="mt-4 flex flex-wrap gap-2">
        {tags.map((tag, index) => (
          <span
            key={index}
            className="rounded-full bg-black px-3 py-1 text-xs font-medium text-white dark:text-white/70"
          >
            {tag}
          </span>
        ))}
      </div>

      {/* mt-auto keeps the buttons at the bottom so cards in a row line up */}
      <div className="mt-auto flex gap-4 pt-6">
        {githubUrl && (
          <a
            href={githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex flex-1 items-center justify-center gap-2 rounded-md bg-gray-900 px-4 py-2 text-center text-white transition hover:bg-gray-800"
          >
            <FaGithub size={16} /> GitHub Repo
          </a>
        )}
        {hasExplore && (
          <a
            href={exploreUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex flex-1 items-center justify-center gap-2 rounded-md bg-gray-800 px-4 py-2 text-center text-white transition hover:bg-gray-700"
          >
            <FaExternalLinkAlt size={16} /> Explore More
          </a>
        )}
      </div>
    </motion.div>
  );
}
