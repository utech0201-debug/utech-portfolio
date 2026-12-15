export type ProjectPreviewVariant =
  | "storefront"
  | "events"
  | "venueflow"
  | "learning"
  | "systems";

export type ProjectMetric = {
  label: string;
  value: string;
  icon: string;
  progress?: number;
};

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
  stats?: {
    linesOfCode: string;
    components: number;
    files: number;
    duration: string;
    performance: number;
    version: string;
    metrics?: ProjectMetric[];
  };
}
