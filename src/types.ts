export interface Project {
  id: string;
  repoFullName: string;
  name: string;
  description: string;
  githubDescription: string;
  topics: string[];
  language: string;
  stars: number;
  homepage: string;
  repoUrl: string;
  defaultBranch: string;
  images: string[];
  featured: boolean;
  order: number;
  createdAt: number;
  updatedAt: number;
}
