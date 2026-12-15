"use client";

import { imageUrl } from "@/lib/media";
import Image from "next/image";
import ThemeToggle from "@/components/ThemeToggle";
import ArrowIcon from "@/components/ArrowIcon";
import { Button } from "@/components/ui/button";
import { useRouter, useParams } from "next/navigation";
import React from "react";
import { FaChevronLeft } from "react-icons/fa";
import { SiGithub } from "react-icons/si";
import { GoServer } from "react-icons/go";
import { projects } from "@/components/Data";
import BlurFadeIn from "@/components/BlurFadeIn";

const ViewProject = () => {
  const router = useRouter();
  const params = useParams();
  const slug = params?.slug as string;

  const project = projects.find((p) => p.slug === slug);

  if (!project) return <div>Project not found...</div>;

  const sendToBack = (url: string | undefined | null) => {
    if (url) window.open(url, "_blank");
  };

  const hasVideo = Boolean(project.demoVideo);

  return (
    <BlurFadeIn
      className="portfolio page-frame"
      inView={false}
    >
      <div className="grid-row flex flex-row items-center justify-start gap-3 md:gap-5 font-bold text-lg sm:text-xl md:text-2xl">
        <Button
          aria-label="Back"
          onClick={() => router.back()}
          variant={"ghost"}
          className={"cursor-pointer"}
        >
          <FaChevronLeft />
        </Button>
        <h1 className="mr-auto">Project</h1>
        <ThemeToggle />
      </div>

      <div className="grid-row">
        <div className="border border-gray-600 daylight:border-(--edge) rounded-xl p-1">
          <div className="w-full h-full overflow-hidden rounded-lg border border-stone-700 bg-stone-900 daylight:border-(--edge) daylight:bg-white shadow-xl relative">
            {hasVideo && project.demoVideo ? (
              <video
                className="w-full h-auto object-cover"
                autoPlay
                loop
                muted
                playsInline
                controls
                src={project.demoVideo}
              />
            ) : (
              <Image
                className="w-full h-auto object-cover"
                src={imageUrl("/images/Chill Mario.gif")}
                alt={`${project.title} Preview`}
                width={1920}
                height={1080}
              />
            )}
          </div>
        </div>
      </div>

      <div className="grid-row w-full flex sm:flex-row items-start sm:items-center justify-between gap-4 sm:gap-2">
        <div
          onClick={() => sendToBack(project.githubUrl)}
          className={`flex group items-center justify-center transition-all duration-300 gap-2 ${
            project.githubUrl
              ? "cursor-pointer hover:underline"
              : "opacity-50 cursor-not-allowed"
          }`}
        >
          <SiGithub className="size-5" />
          <h1 className="text-base sm:text-lg">GitHub</h1>
          {project.githubUrl && (
            <ArrowIcon
              className="opacity-0 group-hover:opacity-100 transition-all duration-300"
              rotate={-33}
            />
          )}
        </div>
        <div
          onClick={() => sendToBack(project.websiteUrl)}
          className={`flex group items-center justify-center transition-all duration-300 gap-2 ${
            project.websiteUrl
              ? "cursor-pointer hover:underline"
              : "opacity-50 cursor-not-allowed"
          }`}
        >
          <GoServer className="size-5" />
          <h1 className="text-base sm:text-lg">Website</h1>
          {project.websiteUrl && (
            <ArrowIcon
              className="opacity-0 group-hover:opacity-100 transition-all duration-300"
              rotate={-33}
            />
          )}
        </div>
      </div>

      <div className="grid-row flex flex-col gap-3">
        <h1 className="font-bold text-lg sm:text-xl">{project.title}</h1>
        <p className="whitespace-pre-wrap text-sm sm:text-base text-gray-300 daylight:text-(--ink)">
          {project.description}
        </p>
      </div>

      <div className="grid-row mb-20">
        <h1 className="font-bold text-lg mb-4">Stack used</h1>
        <div className="flex flex-wrap gap-2 sm:gap-3">
          {project.stack.map((skill, skillIndex) => (
            <Button
              key={skillIndex}
              variant="outline"
              onClick={() => sendToBack(skill.url)}
              className="flex items-center text-gray-400 daylight:text-(--light-gray) cursor-pointer border-gray-400/75 bg-transparent gap-2 text-xs sm:text-sm"
            >
              {"icon" in skill && (
                <span className="text-base sm:text-lg">{skill.icon}</span>
              )}
              <span>{skill.name}</span>
            </Button>
          ))}
        </div>
      </div>
    </BlurFadeIn>
  );
};

export default ViewProject;
