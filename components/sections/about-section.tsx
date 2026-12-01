"use client";

import { motion } from "framer-motion";
import {
  Code,
  Palette,
  Zap,
  Users,
  Calendar,
  MapPin,
  Building2,
  GitBranch,
  ExternalLink,
  Layers,
  Star,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import Image from "next/image";
import type { PersonalInfo } from "@/types/personal.type";
import type { TProject } from "@/types/project.type";
import type { TSkill } from "@/types/skills.type";
import type { GitHubProfileSummary } from "@/lib/portfolio-data";
import { computeExperienceYears, formatMonthYear } from "@/lib/portfolio-utils";

interface AboutSectionProps {
  personalInfo: PersonalInfo;
  projects: TProject[];
  skills: TSkill[];
  github: GitHubProfileSummary;
}

const PILLARS = [
  {
    icon: Code,
    title: "Clean Architecture",
    description:
      "Modular TypeScript codebases, typed APIs, and maintainable component systems.",
  },
  {
    icon: Palette,
    title: "UI Craft & Motion",
    description:
      "Responsive interfaces with sharp typography, accessible states, and smooth interactions.",
  },
  {
    icon: Zap,
    title: "Performance First",
    description:
      "Server-rendered Next.js pages, optimized queries, and fast perceived load times.",
  },
  {
    icon: Users,
    title: "Team Collaboration",
    description:
      "Shipping production features alongside cross-functional squads of 10–16 members.",
  },
];

export function AboutSection({
  personalInfo,
  projects,
  skills,
  github,
}: AboutSectionProps) {
  const yearsExp =
    personalInfo.experienceYears?.trim() ||
    computeExperienceYears(personalInfo.joinDate);
  const avatarSrc =
    personalInfo.avatar &&
    (personalInfo.avatar.startsWith("http") ||
      personalInfo.avatar.startsWith("/"))
      ? personalInfo.avatar
      : "/ebrahim.png";

  return (
    <section id="about" className="py-20 sm:py-24 relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="mb-12"
        >
          <span className="font-mono text-xs uppercase tracking-widest text-emerald-500">
            01 // About & Engineering Profile
          </span>
          <h2 className="mt-2 text-3xl sm:text-4xl font-bold tracking-tight text-foreground">
            Building reliable web products from database to pixel.
          </h2>
        </motion.div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
          {/* Identity Card (5 cols) */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            viewport={{ once: true }}
            className="md:col-span-5 rounded-2xl border border-border/80 bg-card/80 p-6 flex flex-col justify-between gap-6"
          >
            <div className="flex items-center gap-4">
              <div className="relative w-20 h-20 rounded-2xl overflow-hidden border-2 border-emerald-500/40 shrink-0 bg-secondary">
                <Image
                  src={avatarSrc}
                  alt={personalInfo.name}
                  fill
                  className="object-cover"
                />
              </div>
              <div>
                <h3 className="text-xl font-bold text-foreground">
                  {personalInfo.name}
                </h3>
                <p className="text-sm font-medium text-emerald-500">
                  {personalInfo.title}
                </p>
                <div className="flex items-center gap-1.5 text-xs text-muted-foreground mt-1">
                  <MapPin className="w-3.5 h-3.5 text-emerald-500" />
                  <span>{personalInfo.location || "Dhaka, Bangladesh"}</span>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="rounded-xl bg-secondary/60 border border-border/60 p-3.5">
                <div className="flex items-center gap-1.5 text-xs text-muted-foreground mb-1">
                  <Building2 className="w-3.5 h-3.5 text-emerald-500" />
                  Current Team
                </div>
                <p className="font-semibold text-sm text-foreground">
                  {personalInfo.company || "SDB IT"}
                </p>
              </div>
              <div className="rounded-xl bg-secondary/60 border border-border/60 p-3.5">
                <div className="flex items-center gap-1.5 text-xs text-muted-foreground mb-1">
                  <Calendar className="w-3.5 h-3.5 text-emerald-500" />
                  Coding Since
                </div>
                <p className="font-semibold text-sm text-foreground">
                  {formatMonthYear(personalInfo.joinDate) || "Mar 2024"}
                </p>
              </div>
            </div>
          </motion.div>

          {/* Story + Metrics Card (7 cols) */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.08 }}
            viewport={{ once: true }}
            className="md:col-span-7 rounded-2xl border border-border/80 bg-card/80 p-6 flex flex-col justify-between gap-6"
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <Badge
                  variant="secondary"
                  className="font-mono text-xs text-emerald-600 dark:text-emerald-400 bg-emerald-500/10 border border-emerald-500/20"
                >
                  Engineering Mindset
                </Badge>
                <span className="font-mono text-xs text-muted-foreground">
                  Next.js • Prisma • PostgreSQL • MERN
                </span>
              </div>
              <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
                {personalInfo.bio} I focus on crafting full-stack applications
                with clean API contracts, responsive component design systems,
                and resilient PostgreSQL / Node.js backends that scale smoothly in
                production.
              </p>
            </div>

            {/* Key Metrics Strip */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2 border-t border-border/60">
              <div>
                <p className="text-2xl font-bold text-foreground font-mono">
                  {yearsExp}
                </p>
                <p className="text-xs text-muted-foreground">Years Experience</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground font-mono">
                  {Math.max(projects.length, 3)}+
                </p>
                <p className="text-xs text-muted-foreground">Live Products</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground font-mono">
                  {Math.max(skills.length, 15)}+
                </p>
                <p className="text-xs text-muted-foreground">Core Skills</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-emerald-500 font-mono">
                  {github.public_repos}
                </p>
                <p className="text-xs text-muted-foreground">GitHub Repos</p>
              </div>
            </div>
          </motion.div>

          {/* 4 Engineering Pillars */}
          {PILLARS.map((pillar, index) => (
            <motion.div
              key={pillar.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: index * 0.06 }}
              viewport={{ once: true }}
              className="md:col-span-6 lg:col-span-3 rounded-2xl border border-border/80 bg-card/60 hover:bg-card hover:border-emerald-500/40 p-5 transition-all duration-200"
            >
              <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center mb-4">
                <pillar.icon className="w-5 h-5 text-emerald-500" />
              </div>
              <h3 className="font-semibold text-base text-foreground mb-1.5">
                {pillar.title}
              </h3>
              <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                {pillar.description}
              </p>
            </motion.div>
          ))}

          {/* Live GitHub Recent Repositories Strip (if fetched) */}
          {github.repos && github.repos.length > 0 && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              viewport={{ once: true }}
              className="md:col-span-12 rounded-2xl border border-border/80 bg-card/70 p-6"
            >
              <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                <div className="flex items-center gap-2">
                  <GitBranch className="w-4 h-4 text-emerald-500" />
                  <h3 className="font-semibold text-sm sm:text-base text-foreground">
                    Recent Open-Source Activity
                  </h3>
                  <Badge variant="outline" className="font-mono text-[11px]">
                    @{github.username}
                  </Badge>
                </div>
                <a
                  href={github.html_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-medium text-emerald-500 hover:underline inline-flex items-center gap-1"
                >
                  View GitHub Profile
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>

              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
                {github.repos.slice(0, 3).map((repo) => (
                  <a
                    key={repo.id}
                    href={repo.html_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group rounded-xl border border-border/70 bg-secondary/40 hover:bg-secondary/80 hover:border-emerald-500/40 p-4 transition-all flex flex-col justify-between gap-2"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-mono text-xs font-semibold text-foreground group-hover:text-emerald-500 truncate">
                          {repo.name}
                        </span>
                        <ExternalLink className="w-3 h-3 text-muted-foreground shrink-0" />
                      </div>
                      <p className="text-xs text-muted-foreground line-clamp-2 mt-1">
                        {repo.description ||
                          "Full-stack web application repository."}
                      </p>
                    </div>
                    <div className="flex items-center justify-between text-[11px] font-mono text-muted-foreground pt-1">
                      <span className="inline-flex items-center gap-1">
                        <Layers className="w-3 h-3 text-emerald-500" />
                        {repo.language || "TypeScript"}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <Star className="w-3 h-3 text-amber-400" />
                        {repo.stargazers_count}
                      </span>
                    </div>
                  </a>
                ))}
              </div>
            </motion.div>
          )}
        </div>
      </div>
    </section>
  );
}
