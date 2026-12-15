"use client";
import Image from "next/image";
import React from "react";
import PulseDot from "@/components/PulseDot";
import ArrowIcon from "./ArrowIcon";
import { useRouter } from "next/navigation";
import { motion } from "motion/react";
import { useIsMobile } from "@/hooks/use-mobile";

interface ProjectProps {
  Title: string;
  Background: string;
  PreviewImage: string;
  Content: string;
  slug: string; // ✨ added slug here
}

const Project = ({
  Title,
  Background,
  PreviewImage,
  Content,
  slug,
}: ProjectProps) => {
  const router = useRouter();
  const isMobile = useIsMobile();

  return (
    <motion.div
      onClick={() => router.push(`/ViewProject/${slug}`)} // ✨ pass slug into URL
      data-type="project"
      data-project={slug}
      className="relative w-full max-w-full cursor-pointer rounded-lg border border-stone-700 p-[5px] sm:w-[300px] lg:flex lg:h-full lg:w-full lg:min-w-0 lg:flex-col"
      initial="initial"
      whileHover={isMobile ? undefined : "hover"}
      whileInView={isMobile ? "hover" : undefined}
      viewport={{ amount: "some", margin: "0px 0px 48px 0px", once: true }}
    >
      {/* Top Image Section */}
      <div className="relative h-[200px] w-full overflow-hidden rounded-[14px] lg:h-[170px] lg:shrink-0">
        <div className="absolute inset-0 bg-[var(--preview,#33323266)]" />

        <motion.div
          variants={{ initial: { opacity: 0 }, hover: { opacity: 1 } }}
          transition={{ duration: 0.32, ease: "easeOut" }}
          className="absolute inset-0"
        >
          <Image
            src={Background}
            alt="Project Background"
            fill
            sizes="(max-width: 639px) 90vw, (max-width: 1023px) 300px, 352px"
            className="object-cover"
          />
        </motion.div>

        <motion.h2
          variants={{
            initial: {
              color: "var(--primary-foreground)",
              left: "10px",
              x: "0%",
            },
            hover: { color: "var(--primary)", left: "50%", x: "-50%" },
          }}
          transition={{ duration: 0.32, ease: "easeOut" }}
          className="absolute top-[20px] text-sm font-bold whitespace-nowrap"
        >
          {Title}
        </motion.h2>

        <motion.div
          variants={{ initial: { y: 0 }, hover: { y: 10 } }}
          transition={{ duration: 0.32, ease: "easeOut" }}
          className="absolute top-[70px] left-1/2 h-[130px] w-[90%] -translate-x-1/2 lg:top-[50px] lg:h-[110px]"
        >
          <Image
            src={PreviewImage}
            alt="Project Preview"
            fill
            sizes="(max-width: 639px) 80vw, (max-width: 1023px) 270px, 317px"
            className="object-contain"
          />
        </motion.div>
      </div>

      {/* Title + Status */}
      <div className="mt-2 flex justify-between">
        <h2 className="font-bold">{Title}</h2>

        <div className="flex items-center gap-2">
          {/Coming[ _]Soon/.test(PreviewImage) ||
          Title === "Battle AI Arena" ? (
            <>
              <PulseDot className="text-red-500" />
              <span className="text-sm">Building</span>
            </>
          ) : (
            <>
              <PulseDot className="text-green-500" />
              <span className="text-sm">Live</span>
            </>
          )}
        </div>
      </div>

      {/* Content */}
      <div className="mt-1 text-[var(--light-gray)] text-sm">{Content}</div>

      {/* View Project */}
      <motion.div
        variants={{
          initial: { color: "var(--light-gray)" },
          hover: { color: "var(--primary-foreground)" },
        }}
        transition={{ duration: 0.3 }}
        className="mt-2 flex items-center gap-2 lg:mt-auto lg:pt-2"
      >
        View Project
        <motion.div
          variants={{ initial: { rotate: -39 }, hover: { rotate: 0 } }}
          transition={{ duration: 0.3 }}
        >
          <ArrowIcon />
        </motion.div>
      </motion.div>
    </motion.div>
  );
};

export default Project;
