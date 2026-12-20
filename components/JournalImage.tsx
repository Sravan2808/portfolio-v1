"use client";

import Image from "next/image";
import { useState } from "react";

export default function JournalImage({ src, alt }: { src: string; alt: string }) {
  const [failed, setFailed] = useState(false);
  if (failed) return <p className="mt-4 text-center">Image unavailable</p>;
  return (
    <Image unoptimized src={src} alt={alt} width={640} height={480}
      className="mt-4 h-auto w-full rounded-sm" referrerPolicy="no-referrer"
      onError={() => setFailed(true)} />
  );
}
