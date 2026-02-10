import { navLinks } from "./data";

export type SectionName = (typeof navLinks)[number]["en"];

export type WorkTimelineItem = {
  id: string
  company: string
  role: string
  period: string
  description: string[]
  tech: string[]
}