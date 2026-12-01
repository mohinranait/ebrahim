"use client";

import { motion } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import { Calendar, MapPin, Users, Briefcase, CheckCircle2 } from "lucide-react";
import type { Experience } from "@/types/exprience.type";
import {
  computeDurationLabel,
  formatMonthYear,
  isMeaningfulText,
} from "@/lib/portfolio-utils";

interface ExperienceSectionProps {
  experiences: Experience[];
}

export default function ExperienceSection({
  experiences,
}: ExperienceSectionProps) {
  const sorted = [...experiences].sort((a, b) => {
    if (a.current !== b.current) return a.current ? -1 : 1;
    return new Date(b.startDate).getTime() - new Date(a.startDate).getTime();
  });

  return (
    <section id="experience" className="py-20 sm:py-24 relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="mb-12"
        >
          <span className="font-mono text-xs uppercase tracking-widest text-emerald-500">
            02 // Career Timeline
          </span>
          <h2 className="mt-2 text-3xl sm:text-4xl font-bold tracking-tight text-foreground">
            Professional Experience
          </h2>
          <p className="mt-2 text-muted-foreground max-w-2xl">
            Production engineering roles shipping modern frontend & full-stack
            applications in collaborative agile teams.
          </p>
        </motion.div>

        {sorted.length === 0 ? (
          <div className="rounded-2xl border border-border/70 bg-card/60 p-8 text-center text-muted-foreground">
            Experience timeline is currently being updated.
          </div>
        ) : (
          <div className="relative pl-6 sm:pl-8 space-y-8 before:absolute before:left-[11px] sm:before:left-[15px] before:top-3 before:bottom-3 before:w-px before:bg-gradient-to-b before:from-emerald-500 before:via-border before:to-transparent">
            {sorted.map((exp, index) => {
              const duration = computeDurationLabel(
                exp.startDate,
                exp.endDate,
                exp.current
              );
              const formattedTeamSize = exp.teamSize
                ? /^\d+$/.test(exp.teamSize.trim())
                  ? `${exp.teamSize.trim()} Team Members`
                  : exp.teamSize.trim()
                : "";
              const summary = isMeaningfulText(exp.description)
                ? exp.description
                : `Collaborated with ${formattedTeamSize || "the engineering team"} at ${exp.company.trim()} building production web features using ${(exp.technologies || []).slice(0, 4).join(", ") || "modern web technologies"}.`;

              return (
                <motion.div
                  key={exp._id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.45, delay: index * 0.08 }}
                  viewport={{ once: true }}
                  className="relative"
                >
                  {/* Timeline Node */}
                  <span
                    className={`absolute -left-[21px] sm:-left-[25px] top-6 w-3.5 h-3.5 rounded-full border-2 border-background ${
                      exp.current
                        ? "bg-emerald-500 ring-4 ring-emerald-500/20"
                        : "bg-muted-foreground/50"
                    }`}
                  />

                  <div className="rounded-2xl border border-border/80 bg-card/80 hover:border-emerald-500/40 transition-colors p-6 sm:p-7">
                    <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-4 mb-4">
                      <div>
                        <div className="flex flex-wrap items-center gap-2.5">
                          <h3 className="text-xl font-bold text-foreground">
                            {exp.position}
                          </h3>
                          {exp.current && (
                            <Badge className="bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 border border-emerald-500/30 font-mono text-[11px]">
                              Current Role
                            </Badge>
                          )}
                          <Badge
                            variant="outline"
                            className="capitalize font-mono text-[11px]"
                          >
                            {exp.type}
                          </Badge>
                        </div>

                        <div className="flex items-center gap-2 mt-1.5 text-base font-semibold text-emerald-600 dark:text-emerald-400">
                          <Briefcase className="w-4 h-4 shrink-0" />
                          <span>{exp.company}</span>
                        </div>
                      </div>

                      <div className="flex flex-wrap lg:flex-col lg:items-end gap-2 text-xs font-mono text-muted-foreground">
                        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-secondary/70 border border-border/60 text-foreground">
                          <Calendar className="w-3.5 h-3.5 text-emerald-500" />
                          {formatMonthYear(exp.startDate)} —{" "}
                          {exp.current
                            ? "Present"
                            : formatMonthYear(exp.endDate)}
                          {duration && (
                            <span className="text-muted-foreground">
                              ({duration})
                            </span>
                          )}
                        </span>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-4 text-xs text-muted-foreground mb-4">
                      {exp.location && (
                        <span className="inline-flex items-center gap-1.5">
                          <MapPin className="w-3.5 h-3.5 text-emerald-500" />
                          {exp.location}
                        </span>
                      )}
                      {formattedTeamSize && (
                        <span className="inline-flex items-center gap-1.5">
                          <Users className="w-3.5 h-3.5 text-emerald-500" />
                          {formattedTeamSize}
                        </span>
                      )}
                    </div>

                    <p className="text-sm sm:text-base text-muted-foreground leading-relaxed mb-5">
                      {summary}
                    </p>

                    {exp.achievements && exp.achievements.length > 0 && (
                      <div className="mb-5 space-y-2">
                        <p className="text-xs font-mono uppercase tracking-wider text-muted-foreground">
                          Key Contributions
                        </p>
                        <ul className="grid sm:grid-cols-2 gap-2">
                          {exp.achievements.map((achievement, idx) => (
                            <li
                              key={idx}
                              className="flex items-start gap-2 text-sm text-muted-foreground"
                            >
                              <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                              <span>{achievement}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {exp.technologies && exp.technologies.length > 0 && (
                      <div className="flex flex-wrap gap-2 pt-3 border-t border-border/60">
                        {exp.technologies.map((tech) => (
                          <Badge
                            key={tech}
                            variant="secondary"
                            className="font-mono text-xs bg-secondary/80 hover:bg-emerald-500/15 hover:text-emerald-500 transition-colors"
                          >
                            {tech}
                          </Badge>
                        ))}
                      </div>
                    )}
                  </div>
                </motion.div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
