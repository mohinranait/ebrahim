"use client";

import { useState } from "react";
import { ArrowUp, Command as CommandIcon, Github, Linkedin, Mail, Terminal } from "lucide-react";
import Link from "next/link";
import type { PortfolioData, GitHubProfileSummary } from "@/lib/portfolio-data";
import { Navbar } from "@/components/shared/Navbar";
import { HeroSection } from "@/components/sections/hero-section";
import { AboutSection } from "@/components/sections/about-section";
import ExperienceSection from "@/components/sections/experience-section";
import { SkillsSection } from "@/components/sections/skills-section";
import { Projects } from "@/components/sections/projects-section";
import ContactSection from "@/components/sections/contact-section";
import { CommandPalette } from "@/components/portfolio/command-palette";

interface PortfolioClientProps {
  initialData: PortfolioData;
  github: GitHubProfileSummary;
}

export function PortfolioClient({ initialData, github }: PortfolioClientProps) {
  const [commandOpen, setCommandOpen] = useState(false);
  const { personalInfo, projects, skills, experiences, technologies } =
    initialData;

  const currentYear = new Date().getFullYear();

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col">
      <Navbar
        name={personalInfo.name}
        onOpenCommandPalette={() => setCommandOpen(true)}
      />

      <CommandPalette
        open={commandOpen}
        onOpenChange={setCommandOpen}
        personalInfo={personalInfo}
        projects={projects}
      />

      <main className="flex-1">
        <HeroSection
          personalInfo={personalInfo}
          projects={projects}
          skills={skills}
          github={github}
        />

        <AboutSection
          personalInfo={personalInfo}
          projects={projects}
          skills={skills}
          github={github}
        />

        <ExperienceSection experiences={experiences} />

        <SkillsSection skills={skills} technologies={technologies} />

        <Projects
          projects={projects}
          githubUrl={personalInfo.socialLinks?.github}
        />

        <ContactSection personalInfo={personalInfo} />
      </main>

      <footer className="border-t border-border/70 bg-card/50 py-10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2.5 text-sm text-muted-foreground">
            <span className="w-7 h-7 rounded-lg bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center text-emerald-500">
              <Terminal className="w-3.5 h-3.5" />
            </span>
            <span>
              © {currentYear}{" "}
              <strong className="text-foreground font-semibold">
                {personalInfo.name}
              </strong>
              . Crafted with Next.js, TypeScript &amp; MongoDB.
            </span>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setCommandOpen(true)}
              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border border-border/70 bg-secondary/50 hover:bg-secondary text-xs font-mono text-muted-foreground hover:text-foreground transition-colors"
            >
              <CommandIcon className="w-3 h-3" />
              <span>K</span>
            </button>

            {personalInfo.socialLinks?.github && (
              <a
                href={personalInfo.socialLinks.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="p-2 rounded-lg border border-border/70 text-muted-foreground hover:text-foreground hover:border-emerald-500/40 transition-colors"
              >
                <Github className="w-4 h-4" />
              </a>
            )}
            {personalInfo.socialLinks?.linkedin && (
              <a
                href={personalInfo.socialLinks.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="p-2 rounded-lg border border-border/70 text-muted-foreground hover:text-foreground hover:border-emerald-500/40 transition-colors"
              >
                <Linkedin className="w-4 h-4" />
              </a>
            )}
            <a
              href={`mailto:${personalInfo.email}`}
              aria-label="Email"
              className="p-2 rounded-lg border border-border/70 text-muted-foreground hover:text-foreground hover:border-emerald-500/40 transition-colors"
            >
              <Mail className="w-4 h-4" />
            </a>
            <Link
              href="/admin"
              className="text-xs font-mono text-muted-foreground hover:text-emerald-500 px-2 py-1"
            >
              Admin
            </Link>
            <a
              href="#home"
              aria-label="Back to top"
              className="p-2 rounded-lg border border-border/70 text-muted-foreground hover:text-emerald-500 hover:border-emerald-500/40 transition-colors"
            >
              <ArrowUp className="w-4 h-4" />
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
