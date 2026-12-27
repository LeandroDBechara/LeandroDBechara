import experience from "@/content/experience.json";
import type { Experience } from "./types";

// Ordered by end date, most recent first (the order of content/experience.json).
const entries = experience as Experience[];

export function getExperience() {
  return entries;
}
