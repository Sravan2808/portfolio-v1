"use client";

import { skills } from "@/components/Data";
import { Button } from "@/components/ui/button";
import BlurFadeIn from "@/components/BlurFadeIn";

const Skills = () => {
  const sendToBack = (url: string) => {
    if (url) window.open(url, "_blank");
  };
  return (
    <section className="home-section">
      <h2 className="mb-4 text-xl font-bold sm:text-2xl">
        Skills & Technologies
      </h2>
      <div className="grid-row">
        <BlurFadeIn className="flex flex-wrap gap-2">
          {skills.map((skill) => (
            <Button
              key={skill.name}
              data-hover-sound="bubble"
              variant="outline"
              onClick={() => sendToBack(skill.url)}
              className="skill h-9 cursor-pointer rounded-[10px] bg-transparent px-3 text-[13px] font-semibold"
            >
              <span className="text-base sm:text-lg">{skill.icon}</span>
              <span>{skill.name}</span>
            </Button>
          ))}
        </BlurFadeIn>
      </div>
    </section>
  );
};

export default Skills;
