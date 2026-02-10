import { WorkTimelineItem } from "./types"

export const workTimeline: WorkTimelineItem[] = [
  {
    id: "1",
    company: "Komodo Health",
    role: "Senior Software Engineer",
    period: "2022 – Present",
    description: [
      "Built large-scale healthcare data visualization features",
      "Led frontend architecture decisions using React and TypeScript",
      "Collaborated closely with product and design teams"
    ],
    tech: ["React", "TypeScript", "Tailwind", "GraphQL"]
  },
  {
    id: "2",
    company: "AWS",
    role: "Software Development Engineer",
    period: "2020 – 2022",
    description: [
      "Designed and implemented microservices for cloud platforms",
      "Worked on API Gateway and distributed systems",
      "Improved system reliability and observability"
    ],
    tech: ["Java", "Spring Boot", "AWS", "Kubernetes"]
  }
]
