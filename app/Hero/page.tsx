"use client";

import ToggableHeroImage from "@/components/ToggableHeroImage";

const Hero = () => {
  return (
    <div className="profile flex items-stretch gap-3 select-none sm:gap-4">
      <ToggableHeroImage />
    </div>
  );
};

export default Hero;
