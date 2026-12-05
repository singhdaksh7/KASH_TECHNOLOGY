"use client";

import dynamic from "next/dynamic";

export const LazyFormEmbed = dynamic(
  () => import("./FormEmbed").then((mod) => mod.FormEmbed),
  { ssr: false },
);
