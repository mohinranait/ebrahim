"use client";

import { useState, useMemo } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import {
  Code,
  Server,
  Database,
  Smartphone,
  Wrench,
  Layers,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import type { TSkill } from "@/types/skills.type";
import type { TTechnologyItem } from "@/lib/portfolio-data";
import { cn } from "@/lib/utils";

interface SkillsSectionProps {
  skills: TSkill[];
  technologies: TTechnologyItem[];
}

const ICON_MAP: Record<string, typeof Code> = {
  Code,
  Server,
  Database,
  Smartphone,
  Wrench,
};

export function SkillsSection({ skills, technologies }: SkillsSectionProps) {
  const [activeCategory, setActiveCategory] = useState<string>("all");

  const categories = useMemo(() => {
    const unique = Array.from(
      new Set(skills.map((s) => (s.category || "other").toLowerCase()))
    );
    return ["all", ...unique];
  }, [skills]);

  const filteredSkills = useMemo(() => {
    if (activeCategory === "all") return skills;
    return skills.filter(
      (s) => (s.category || "").toLowerCase() === activeCategory
    );
  }, [skills, activeCategory]);

  const marqueeItems = useMemo(() => {
    const blocked = new Set(["sdf", "asdf", "test", "x", "y", "s"]);
    const names = new Set<string>();
    const addIfClean = (raw?: string) => {
      const val = (raw || "").trim();
      if (!val || val.length < 2 || blocked.has(val.toLowerCase())) return;
      names.add(val);
    };
    skills.forEach((s) => addIfClean(s.name));
    technologies.forEach((t) => addIfClean(t.name));
    return Array.from(names);
  }, [technologies, skills]);

  return (
    <section
      id="skills"
      className="py-20 sm:py-24 relative bg-secondary/30 border-y border-border/50"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            viewport={{ once: true }}
          >
            <span className="font-mono text-xs uppercase tracking-widest text-emerald-500">
              03 // Tech Stack & Capabilities
            </span>
            <h2 className="mt-2 text-3xl sm:text-4xl font-bold tracking-tight text-foreground">
              Skills & Technologies
            </h2>
            <p className="mt-2 text-muted-foreground max-w-xl">
              Production tools, frameworks, and libraries I use to take ideas
              from architecture to deployment.
            </p>
          </motion.div>

          {/* Filter Pills */}
          <div className="flex flex-wrap gap-1.5 rounded-xl bg-background/80 p-1.5 border border-border/70">
            {categories.map((cat) => {
              const isActive = activeCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setActiveCategory(cat)}
                  className={cn(
                    "relative px-3 py-1.5 rounded-lg text-xs font-medium capitalize transition-colors",
                    isActive
                      ? "text-white"
                      : "text-muted-foreground hover:text-foreground"
                  )}
                >
                  {isActive && (
                    <motion.span
                      layoutId="activeSkillCategory"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                      className="absolute inset-0 rounded-lg bg-emerald-500 shadow-sm shadow-emerald-500/25"
                    />
                  )}
                  <span className="relative z-10">{cat}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Responsive Grid */}
        {filteredSkills.length === 0 ? (
          <div className="rounded-2xl border border-border/70 bg-card p-8 text-center text-muted-foreground">
            No skills found in this category.
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {filteredSkills.map((skill, index) => {
              const IconComponent =
                ICON_MAP[skill.icon] ||
                (skill.category === "backend"
                  ? Server
                  : skill.category === "database"
                    ? Database
                    : Layers);
              const level = Math.min(100, Math.max(0, skill.level || 75));

              return (
                <motion.div
                  key={skill._id}
                  layout
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: Math.min(index * 0.03, 0.25) }}
                  viewport={{ once: true }}
                  className="group rounded-2xl border border-border/80 bg-card/85 hover:bg-card hover:border-emerald-500/40 p-4 transition-all duration-200 flex flex-col justify-between gap-3"
                >
                  <div className="flex items-center gap-3.5">
                    <div
                      className={cn(
                        "w-11 h-11 rounded-xl border border-border/80 flex items-center justify-center shrink-0 overflow-hidden p-1.5 group-hover:border-emerald-500/40 transition-colors",
                        skill.image
                          ? "bg-white/95 dark:bg-slate-100"
                          : "bg-secondary/80"
                      )}
                    >
                      {skill.image ? (
                        <Image
                          src={skill.image}
                          width={36}
                          height={36}
                          alt={skill.name}
                          className="w-8 h-8 object-contain"
                        />
                      ) : (
                        <IconComponent className="w-5 h-5 text-emerald-500" />
                      )}
                    </div>

                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-2">
                        <h3 className="font-semibold text-sm text-foreground truncate">
                          {skill.name}
                        </h3>
                        <span className="font-mono text-[11px] text-emerald-500 font-medium">
                          {level}%
                        </span>
                      </div>
                      <Badge
                        variant="outline"
                        className="mt-1 capitalize font-mono text-[10px] px-1.5 py-0 text-muted-foreground"
                      >
                        {skill.category}
                      </Badge>
                    </div>
                  </div>

                  {/* Proficiency Bar */}
                  <div className="h-1.5 w-full rounded-full bg-secondary overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${level}%` }}
                      transition={{ duration: 0.7, ease: "easeOut" }}
                      viewport={{ once: true }}
                      className="h-full rounded-full bg-gradient-to-r from-emerald-500 to-cyan-500"
                    />
                  </div>
                </motion.div>
              );
            })}
          </div>
        )}

        {/* Seamless Tech Marquee */}
        {marqueeItems.length > 0 && (
          <div className="mt-12 relative overflow-hidden py-3 border-y border-border/50">
            <div className="pointer-events-none absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-background to-transparent z-10" />
            <div className="pointer-events-none absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-background to-transparent z-10" />
            <div className="flex w-max animate-marquee gap-3">
              {[...marqueeItems, ...marqueeItems].map((item, idx) => (
                <span
                  key={`${item}-${idx}`}
                  className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-border/70 bg-card/70 font-mono text-xs text-muted-foreground whitespace-nowrap"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                  {item}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
