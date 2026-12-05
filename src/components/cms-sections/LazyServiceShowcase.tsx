"use client";

import dynamic from "next/dynamic";

export const LazyServiceScrollShowcase = dynamic(
  () =>
    import("@/components/sections/ServiceScrollShowcase").then(
      (mod) => mod.ServiceScrollShowcase,
    ),
  { ssr: false },
);
