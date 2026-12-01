import { unstable_cache } from "next/cache";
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
  category?: string;
  icon?: string;
  color?: string;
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
  title: "Full-Stack Web Developer",
  bio: "Full-Stack Web Developer with 2.5+ years of experience building scalable ERP, POS, SaaS, and e-commerce applications.",
  email: "ebrahimit49@gmail.com",
  phone: "+8801728068200",
  location: "Dhaka, Bangladesh",
  company: "AkaarIT LTD",
  joinDate: "2024-03-01T00:00:00.000Z",
  experienceYears: "2.5+",
  avatar: "/ebrahim.png",
  socialLinks: {
    github: "https://github.com/mohinranait",
    linkedin: "https://www.linkedin.com/in/mohinrana/",
    website: "https://ebrahim-delta.vercel.app/",
  },
  resumeUrl: "/cv",
};

function toPlain(value: any): any {
  if (value === null || value === undefined) return value;
  if (value instanceof Date) return value.toISOString();
  if (Array.isArray(value)) return value.map(toPlain);
  if (typeof value === "object") {
    if (typeof value.toHexString === "function") return value.toHexString();
    const out: Record<string, any> = {};
    for (const key of Object.keys(value)) {
      if (key === "__v") continue;
      out[key] = toPlain(value[key]);
    }
    return out;
  }
  return value;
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

export async function getPortfolioDataUncached(): Promise<PortfolioData> {
  try {
    await connectDB();

    const [personalDoc, projectDocs, skillDocs, experienceDocs, techDocs] =
      await Promise.all([
        PersonalInfo.findOne({})
          .select("-__v -createdAt -updatedAt")
          .lean(),
        Project.find({ status: true })
          .select(
            "title description image technologies liveUrl githubUrl featured status topPriority order"
          )
          .sort({ order: 1, topPriority: -1, createdAt: -1 })
          .lean(),
        Skill.find({})
          .select("name level category icon image color status order")
          .sort({ order: 1, createdAt: -1 })
          .lean(),
        Experience.find({})
          .select(
            "company position type startDate endDate current description achievements technologies teamSize location order"
          )
          .sort({ current: -1, startDate: -1, order: 1 })
          .lean(),
        Technology.find({})
          .select("name category icon color")
          .sort({ order: 1, name: 1 })
          .lean(),
      ]);

    return {
      personalInfo: personalDoc
        ? (toPlain(personalDoc) as TPersonalInfo)
        : FALLBACK_PERSONAL_INFO,
      projects: (toPlain(projectDocs) as TProject[]) || [],
      skills: (toPlain(skillDocs) as TSkill[]) || [],
      experiences: (toPlain(experienceDocs) as TExperience[]) || [],
      technologies: (toPlain(techDocs) as TTechnologyItem[]) || [],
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

export const getPortfolioData = unstable_cache(
  async () => getPortfolioDataUncached(),
  ["portfolio-home-data-v1"],
  { revalidate: 300, tags: ["portfolio"] }
);

async function fetchGitHubSummaryUncached(
  username = "mohinranait"
): Promise<GitHubProfileSummary> {
  const cleanUser = username.replace(/[^a-zA-Z0-9-]/g, "") || "mohinranait";
  const headers: Record<string, string> = {
    Accept: "application/vnd.github+json",
    "User-Agent": "ebrahim-portfolio-app",
  };

  try {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 1800);

    const [userRes, reposRes] = await Promise.all([
      fetch(`https://api.github.com/users/${cleanUser}`, {
        headers,
        signal: controller.signal,
        next: { revalidate: 3600 },
      }),
      fetch(
        `https://api.github.com/users/${cleanUser}/repos?sort=updated&per_page=10`,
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

    const [userData, reposData] = await Promise.all([
      userRes.json(),
      reposRes.json(),
    ]);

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
      public_repos: 90,
      followers: 4,
      following: 5,
      avatar_url: "",
      html_url: `https://github.com/${cleanUser}`,
      repos: [],
      fetchedAt: new Date().toISOString(),
      fallback: true,
    };
  }
}

export const getGitHubSummary = unstable_cache(
  async (username = "mohinranait") => fetchGitHubSummaryUncached(username),
  ["github-profile-summary-v1"],
  { revalidate: 3600, tags: ["github"] }
);
