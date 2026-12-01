"use client";
import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { toast } from "sonner";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import {
  ArrowDown,
  ArrowUp,
  Code,
  Database,
  Edit,
  Plus,
  RotateCcw,
  Save,
  Server,
  Smartphone,
  Trash2,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { apiRequest, useApi } from "@/hooks/useApi";
import { TSkill } from "@/types/skills.type";
import SkillForm from "@/components/forms/skills-form";
import { Experience } from "@/types/exprience.type";
import { Technology } from "@/types/techonology.type";
import ExperienceForm from "@/components/forms/exprience-form";
import TechnologyForm from "@/components/forms/techonology-form";
import ProjectSectionAdmin from "@/components/common/project-section-admin";
import Image from "next/image";

const iconMap: { [key: string]: any } = {
  Code,
  Server,
  Database,
  Smartphone,
};
const DashboardPage = () => {
  const {
    data: skills,
    loading: skillsLoading,
    refetch: refetchSkills,
  } = useApi<TSkill[]>("/api/skills");

  // Add these API calls
  const {
    data: experiences,
    loading: experiencesLoading,
    refetch: refetchExperiences,
  } = useApi<Experience[]>("/api/experiences");

  const {
    data: technologies,
    loading: technologiesLoading,
    refetch: refetchTechnologies,
  } = useApi<Technology[]>("/api/technologies");

  const [editingSkill, setEditingSkill] = useState<TSkill | null>(null);
  const [isSkillDialogOpen, setIsSkillDialogOpen] = useState(false);
  const [orderedSkills, setOrderedSkills] = useState<TSkill[]>([]);
  const [hasOrderChanges, setHasOrderChanges] = useState(false);
  const [savingOrder, setSavingOrder] = useState(false);

  useEffect(() => {
    if (skills) {
      setOrderedSkills(skills);
      setHasOrderChanges(false);
    }
  }, [skills]);

  const moveSkill = (index: number, direction: "up" | "down") => {
    const targetIndex = direction === "up" ? index - 1 : index + 1;
    if (targetIndex < 0 || targetIndex >= orderedSkills.length) return;
    const next = [...orderedSkills];
    const [moved] = next.splice(index, 1);
    next.splice(targetIndex, 0, moved);
    setOrderedSkills(next);
    setHasOrderChanges(true);
  };

  const handleResetSkillOrder = () => {
    if (skills) {
      setOrderedSkills(skills);
      setHasOrderChanges(false);
    }
  };

  const handleSaveSkillOrder = async () => {
    if (orderedSkills.length === 0) return;
    setSavingOrder(true);
    const result = await apiRequest<TSkill[]>("/api/skills/reorder", {
      method: "PUT",
      body: JSON.stringify({
        orderedIds: orderedSkills.map((skill) => skill._id),
      }),
    });

    if (result.success) {
      if (result.data) {
        setOrderedSkills(result.data);
      }
      setHasOrderChanges(false);
      toast.success("Skill positions saved! Home page updated.");
      refetchSkills();
    } else {
      toast.error(result.error || "Failed to save skill order");
    }
    setSavingOrder(false);
  };

  // Add these state variables
  const [editingExperience, setEditingExperience] = useState<Experience | null>(
    null
  );
  const [editingTechnology, setEditingTechnology] = useState<Technology | null>(
    null
  );
  const [isExperienceDialogOpen, setIsExperienceDialogOpen] = useState(false);
  const [isTechnologyDialogOpen, setIsTechnologyDialogOpen] = useState(false);

  const handleAddSkill = async (skillData: Omit<TSkill, "_id">) => {
    const result = await apiRequest("/api/skills", {
      method: "POST",
      body: JSON.stringify(skillData),
    });

    if (result.success) {
      refetchSkills();
      setIsSkillDialogOpen(false);
    } else {
      alert("Failed to add skill");
    }
  };

  const handleEditSkill = async (skillData: TSkill) => {
    const result = await apiRequest(`/api/skills/${skillData._id}`, {
      method: "PUT",
      body: JSON.stringify(skillData),
    });

    if (result.success) {
      refetchSkills();
      setEditingSkill(null);
      setIsSkillDialogOpen(false);
    } else {
      alert("Failed to update skill");
    }
  };

  const handleDeleteSkill = async (id: string) => {
    if (confirm("Are you sure you want to delete this skill?")) {
      const result = await apiRequest(`/api/skills/${id}`, {
        method: "DELETE",
      });
      if (result.success) {
        refetchSkills();
      } else {
        alert("Failed to delete skill");
      }
    }
  };

  // Add these handler functions
  const handleAddExperience = async (
    experienceData: Omit<Experience, "_id">
  ) => {
    const result = await apiRequest("/api/experiences", {
      method: "POST",
      body: JSON.stringify(experienceData),
    });

    if (result.success) {
      refetchExperiences();
      setIsExperienceDialogOpen(false);
    } else {
      alert("Failed to add experience");
    }
  };

  const handleEditExperience = async (experienceData: Experience) => {
    const result = await apiRequest(`/api/experiences/${experienceData._id}`, {
      method: "PUT",
      body: JSON.stringify(experienceData),
    });

    if (result.success) {
      refetchExperiences();
      setEditingExperience(null);
      setIsExperienceDialogOpen(false);
    } else {
      alert("Failed to update experience");
    }
  };

  const handleDeleteExperience = async (id: string) => {
    if (confirm("Are you sure you want to delete this experience?")) {
      const result = await apiRequest(`/api/experiences/${id}`, {
        method: "DELETE",
      });
      if (result.success) {
        refetchExperiences();
      } else {
        alert("Failed to delete experience");
      }
    }
  };

  const handleAddTechnology = async (
    technologyData: Omit<Technology, "_id">
  ) => {
    const result = await apiRequest("/api/technologies", {
      method: "POST",
      body: JSON.stringify(technologyData),
    });

    if (result.success) {
      refetchTechnologies();
      setIsTechnologyDialogOpen(false);
    } else {
      alert("Failed to add technology");
    }
  };

  const handleEditTechnology = async (technologyData: Technology) => {
    const result = await apiRequest(`/api/technologies/${technologyData._id}`, {
      method: "PUT",
      body: JSON.stringify(technologyData),
    });

    if (result.success) {
      refetchTechnologies();
      setEditingTechnology(null);
      setIsTechnologyDialogOpen(false);
    } else {
      alert("Failed to update technology");
    }
  };

  const handleDeleteTechnology = async (id: string) => {
    if (confirm("Are you sure you want to delete this technology?")) {
      const result = await apiRequest(`/api/technologies/${id}`, {
        method: "DELETE",
      });
      if (result.success) {
        refetchTechnologies();
      } else {
        alert("Failed to delete technology");
      }
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
    >
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-800 dark:text-white">
            Dashboard
          </h1>
          <p className="text-gray-600 dark:text-gray-300">
            Manage your portfolio content
          </p>
        </div>
      </div>

      <Tabs defaultValue="projects" className="space-y-6">
        {/* Update the TabsList to include new tabs */}
        <TabsList className="bg-white/20 dark:bg-gray-800/20 backdrop-blur-xl border border-white/30 dark:border-gray-700/30">
          <TabsTrigger value="projects">Projects</TabsTrigger>
          <TabsTrigger value="skills">Skills</TabsTrigger>
          <TabsTrigger value="experience">Experience</TabsTrigger>
          <TabsTrigger value="technologies">Technologies</TabsTrigger>
        </TabsList>

        <TabsContent value="projects" className="space-y-6">
          <ProjectSectionAdmin />
        </TabsContent>

        <TabsContent value="skills" className="space-y-6">
          <Card className="bg-white/20 dark:bg-gray-800/20 backdrop-blur-xl border border-white/30 dark:border-gray-700/30">
            <CardHeader>
              <div className="flex flex-wrap justify-between items-center gap-3">
                <div>
                  <CardTitle className="text-gray-800 dark:text-white">
                    Skills
                  </CardTitle>
                  <CardDescription className="text-gray-600 dark:text-gray-300">
                    Use Up / Down arrows to arrange skills, then click Save Order
                  </CardDescription>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  {hasOrderChanges && (
                    <>
                      <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        onClick={handleResetSkillOrder}
                        disabled={savingOrder}
                      >
                        <RotateCcw className="mr-1.5 h-4 w-4" />
                        Reset
                      </Button>
                      <Button
                        type="button"
                        size="sm"
                        onClick={handleSaveSkillOrder}
                        disabled={savingOrder}
                        className="bg-emerald-600 hover:bg-emerald-700 text-white"
                      >
                        <Save className="mr-1.5 h-4 w-4" />
                        {savingOrder ? "Saving..." : "Save Order"}
                      </Button>
                    </>
                  )}
                  <Button
                    onClick={() => {
                      setEditingSkill(null);
                      setIsSkillDialogOpen(true);
                    }}
                    className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white"
                  >
                    <Plus className="mr-2 h-4 w-4" />
                    Add Skill
                  </Button>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              {skillsLoading ? (
                <div className="text-center py-8">Loading skills...</div>
              ) : (
                <div className="space-y-3">
                  {orderedSkills.map((skill, index) => {
                    const IconComponent =
                      (skill.icon && iconMap[skill.icon]) || Code;
                    return (
                      <motion.div
                        key={skill._id}
                        layout
                        transition={{ type: "spring", stiffness: 400, damping: 32 }}
                        className="p-4 rounded-xl bg-white/10 dark:bg-gray-800/40 border border-white/20 dark:border-gray-700/60 flex items-center gap-4"
                      >
                        {/* Position & Up/Down Reorder Controls */}
                        <div className="flex items-center gap-2 shrink-0">
                          <span className="w-7 text-center font-mono text-xs font-semibold text-muted-foreground">
                            #{index + 1}
                          </span>
                          <div className="flex flex-col gap-1">
                            <Button
                              type="button"
                              variant="outline"
                              size="icon"
                              aria-label={`Move ${skill.name} up`}
                              disabled={index === 0 || savingOrder}
                              onClick={() => moveSkill(index, "up")}
                              className="h-7 w-7"
                            >
                              <ArrowUp className="h-3.5 w-3.5" />
                            </Button>
                            <Button
                              type="button"
                              variant="outline"
                              size="icon"
                              aria-label={`Move ${skill.name} down`}
                              disabled={
                                index === orderedSkills.length - 1 ||
                                savingOrder
                              }
                              onClick={() => moveSkill(index, "down")}
                              className="h-7 w-7"
                            >
                              <ArrowDown className="h-3.5 w-3.5" />
                            </Button>
                          </div>
                        </div>

                        {/* Icon */}
                        <div className="rounded-lg flex items-center justify-center h-12 w-12 shrink-0 bg-white/95 dark:bg-slate-100 p-1.5 border border-border">
                          {skill?.image ? (
                            <Image
                              src={skill.image}
                              width={40}
                              height={40}
                              alt={skill.name}
                              className="h-9 w-9 object-contain"
                            />
                          ) : (
                            <IconComponent className="h-5 w-5 text-slate-800" />
                          )}
                        </div>

                        {/* Details */}
                        <div className="flex-1 min-w-0">
                          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 mb-1.5">
                            <h3 className="font-semibold text-sm sm:text-base text-gray-800 dark:text-white">
                              {skill.name}
                            </h3>
                            <Badge variant="outline" className="text-[11px] capitalize">
                              {skill.category}
                            </Badge>
                            <span className="text-xs font-mono text-emerald-500 font-medium">
                              {skill.level}%
                            </span>
                          </div>
                          <div className="w-full max-w-md bg-gray-200 dark:bg-gray-700 rounded-full h-1.5">
                            <div
                              className="bg-gradient-to-r from-emerald-500 to-cyan-500 h-1.5 rounded-full transition-all duration-300"
                              style={{ width: `${skill.level}%` }}
                            />
                          </div>
                        </div>

                        {/* Edit / Delete Actions */}
                        <div className="flex items-center gap-1 shrink-0 ml-1">
                          <Button
                            variant="ghost"
                            size="sm"
                            aria-label={`Edit ${skill.name}`}
                            onClick={() => {
                              setEditingSkill(skill);
                              setIsSkillDialogOpen(true);
                            }}
                          >
                            <Edit className="h-4 w-4" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="sm"
                            aria-label={`Delete ${skill.name}`}
                            onClick={() => handleDeleteSkill(skill._id)}
                            className="text-red-600 hover:text-red-700 hover:bg-red-50 dark:hover:bg-red-900/20"
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </motion.div>
                    );
                  })}
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        {/* Add these new TabsContent sections after the skills tab */}
        <TabsContent value="experience" className="space-y-6">
          <Card className="bg-white/20 dark:bg-gray-800/20 backdrop-blur-xl border border-white/30 dark:border-gray-700/30">
            <CardHeader>
              <div className="flex justify-between items-center">
                <div>
                  <CardTitle className="text-gray-800 dark:text-white">
                    Experience
                  </CardTitle>
                  <CardDescription className="text-gray-600 dark:text-gray-300">
                    Manage your work experience
                  </CardDescription>
                </div>
                <Button
                  onClick={() => {
                    setEditingExperience(null);
                    setIsExperienceDialogOpen(true);
                  }}
                  className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white"
                >
                  <Plus className="mr-2 h-4 w-4" />
                  Add Experience
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              {experiencesLoading ? (
                <div className="text-center py-8">Loading experiences...</div>
              ) : (
                <div className="space-y-4">
                  {experiences?.map((experience) => (
                    <motion.div
                      key={experience._id}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      className="flex items-start justify-between p-4 rounded-lg bg-white/10 dark:bg-gray-700/10 border border-white/20 dark:border-gray-600/20"
                    >
                      <div className="flex-1">
                        <div className="flex items-center space-x-3 mb-2">
                          <h3 className="font-semibold text-gray-800 dark:text-white">
                            {experience.position}
                          </h3>
                          <Badge
                            variant="outline"
                            className="text-xs capitalize"
                          >
                            {experience.type}
                          </Badge>
                          {experience.current && (
                            <Badge className="bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-300 text-xs">
                              Current
                            </Badge>
                          )}
                        </div>
                        <p className="text-blue-600 dark:text-blue-400 font-medium mb-2">
                          {experience.company}
                        </p>
                        <p className="text-sm text-gray-600 dark:text-gray-300 mb-2 line-clamp-2">
                          {experience.description}
                        </p>
                        <div className="flex items-center space-x-4 text-xs text-gray-500 dark:text-gray-400">
                          <span>
                            {new Date(
                              experience.startDate
                            ).toLocaleDateString()}{" "}
                            -{" "}
                            {experience.current
                              ? "Present"
                              : experience.endDate
                                ? new Date(
                                    experience.endDate
                                  ).toLocaleDateString()
                                : "N/A"}
                          </span>
                          {experience.teamSize && (
                            <span>{experience.teamSize}</span>
                          )}
                        </div>
                      </div>
                      <div className="flex items-center space-x-2 ml-4">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => {
                            setEditingExperience(experience);
                            setIsExperienceDialogOpen(true);
                          }}
                        >
                          <Edit className="h-4 w-4" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleDeleteExperience(experience._id)}
                          className="text-red-600 hover:text-red-700 hover:bg-red-50 dark:hover:bg-red-900/20"
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </motion.div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="technologies" className="space-y-6">
          <Card className="bg-white/20 dark:bg-gray-800/20 backdrop-blur-xl border border-white/30 dark:border-gray-700/30">
            <CardHeader>
              <div className="flex justify-between items-center">
                <div>
                  <CardTitle className="text-gray-800 dark:text-white">
                    Technologies
                  </CardTitle>
                  <CardDescription className="text-gray-600 dark:text-gray-300">
                    Manage available technologies for projects
                  </CardDescription>
                </div>
                <Button
                  onClick={() => setIsTechnologyDialogOpen(true)}
                  className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white"
                >
                  <Plus className="mr-2 h-4 w-4" />
                  Add Technology
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              {technologiesLoading ? (
                <div className="text-center py-8">Loading technologies...</div>
              ) : (
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {technologies?.map((technology) => (
                    <motion.div
                      key={technology._id}
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="p-4 rounded-lg bg-white/10 dark:bg-gray-700/10 border border-white/20 dark:border-gray-600/20"
                    >
                      <div className="flex items-center justify-between mb-2">
                        <h3 className="font-semibold text-gray-800 dark:text-white">
                          {technology.name}
                        </h3>
                        <div className="flex items-center space-x-2">
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => {
                              setEditingTechnology(technology);
                              setIsTechnologyDialogOpen(true);
                            }}
                          >
                            <Edit className="h-4 w-4" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() =>
                              handleDeleteTechnology(technology._id)
                            }
                            className="text-red-600 hover:text-red-700 hover:bg-red-50 dark:hover:bg-red-900/20"
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                      <div className="flex items-center justify-between">
                        <Badge variant="outline" className="text-xs capitalize">
                          {technology.category}
                        </Badge>
                        <div
                          className="w-4 h-4 rounded-full border border-gray-300 dark:border-gray-600"
                          style={{ backgroundColor: technology.color }}
                        ></div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      <SkillForm
        skill={editingSkill}
        onSubmit={editingSkill ? handleEditSkill : handleAddSkill}
        onCancel={() => {
          setEditingSkill(null);
          setIsSkillDialogOpen(false);
        }}
        isOpen={isSkillDialogOpen}
      />

      <ExperienceForm
        experience={editingExperience}
        onSubmit={
          editingExperience ? handleEditExperience : handleAddExperience
        }
        onCancel={() => {
          setEditingExperience(null);
          setIsExperienceDialogOpen(false);
        }}
        isOpen={isExperienceDialogOpen}
      />

      <TechnologyForm
        technology={editingTechnology}
        onSubmit={
          editingTechnology ? handleEditTechnology : handleAddTechnology
        }
        onCancel={() => {
          setEditingTechnology(null);
          setIsTechnologyDialogOpen(false);
        }}
        isOpen={isTechnologyDialogOpen}
      />
    </motion.div>
  );
};

export default DashboardPage;
