import {
  extractGithubUsername,
  getGitHubSummary,
  getPortfolioData,
} from "@/lib/portfolio-data";
import { PortfolioClient } from "@/components/portfolio/portfolio-client";

export const dynamic = "force-dynamic";

export default async function PortfolioPage() {
  const [initialData, defaultGithub] = await Promise.all([
    getPortfolioData(),
    getGitHubSummary("mohinranait"),
  ]);

  const configuredUsername = extractGithubUsername(
    initialData.personalInfo.socialLinks?.github
  );
  const github =
    configuredUsername !== defaultGithub.username
      ? await getGitHubSummary(configuredUsername)
      : defaultGithub;

  return <PortfolioClient initialData={initialData} github={github} />;
}
