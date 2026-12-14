"use client";
import ArrowIcon from "@/components/ArrowIcon";
import Project from "@/components/Project";
import { projects } from "@/components/Data";
import React from "react";
import { useRouter } from "next/navigation";
import BlurFadeIn from "@/components/BlurFadeIn";

const Projects = () => {
  const router = useRouter();
  return (
    <section className="px-5 py-3 mt-3 mb-5 rounded-lg">
      <h1 className="font-bold text-2xl mb-3">Projects</h1>
      <div className="relative flex h-fit flex-col items-center justify-between gap-10 p-4 md:flex-row md:flex-wrap lg:grid lg:grid-cols-2 lg:items-stretch lg:gap-6 lg:p-0">
        {projects.slice(0, 4).map((project) => (
          <BlurFadeIn key={project.slug} className="w-full min-w-0 max-w-full sm:w-[300px] lg:w-full">
            <Project
              slug={project.slug}
              Title={project.title}
              Background={project.background}
              PreviewImage={project.previewImage}
              Content={project.summary}
            />
          </BlurFadeIn>
        ))}
      </div>
      <div className="border w-fit mx-auto mt-2 border-stone-700 rounded-lg flex p-[1px]">
        <div className="text-center flex items-center justify-center">
          <div
            onClick={() => router.push("/view-projects")}
            className="w-fit flex items-start gap-1 border-2 px-3 py-1 bg-[#d1ccc2]/90 text-[var(--foreground)] border-gray-600 rounded-lg cursor-pointer hover:bg-[#d1ccc2] transition-all duration-300"
          >
            View All <ArrowIcon rotate={-33} color="var(--foreground)" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Projects;
