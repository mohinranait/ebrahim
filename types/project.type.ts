
export interface TProject {
  _id: string;
  title: string;
  description: string;
  image: string;
  technologies: string[];
  liveUrl: string;
  githubUrl: string;
  featured: boolean;
  status: boolean;
  topPriority: number;
  order?: number;
}