export type ProjectPreviewVariant =
  | "storefront"
  | "events"
  | "venueflow"
  | "learning"
  | "systems";

export interface Project {
  id: number;
  slug: string;
  title: string;
  category: string;
  status: "Live" | "In progress" | "Learning";
  description: string;
  overview: string;
  image?: string;
  preview?: ProjectPreviewVariant;
  gallery: string[];
  github?: string;
  demo?: string;
  technologies: string[];
  features: string[];
  architecture: string[];
  challenges: string[];
  lessons: string[];
  futurePlans: string[];
  timeline: string[];
}
