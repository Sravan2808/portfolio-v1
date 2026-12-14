"use client";
import React from "react";
import { Signature } from "@/components/signature";
import BlurFadeIn from "@/components/BlurFadeIn";

const Footer = () => {
  return (
    <BlurFadeIn>
      <footer className="relative w-[100vw] ml-[calc(50%-50vw)] overflow-hidden min-h-[250px] flex flex-col justify-end mt-20">
        <div
          className="absolute bottom-0 left-0 w-full h-[300px] bg-gradient-to-b from-transparent via-[#10175A]/40 to-[#254F97] opacity-80"
        />

        <div className="relative z-10 w-full p-10 flex flex-col justify-center items-center gap-4 text-gray-300">
          <h2 className="absolute bottom-0 left-0 right-0 translate-y-[35%] text-[clamp(84px,28vw,240px)] text-center text-white/65 tracking-tighter mx-auto items-center sm:text-[clamp(76px,25vw,240px)]">
            SRVN
          </h2>

          <div
            className="flex absolute top-0 md:top-auto md:-bottom-7 w-full md:w-auto justify-center md:right-15 items-center gap-1 z-20"
          >
            <p>Designed by </p>
            <Signature
              text="Sravan Surya"
              fontSize={5}
              inView={true}
              once
              color="#ffffff"
            />
          </div>
        </div>
      </footer>
    </BlurFadeIn>
  );
};

export default Footer;
