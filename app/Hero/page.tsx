"use client";

import ToggableHeroImage from "@/components/ToggableHeroImage";

const Hero = () => {
  return (
    <div className="mt-6 flex items-stretch gap-3 px-5 pt-4 pb-3 select-none sm:gap-4">
      <ToggableHeroImage />
    </div>
  );
};

export default Hero;
