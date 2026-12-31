export const categories = [
  "Football analytics",
  "Computer vision",
  "Machine learning",
  "Software engineering",
  "Research",
] as const;
export type Category = (typeof categories)[number];
export type Project = {
  slug: string;
  title: string;
  summary: string;
  categories: Category[];
  tags: string[];
  status: "Case study" | "Study" | "In progress" | "Archive";
  cover:
    | "tracking"
    | "thirds"
    | "shirt"
    | "identity"
    | "art"
    | "dashboard"
    | "network"
    | "chat"
    | "quiz";
  featured?: boolean;
  notes?: { heading: string; text: string }[];
  link?: { label: string; href: string };
};
