"use client";

import { useState, useEffect, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowRight,
  Check,
  Copy,
  Download,
  FileText,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Sparkles,
  Terminal as TerminalIcon,
  Code2,
  Braces,
  ChevronRight,
  GitBranch,
  Star,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import Link from "next/link";
import { toast } from "sonner";
import type { PersonalInfo } from "@/types/personal.type";
import type { TProject } from "@/types/project.type";
import type { TSkill } from "@/types/skills.type";
import type { GitHubProfileSummary } from "@/lib/portfolio-data";
import { computeExperienceYears } from "@/lib/portfolio-utils";
import { cn } from "@/lib/utils";

interface HeroSectionProps {
  personalInfo: PersonalInfo;
  projects: TProject[];
  skills: TSkill[];
  github: GitHubProfileSummary;
}

const ROLES = [
  "Full-Stack Web Developer",
  "Next.js & TypeScript Engineer",
  "MERN Stack Architect",
  "UI/UX Focused Builder",
];

type TabKey = "profile.ts" | "stack.json" | "terminal";

export function HeroSection({
  personalInfo,
  projects,
  skills,
  github,
}: HeroSectionProps) {
  const [roleIndex, setRoleIndex] = useState(0);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [activeTab, setActiveTab] = useState<TabKey>("profile.ts");
  const [terminalInput, setTerminalInput] = useState("");
  const [terminalHistory, setTerminalHistory] = useState<
    Array<{ cmd: string; output: string[] }>
  >([
    {
      cmd: "whoami",
      output: [
        `${personalInfo.name} — ${personalInfo.title} @ ${personalInfo.company || "SDB IT"}`,
        `Location: ${personalInfo.location || "Dhaka, Bangladesh"}`,
        `Type "help" or click a command below to explore.`,
      ],
    },
  ]);

  useEffect(() => {
    const timer = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % ROLES.length);
    }, 3200);
    return () => clearInterval(timer);
  }, []);

  const yearsExp = useMemo(
    () =>
      personalInfo.experienceYears?.trim() ||
      computeExperienceYears(personalInfo.joinDate),
    [personalInfo.experienceYears, personalInfo.joinDate]
  );

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(personalInfo.email);
      setCopiedEmail(true);
      toast.success("Email copied to clipboard", {
        description: personalInfo.email,
      });
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      toast.error("Could not copy email");
    }
  };

  const runTerminalCommand = (rawCmd: string) => {
    const cmd = rawCmd.trim().toLowerCase();
    if (!cmd) return;

    if (cmd === "clear") {
      setTerminalHistory([]);
      setTerminalInput("");
      return;
    }

    let output: string[] = [];
    if (cmd === "help") {
      output = [
        "Available commands:",
        "  whoami     — developer profile summary",
        "  skills     — top frontend & backend stack",
        "  projects   — active shipped projects",
        "  github     — live GitHub stats",
        "  contact    — direct email & socials",
        "  clear      — clear terminal output",
      ];
    } else if (cmd === "whoami") {
      output = [
        `name: ${personalInfo.name}`,
        `role: ${personalInfo.title} at ${personalInfo.company || "SDB IT"}`,
        `exp:  ${yearsExp} years building production web apps`,
        `city: ${personalInfo.location || "Dhaka, Bangladesh"}`,
      ];
    } else if (cmd === "skills") {
      const topSkills = skills.slice(0, 10).map((s) => s.name);
      output = [
        `Loaded ${skills.length} skills across full-stack:`,
        topSkills.length > 0
          ? `  ${topSkills.join(" • ")}`
          : "  Next.js • React • TypeScript • Node.js • MongoDB",
      ];
    } else if (cmd === "projects") {
      output =
        projects.length > 0
          ? projects.slice(0, 4).map((p, i) => `  [${i + 1}] ${p.title}`)
          : ["  Check the Projects section below!"];
    } else if (cmd === "github") {
      output = [
        `github.com/${github.username}`,
        `  public repos: ${github.public_repos} | followers: ${github.followers}`,
      ];
    } else if (cmd === "contact") {
      output = [
        `email:  ${personalInfo.email}`,
        `phone:  ${personalInfo.phone || "+8801728068200"}`,
        `github: ${personalInfo.socialLinks?.github || "github.com/mohinranait"}`,
      ];
    } else {
      output = [`command not found: "${cmd}". Try "help".`];
    }

    setTerminalHistory((prev) => [...prev.slice(-4), { cmd: rawCmd, output }]);
    setTerminalInput("");
  };

  const stackGroups = useMemo(() => {
    const byCat = (cat: string) =>
      skills
        .filter((s) => s.category.toLowerCase() === cat)
        .slice(0, 5)
        .map((s) => s.name);
    return {
      frontend: byCat("frontend"),
      backend: byCat("backend"),
      database: byCat("database"),
      tools: byCat("tools"),
    };
  }, [skills]);

  return (
    <section
      id="home"
      className="relative pt-28 pb-16 sm:pt-36 sm:pb-24 overflow-hidden"
    >
      {/* Architectural Grid & Radial Glow */}
      <div className="absolute inset-0 bg-grid-pattern pointer-events-none [mask-image:radial-gradient(ellipse_at_center,black_45%,transparent_85%)]" />
      <div className="absolute -top-24 left-1/4 w-[480px] h-[480px] rounded-full bg-emerald-500/10 blur-[120px] pointer-events-none" />
      <div className="absolute top-1/3 right-1/6 w-[380px] h-[380px] rounded-full bg-cyan-500/10 blur-[120px] pointer-events-none" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 relative z-10">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          {/* Left Editorial Column */}
          <div className="lg:col-span-7 space-y-6">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="inline-flex flex-wrap items-center gap-2"
            >
              <Badge
                variant="outline"
                className="rounded-full px-3 py-1 border-emerald-500/30 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 font-medium text-xs gap-1.5"
              >
                <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
                Currently building at {personalInfo.company || "SDB IT"}
              </Badge>
              <Badge
                variant="secondary"
                className="rounded-full px-3 py-1 text-xs font-mono text-muted-foreground gap-1"
              >
                <MapPin className="w-3 h-3 text-emerald-500" />
                {personalInfo.location || "Dhaka, BD"}
              </Badge>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.08 }}
              className="space-y-3"
            >
              <p className="font-mono text-sm text-emerald-600 dark:text-emerald-400">
                Hi, I&apos;m {personalInfo.name}
              </p>

              <h1 className="text-4xl sm:text-5xl lg:text-[3.5rem] font-extrabold tracking-tight leading-[1.08] text-foreground">
                Crafting modern{" "}
                <span className="bg-gradient-to-r from-emerald-500 via-teal-400 to-cyan-500 bg-clip-text text-transparent">
                  full-stack
                </span>{" "}
                web experiences.
              </h1>

              {/* Kinetic Role Indicator */}
              <div className="h-8 flex items-center gap-2 text-base sm:text-lg font-medium text-muted-foreground">
                <Sparkles className="w-4 h-4 text-emerald-500 shrink-0" />
                <AnimatePresence mode="wait">
                  <motion.span
                    key={ROLES[roleIndex]}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.28 }}
                    className="text-foreground font-semibold"
                  >
                    {ROLES[roleIndex]}
                  </motion.span>
                </AnimatePresence>
              </div>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.14 }}
              className="text-base sm:text-lg text-muted-foreground leading-relaxed max-w-2xl"
            >
              {personalInfo.bio}
            </motion.p>

            {/* Primary CTA Row */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="flex flex-wrap items-center gap-3 pt-1"
            >
              <a href="#projects">
                <Button
                  size="lg"
                  className="rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white font-semibold px-6 shadow-lg shadow-emerald-500/20 group"
                >
                  Explore Projects
                  <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-0.5 transition-transform" />
                </Button>
              </a>

              <Link href="/cv" target="_blank">
                <Button
                  size="lg"
                  variant="outline"
                  className="rounded-xl border-border bg-card/80 text-foreground hover:bg-secondary hover:text-foreground hover:border-emerald-500/50 font-medium px-5 gap-2"
                >
                  <FileText className="w-4 h-4 text-emerald-500" />
                  Interactive CV
                </Button>
              </Link>

              {personalInfo.resumeUrl && personalInfo.resumeUrl !== "/cv" && (
                <a
                  href={personalInfo.resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Button
                    size="lg"
                    variant="ghost"
                    className="rounded-xl text-muted-foreground hover:bg-secondary hover:text-foreground gap-2"
                  >
                    <Download className="w-4 h-4" />
                    Resume PDF
                  </Button>
                </a>
              )}
            </motion.div>

            {/* Socials + 1-Click Copy Email */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.26 }}
              className="flex flex-wrap items-center gap-3 pt-3"
            >
              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl border border-border/80 bg-card/80 hover:border-emerald-500/40 text-xs sm:text-sm font-mono text-muted-foreground hover:text-foreground transition-colors"
              >
                {copiedEmail ? (
                  <Check className="w-3.5 h-3.5 text-emerald-500" />
                ) : (
                  <Copy className="w-3.5 h-3.5 text-emerald-500" />
                )}
                <span>{personalInfo.email}</span>
              </button>

              <div className="flex items-center gap-2">
                {personalInfo.socialLinks?.github && (
                  <a
                    href={personalInfo.socialLinks.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="GitHub Profile"
                    className="p-2.5 rounded-xl border border-border/80 bg-card/80 hover:border-emerald-500/40 text-muted-foreground hover:text-foreground transition-colors"
                  >
                    <Github className="w-4 h-4" />
                  </a>
                )}
                {personalInfo.socialLinks?.linkedin && (
                  <a
                    href={personalInfo.socialLinks.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="LinkedIn Profile"
                    className="p-2.5 rounded-xl border border-border/80 bg-card/80 hover:border-emerald-500/40 text-muted-foreground hover:text-foreground transition-colors"
                  >
                    <Linkedin className="w-4 h-4" />
                  </a>
                )}
                <a
                  href={`mailto:${personalInfo.email}`}
                  aria-label="Send Email"
                  className="p-2.5 rounded-xl border border-border/80 bg-card/80 hover:border-emerald-500/40 text-muted-foreground hover:text-foreground transition-colors"
                >
                  <Mail className="w-4 h-4" />
                </a>
              </div>
            </motion.div>
          </div>

          {/* Right Interactive Code / Terminal Workbench */}
          <motion.div
            initial={{ opacity: 0, scale: 0.97, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.15 }}
            className="lg:col-span-5"
          >
            <div className="rounded-2xl border border-border/80 bg-card/90 backdrop-blur-xl shadow-2xl shadow-black/10 dark:shadow-black/50 overflow-hidden">
              {/* Window Titlebar + File Tabs */}
              <div className="flex items-center justify-between px-4 py-2.5 border-b border-border/70 bg-secondary/40">
                <div className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-rose-500/80" />
                  <span className="w-2.5 h-2.5 rounded-full bg-amber-500/80" />
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/80" />
                </div>

                <div className="flex items-center gap-1 text-[11px] font-mono">
                  {(["profile.ts", "stack.json", "terminal"] as TabKey[]).map(
                    (tab) => (
                      <button
                        key={tab}
                        type="button"
                        onClick={() => setActiveTab(tab)}
                        className={cn(
                          "px-2.5 py-1 rounded-md transition-colors flex items-center gap-1",
                          activeTab === tab
                            ? "bg-background text-emerald-500 border border-border/80 font-medium"
                            : "text-muted-foreground hover:text-foreground"
                        )}
                      >
                        {tab === "profile.ts" && (
                          <Code2 className="w-3 h-3" />
                        )}
                        {tab === "stack.json" && (
                          <Braces className="w-3 h-3" />
                        )}
                        {tab === "terminal" && (
                          <TerminalIcon className="w-3 h-3" />
                        )}
                        {tab}
                      </button>
                    )
                  )}
                </div>
              </div>

              {/* Editor / Terminal Content */}
              <div className="p-4 sm:p-5 font-mono text-xs sm:text-[13px] leading-relaxed min-h-[295px] flex flex-col justify-between bg-slate-950 text-slate-200">
                {activeTab === "profile.ts" && (
                  <pre className="overflow-x-auto whitespace-pre-wrap">
                    <code>
                      <span className="text-purple-400">export const</span>{" "}
                      <span className="text-cyan-300">developer</span>{" "}
                      <span className="text-slate-400">=</span>{" "}
                      <span className="text-amber-300">{"{"}</span>
                      {"\n"}
                      {"  "}name:{" "}
                      <span className="text-emerald-400">
                        &quot;{personalInfo.name}&quot;
                      </span>
                      ,{"\n"}
                      {"  "}role:{" "}
                      <span className="text-emerald-400">
                        &quot;{personalInfo.title}&quot;
                      </span>
                      ,{"\n"}
                      {"  "}company:{" "}
                      <span className="text-emerald-400">
                        &quot;{personalInfo.company || "SDB IT"}&quot;
                      </span>
                      ,{"\n"}
                      {"  "}experience:{" "}
                      <span className="text-emerald-400">
                        &quot;{yearsExp} years&quot;
                      </span>
                      ,{"\n"}
                      {"  "}focus: [
                      <span className="text-emerald-400">
                        &quot;Next.js&quot;
                      </span>
                      ,{" "}
                      <span className="text-emerald-400">
                        &quot;TypeScript&quot;
                      </span>
                      ,{" "}
                      <span className="text-emerald-400">
                        &quot;Prisma&quot;
                      </span>
                      ,{" "}
                      <span className="text-emerald-400">
                        &quot;PostgreSQL&quot;
                      </span>
                      ,{" "}
                      <span className="text-emerald-400">
                        &quot;MongoDB&quot;
                      </span>
                      ],{"\n"}
                      {"  "}shippedProjects:{" "}
                      <span className="text-amber-300">
                        {Math.max(projects.length, 3)}
                      </span>
                      ,{"\n"}
                      {"  "}openToCollaborate:{" "}
                      <span className="text-cyan-400">true</span>
                      {"\n"}
                      <span className="text-amber-300">{"}"}</span>;
                    </code>
                  </pre>
                )}

                {activeTab === "stack.json" && (
                  <pre className="overflow-x-auto whitespace-pre-wrap text-slate-200">
                    {JSON.stringify(stackGroups, null, 2)}
                  </pre>
                )}

                {activeTab === "terminal" && (
                  <div className="flex flex-col h-full justify-between gap-3">
                    <div className="space-y-2 max-h-[210px] overflow-y-auto pr-1">
                      {terminalHistory.map((item, idx) => (
                        <div key={idx} className="space-y-0.5">
                          <div className="flex items-center gap-1.5 text-emerald-400">
                            <ChevronRight className="w-3.5 h-3.5 shrink-0" />
                            <span>{item.cmd}</span>
                          </div>
                          {item.output.map((line, lineIdx) => (
                            <div
                              key={lineIdx}
                              className="text-slate-300 pl-5 whitespace-pre-wrap"
                            >
                              {line}
                            </div>
                          ))}
                        </div>
                      ))}
                    </div>

                    <div className="space-y-2 pt-2 border-t border-slate-800">
                      <div className="flex flex-wrap gap-1.5">
                        {["help", "skills", "projects", "github", "clear"].map(
                          (quick) => (
                            <button
                              key={quick}
                              type="button"
                              onClick={() => runTerminalCommand(quick)}
                              className="px-2 py-0.5 rounded bg-slate-800/90 hover:bg-emerald-500/20 text-[11px] text-slate-300 hover:text-emerald-300 border border-slate-700 transition-colors"
                            >
                              {quick}
                            </button>
                          )
                        )}
                      </div>

                      <form
                        onSubmit={(e) => {
                          e.preventDefault();
                          runTerminalCommand(terminalInput);
                        }}
                        className="flex items-center gap-1.5"
                      >
                        <span className="text-emerald-400">$</span>
                        <input
                          type="text"
                          value={terminalInput}
                          onChange={(e) => setTerminalInput(e.target.value)}
                          placeholder="type a command (e.g. help)..."
                          className="w-full bg-transparent text-slate-100 placeholder:text-slate-500 focus:outline-none text-xs"
                        />
                      </form>
                    </div>
                  </div>
                )}

                {/* Status Bar Footer */}
                <div className="mt-4 pt-3 border-t border-slate-800/90 flex items-center justify-between text-[11px] text-slate-400">
                  <span className="flex items-center gap-1.5">
                    <GitBranch className="w-3.5 h-3.5 text-emerald-400" />
                    main • @{github.username}
                  </span>
                  <span className="flex items-center gap-3">
                    <span>{github.public_repos} repos</span>
                    <span className="flex items-center gap-1">
                      <Star className="w-3 h-3 text-amber-400" />
                      {github.followers} followers
                    </span>
                  </span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
