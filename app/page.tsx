import {
  extractGithubUsername,
  getGitHubSummary,
  getPortfolioData,
} from "@/lib/portfolio-data";
import { PortfolioClient } from "@/components/portfolio/portfolio-client";

export const dynamic = "force-dynamic";

export default async function PortfolioPage() {
  const initialData = await getPortfolioData();
  const githubUsername = extractGithubUsername(
    initialData.personalInfo.socialLinks?.github
  );
  const github = await getGitHubSummary(githubUsername);

  return <PortfolioClient initialData={initialData} github={github} />;
}
