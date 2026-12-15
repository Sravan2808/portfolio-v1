"use client";
import Link from "next/link";
import ArrowIcon from "@/components/ArrowIcon";
import Project from "@/components/Project";
import { projects } from "@/components/Data";
import BlurFadeIn from "@/components/BlurFadeIn";

const featuredProjects = projects.slice(0, 4);
const projectRows = [featuredProjects.slice(0, 2), featuredProjects.slice(2)];

const Projects = () => {
  return (
    <section className="home-section projects-section">
      <h2 className="mb-4 text-2xl font-bold">Projects</h2>
      <div className="portfolio-projects home-project-grid">
        {projectRows.filter((row) => row.length > 0).map((row) => (
          <div key={row[0].slug} className="grid-row project-card-row flex flex-col items-center justify-between gap-6 px-4 md:flex-row lg:grid lg:grid-cols-2 lg:items-stretch lg:px-0">
            {row.map((project) => (
              <div key={project.slug} className="project-card-cell relative w-full min-w-0 max-w-full sm:w-[300px] lg:w-full">
                <BlurFadeIn className="h-full">
                  <Project
                    slug={project.slug}
                    Title={project.title}
                    Background={project.background}
                    PreviewImage={project.previewImage}
                    Content={project.summary}
                  />
                </BlurFadeIn>
              </div>
            ))}
          </div>
        ))}
      </div>
      <div className="grid-row view-all-row">
        <div className="view-all-frame">
          <Link href="/view-projects" className="view-all">
            View All <ArrowIcon rotate={-33} color="currentColor" />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default Projects;
