"use client";

// The Studio only runs in the browser, so it must be loaded from a client component.
import { NextStudio } from "next-sanity/studio";
import config from "@/sanity.config";

export default function Studio() {
  return <NextStudio config={config} />;
}
