"use client";

import { useState, useMemo } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import {
  ExternalLink,
  Github,
  Search,
  Sparkles,
  ArrowUpRight,
  Layers,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import type { TProject } from "@/types/project.type";
import { cleanProjectTechs } from "@/lib/portfolio-utils";
import { cn } from "@/lib/utils";

interface ProjectsProps {
  projects: TProject[];
  githubUrl?: string;
}

export function Projects({
  projects,
  githubUrl = "https://github.com/mohinranait",
}: ProjectsProps) {
  const [filter, setFilter] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedProject, setSelectedProject] = useState<TProject | null>(null);

  const normalizedProjects = useMemo(
    () =>
      projects.map((p) => ({
        ...p,
        cleanedTechs: cleanProjectTechs(p.technologies),
      })),
    [projects]
  );

  const topStacks = useMemo(() => {
    const counts = new Map<string, number>();
    for (const p of normalizedProjects) {
      for (const tech of p.cleanedTechs) {
        counts.set(tech, (counts.get(tech) || 0) + 1);
      }
    }
    return Array.from(counts.entries())
      .sort((a, b) => b[1] - a[1])
      .slice(0, 4)
      .map(([name]) => name);
  }, [normalizedProjects]);

  const filteredProjects = useMemo(() => {
    return normalizedProjects.filter((project) => {
      const matchesSearch =
        !searchQuery.trim() ||
        project.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        project.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        project.cleanedTechs.some((t) =>
          t.toLowerCase().includes(searchQuery.toLowerCase())
        );

      if (!matchesSearch) return false;
      if (filter === "all") return true;
      if (filter === "featured")
        return project.featured || project.topPriority >= 10;

      return project.cleanedTechs.some(
        (t) => t.toLowerCase() === filter.toLowerCase()
      );
    });
  }, [normalizedProjects, filter, searchQuery]);

  const filterTabs = [
    { key: "all", label: "All Projects" },
    { key: "featured", label: "Featured" },
    ...topStacks.map((stack) => ({ key: stack, label: stack })),
  ];

  return (
    <section id="projects" className="py-20 sm:py-24 relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10"
        >
          <div>
            <span className="font-mono text-xs uppercase tracking-widest text-emerald-500">
              04 // Selected Works
            </span>
            <h2 className="mt-2 text-3xl sm:text-4xl font-bold tracking-tight text-foreground">
              Featured Projects
            </h2>
            <p className="mt-2 text-muted-foreground max-w-xl">
              Full-stack web applications designed for performance, clean UX,
              and real-world business workflows.
            </p>
          </div>

          <div className="relative w-full lg:w-72">
            <Search className="w-4 h-4 text-muted-foreground absolute left-3 top-1/2 -translate-y-1/2" />
            <Input
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search projects or stack..."
              className="pl-9 rounded-xl bg-card border-border/80"
            />
          </div>
        </motion.div>

        {/* Filter Chips */}
        <div className="flex flex-wrap gap-2 mb-8">
          {filterTabs.map((tab) => (
            <button
              key={tab.key}
              type="button"
              onClick={() => setFilter(tab.key)}
              className={cn(
                "px-3.5 py-1.5 rounded-xl text-xs font-medium border transition-all",
                filter === tab.key
                  ? "bg-emerald-500 text-white border-emerald-500 shadow-sm shadow-emerald-500/20"
                  : "bg-card/80 text-muted-foreground border-border/80 hover:text-foreground hover:border-emerald-500/40"
              )}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        {filteredProjects.length === 0 ? (
          <div className="rounded-2xl border border-border/70 bg-card/60 p-12 text-center space-y-3">
            <Layers className="w-8 h-8 text-muted-foreground mx-auto" />
            <p className="text-muted-foreground">
              No projects match &quot;{searchQuery || filter}&quot;.
            </p>
            <Button
              variant="outline"
              size="sm"
              onClick={() => {
                setFilter("all");
                setSearchQuery("");
              }}
            >
              Reset Filters
            </Button>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProjects.map((project, index) => (
              <motion.article
                key={project._id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: index * 0.06 }}
                viewport={{ once: true }}
                className="group rounded-2xl border border-border/80 bg-card/85 hover:bg-card hover:border-emerald-500/40 overflow-hidden flex flex-col transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-emerald-500/5"
              >
                {/* Thumbnail */}
                <div
                  onClick={() => setSelectedProject(project)}
                  className="relative h-48 overflow-hidden bg-secondary cursor-pointer"
                >
                  <Image
                    src={project.image || "/placeholder.svg"}
                    alt={project.title}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent opacity-80 group-hover:opacity-95 transition-opacity" />

                  {(project.featured || project.topPriority >= 10) && (
                    <Badge className="absolute top-3 left-3 bg-emerald-500 text-white border-0 text-[11px] gap-1 shadow-md">
                      <Sparkles className="w-3 h-3" />
                      Featured
                    </Badge>
                  )}

                  <span className="absolute bottom-3 right-3 inline-flex items-center gap-1 rounded-lg bg-black/70 backdrop-blur-md px-2.5 py-1 text-[11px] font-medium text-white border border-white/15 opacity-0 group-hover:opacity-100 transition-opacity">
                    Case Study
                    <ArrowUpRight className="w-3 h-3" />
                  </span>
                </div>

                {/* Body */}
                <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                  <div className="space-y-2.5">
                    <h3
                      onClick={() => setSelectedProject(project)}
                      className="text-lg font-bold text-foreground group-hover:text-emerald-500 transition-colors cursor-pointer line-clamp-1"
                    >
                      {project.title}
                    </h3>
                    <p className="text-sm text-muted-foreground line-clamp-3 leading-relaxed">
                      {project.description}
                    </p>
                  </div>

                  <div className="space-y-4">
                    <div className="flex flex-wrap gap-1.5">
                      {project.cleanedTechs.slice(0, 5).map((tech) => (
                        <Badge
                          key={tech}
                          variant="secondary"
                          className="font-mono text-[11px] bg-secondary/80 text-foreground/85"
                        >
                          {tech}
                        </Badge>
                      ))}
                      {project.cleanedTechs.length > 5 && (
                        <Badge
                          variant="outline"
                          className="font-mono text-[11px] text-muted-foreground"
                        >
                          +{project.cleanedTechs.length - 5}
                        </Badge>
                      )}
                    </div>

                    <div className="flex items-center gap-2 pt-3 border-t border-border/60">
                      {project.liveUrl && project.liveUrl !== "#" && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex-1"
                        >
                          <Button
                            size="sm"
                            className="w-full rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white text-xs gap-1.5"
                          >
                            <ExternalLink className="w-3.5 h-3.5" />
                            Live Demo
                          </Button>
                        </a>
                      )}

                      {project.githubUrl && project.githubUrl !== "#" && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={
                            project.liveUrl && project.liveUrl !== "#"
                              ? ""
                              : "flex-1"
                          }
                        >
                          <Button
                            size="sm"
                            variant="outline"
                            className="w-full rounded-xl text-xs gap-1.5"
                          >
                            <Github className="w-3.5 h-3.5" />
                            Code
                          </Button>
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        )}

        {/* GitHub Footer CTA */}
        <div className="text-center mt-12">
          <a href={githubUrl} target="_blank" rel="noopener noreferrer">
            <Button
              size="lg"
              variant="outline"
              className="rounded-xl border-border hover:border-emerald-500/40 gap-2"
            >
              <Github className="w-4 h-4" />
              View All Repositories on GitHub
              <ArrowUpRight className="w-4 h-4" />
            </Button>
          </a>
        </div>
      </div>

      {/* Project Case Study Modal */}
      <Dialog
        open={Boolean(selectedProject)}
        onOpenChange={(open) => !open && setSelectedProject(null)}
      >
        <DialogContent className="max-w-2xl p-0 overflow-hidden bg-card border-border">
          {selectedProject && (
            <div>
              <div className="relative h-64 sm:h-72 bg-secondary">
                <Image
                  src={selectedProject.image || "/placeholder.svg"}
                  alt={selectedProject.title}
                  fill
                  className="object-cover"
                />
              </div>
              <div className="p-6 space-y-5">
                <DialogHeader>
                  <DialogTitle className="text-2xl font-bold text-foreground">
                    {selectedProject.title}
                  </DialogTitle>
                  <DialogDescription className="text-sm sm:text-base text-muted-foreground leading-relaxed pt-1">
                    {selectedProject.description}
                  </DialogDescription>
                </DialogHeader>

                <div>
                  <p className="font-mono text-xs uppercase tracking-wider text-muted-foreground mb-2">
                    Technology Stack
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {cleanProjectTechs(selectedProject.technologies).map(
                      (tech) => (
                        <Badge
                          key={tech}
                          variant="secondary"
                          className="font-mono text-xs"
                        >
                          {tech}
                        </Badge>
                      )
                    )}
                  </div>
                </div>

                <div className="flex flex-wrap gap-3 pt-2">
                  {selectedProject.liveUrl &&
                    selectedProject.liveUrl !== "#" && (
                      <a
                        href={selectedProject.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 min-w-[160px]"
                      >
                        <Button className="w-full bg-emerald-500 hover:bg-emerald-600 text-white gap-2">
                          <ExternalLink className="w-4 h-4" />
                          Open Live Project
                        </Button>
                      </a>
                    )}
                  {selectedProject.githubUrl &&
                    selectedProject.githubUrl !== "#" && (
                      <a
                        href={selectedProject.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 min-w-[160px]"
                      >
                        <Button variant="outline" className="w-full gap-2">
                          <Github className="w-4 h-4" />
                          Inspect Source Code
                        </Button>
                      </a>
                    )}
                </div>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
}
