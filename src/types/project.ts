export interface Project {
  id: number;
  title: string;
  description: string;
  image_url: string;
  link: string;
  technologies: string;
  repo_url: string;
  status: string;
  created_at?: string;
}