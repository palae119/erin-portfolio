export interface Project {
  slug: string;
  title: string;
  category: string;
  cover: number;
  subtitle: string;
  overview: string;
  boards: { page: number; caption: string }[];
}
export const projects: Project[];
export const categories: string[];
export const email: string;
