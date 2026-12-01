import connectDB from "@/lib/mongodb";
import PersonalInfo from "@/models/PersonalInfo";
import Project from "@/models/Project";
import Skill from "@/models/Skill";
import Experience from "@/models/Experience";
import Technology from "@/models/Technology";
import type { PersonalInfo as TPersonalInfo } from "@/types/personal.type";
import type { TProject } from "@/types/project.type";
import type { TSkill } from "@/types/skills.type";
import type { Experience as TExperience } from "@/types/exprience.type";

export interface TTechnologyItem {
  _id: string;
  name: string;
  category: string;
  icon: string;
  color: string;
  description?: string;
}

export interface PortfolioData {
  personalInfo: TPersonalInfo;
  projects: TProject[];
  skills: TSkill[];
  experiences: TExperience[];
  technologies: TTechnologyItem[];
}

export interface GitHubRepoSummary {
  id: number;
  name: string;
  description: string | null;
  html_url: string;
  homepage: string | null;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  updated_at: string;
}

export interface GitHubProfileSummary {
  username: string;
  public_repos: number;
  followers: number;
  following: number;
  avatar_url: string;
  html_url: string;
  repos: GitHubRepoSummary[];
  fetchedAt: string;
  fallback?: boolean;
}

const FALLBACK_PERSONAL_INFO: TPersonalInfo = {
  _id: "default",
  name: "Md. Ebrahim",
  title: "MERN Stack Developer",
  bio: "Full-stack web developer specializing in Next.js, React, TypeScript, Node.js, and MongoDB. Building fast, scalable, and thoughtfully crafted web applications.",
  email: "ebrahimit49@gmail.com",
  phone: "+8801728068200",
  location: "Dhaka, Bangladesh",
  company: "SDB IT",
  joinDate: "2024-03-01T00:00:00.000Z",
  avatar: "/ebrahim.png",
  socialLinks: {
    github: "https://github.com/mohinranait",
    linkedin: "https://www.linkedin.com/in/mohinrana/",
    website: "https://ebrahim-beta.vercel.app/",
  },
  resumeUrl: "/cv",
};

function serialize<T>(value: unknown): T {
  return JSON.parse(JSON.stringify(value)) as T;
}

export function extractGithubUsername(githubUrl?: string): string {
  if (!githubUrl) return "mohinranait";
  try {
    const parsed = new URL(githubUrl);
    const segment = parsed.pathname.split("/").filter(Boolean)[0];
    return segment || "mohinranait";
  } catch {
    return "mohinranait";
  }
}

export async function getPortfolioData(): Promise<PortfolioData> {
  try {
    await connectDB();

    const [personalDoc, projectDocs, skillDocs, experienceDocs, techDocs] =
      await Promise.all([
        PersonalInfo.findOne({}).lean(),
        Project.find({ status: true })
          .sort({ topPriority: -1, createdAt: -1 })
          .lean(),
        Skill.find({}).sort({ order: 1, level: -1, createdAt: -1 }).lean(),
        Experience.find({})
          .sort({ current: -1, startDate: -1, order: 1 })
          .lean(),
        Technology.find({}).sort({ order: 1, name: 1 }).lean(),
      ]);

    return {
      personalInfo: personalDoc
        ? serialize<TPersonalInfo>(personalDoc)
        : FALLBACK_PERSONAL_INFO,
      projects: serialize<TProject[]>(projectDocs || []),
      skills: serialize<TSkill[]>(skillDocs || []),
      experiences: serialize<TExperience[]>(experienceDocs || []),
      technologies: serialize<TTechnologyItem[]>(techDocs || []),
    };
  } catch (error) {
    console.error("Failed to load portfolio data from MongoDB:", error);
    return {
      personalInfo: FALLBACK_PERSONAL_INFO,
      projects: [],
      skills: [],
      experiences: [],
      technologies: [],
    };
  }
}

export async function getGitHubSummary(
  username = "mohinranait"
): Promise<GitHubProfileSummary> {
  const cleanUser = username.replace(/[^a-zA-Z0-9-]/g, "") || "mohinranait";
  const headers: Record<string, string> = {
    Accept: "application/vnd.github+json",
    "User-Agent": "ebrahim-portfolio-app",
  };

  try {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 3500);

    const [userRes, reposRes] = await Promise.all([
      fetch(`https://api.github.com/users/${cleanUser}`, {
        headers,
        signal: controller.signal,
        next: { revalidate: 3600 },
      }),
      fetch(
        `https://api.github.com/users/${cleanUser}/repos?sort=updated&per_page=12`,
        {
          headers,
          signal: controller.signal,
          next: { revalidate: 3600 },
        }
      ),
    ]);

    clearTimeout(timeout);

    if (!userRes.ok || !reposRes.ok) {
      throw new Error(`GitHub API responded with ${userRes.status}`);
    }

    const userData = await userRes.json();
    const reposData = await reposRes.json();

    const filteredRepos: GitHubRepoSummary[] = Array.isArray(reposData)
      ? reposData
          .filter((r: any) => !r.fork)
          .slice(0, 6)
          .map((r: any) => ({
            id: r.id,
            name: r.name,
            description: r.description,
            html_url: r.html_url,
            homepage: r.homepage,
            language: r.language,
            stargazers_count: r.stargazers_count || 0,
            forks_count: r.forks_count || 0,
            updated_at: r.updated_at,
          }))
      : [];

    return {
      username: userData.login || cleanUser,
      public_repos: userData.public_repos ?? 0,
      followers: userData.followers ?? 0,
      following: userData.following ?? 0,
      avatar_url: userData.avatar_url || "",
      html_url: userData.html_url || `https://github.com/${cleanUser}`,
      repos: filteredRepos,
      fetchedAt: new Date().toISOString(),
    };
  } catch {
    return {
      username: cleanUser,
      public_repos: 25,
      followers: 10,
      following: 12,
      avatar_url: "",
      html_url: `https://github.com/${cleanUser}`,
      repos: [],
      fetchedAt: new Date().toISOString(),
      fallback: true,
    };
  }
}
