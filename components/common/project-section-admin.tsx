"use client";

import { apiRequest, useApi } from "@/hooks/useApi";
import { TProject } from "@/types/project.type";
import {
  ArrowDown,
  ArrowUp,
  Briefcase,
  Edit,
  Eye,
  Plus,
  RotateCcw,
  Save,
  Settings,
  Trash2,
} from "lucide-react";
import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { toast } from "sonner";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "../ui/card";
import { Button } from "../ui/button";
import ProjectForm from "../forms/project-form";
import { Badge } from "../ui/badge";
import Image from "next/image";

const ProjectSectionAdmin = () => {
  const {
    data: projects,
    loading: projectsLoading,
    refetch: refetchProjects,
  } = useApi<TProject[]>("/api/projects?accessBy=admin");

  const [isProjectDialogOpen, setIsProjectDialogOpen] = useState(false);
  const [editingProject, setEditingProject] = useState<TProject | null>(null);
  const [orderedProjects, setOrderedProjects] = useState<TProject[]>([]);
  const [hasOrderChanges, setHasOrderChanges] = useState(false);
  const [savingOrder, setSavingOrder] = useState(false);

  useEffect(() => {
    if (projects) {
      setOrderedProjects(projects);
      setHasOrderChanges(false);
    }
  }, [projects]);

  const moveProject = (index: number, direction: "up" | "down") => {
    const targetIndex = direction === "up" ? index - 1 : index + 1;
    if (targetIndex < 0 || targetIndex >= orderedProjects.length) return;
    const next = [...orderedProjects];
    const [moved] = next.splice(index, 1);
    next.splice(targetIndex, 0, moved);
    setOrderedProjects(next);
    setHasOrderChanges(true);
  };

  const handleResetOrder = () => {
    if (projects) {
      setOrderedProjects(projects);
      setHasOrderChanges(false);
    }
  };

  const handleSaveOrder = async () => {
    if (orderedProjects.length === 0) return;
    setSavingOrder(true);
    const result = await apiRequest<TProject[]>("/api/projects/reorder", {
      method: "PUT",
      body: JSON.stringify({
        orderedIds: orderedProjects.map((project) => project._id),
      }),
    });

    if (result.success) {
      if (result.data) {
        setOrderedProjects(result.data);
      }
      setHasOrderChanges(false);
      toast.success("Project positions saved! Home page updated.");
      refetchProjects();
    } else {
      toast.error(result.error || "Failed to save project order");
    }
    setSavingOrder(false);
  };

  const handleDeleteProject = async (id: string) => {
    if (confirm("Are you sure you want to delete this project?")) {
      const result = await apiRequest(`/api/projects/${id}`, {
        method: "DELETE",
      });
      if (result.success) {
        toast.success("Project deleted");
        refetchProjects();
      } else {
        toast.error(result.error || "Failed to delete project");
      }
    }
  };

  const handleAddProject = async (projectData: Omit<TProject, "_id">) => {
    const result = await apiRequest("/api/projects", {
      method: "POST",
      body: JSON.stringify(projectData),
    });

    if (result.success) {
      toast.success("Project added");
      refetchProjects();
      setIsProjectDialogOpen(false);
    } else {
      toast.error(result.error || "Failed to add project");
    }
  };

  const handleEditProject = async (projectData: TProject) => {
    const result = await apiRequest(`/api/projects/${projectData._id}`, {
      method: "PUT",
      body: JSON.stringify(projectData),
    });

    if (result.success) {
      toast.success("Project updated");
      refetchProjects();
      setEditingProject(null);
      setIsProjectDialogOpen(false);
    } else {
      toast.error(result.error || "Failed to update project");
    }
  };

  return (
    <>
      {/* Stats Cards */}
      <div className="grid md:grid-cols-3 gap-6">
        {[
          {
            title: "Total Projects",
            value: projects?.length || 0,
            icon: Briefcase,
          },
          {
            title: "Featured Projects",
            value: projects?.filter((p) => p.featured).length || 0,
            icon: Eye,
          },
          {
            title: "Technologies",
            value: projects
              ? new Set(projects.flatMap((p) => p.technologies)).size
              : 0,
            icon: Settings,
          },
        ].map((stat, index) => (
          <motion.div
            key={stat.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1, duration: 0.6 }}
          >
            <Card className="bg-white/20 dark:bg-gray-800/20 backdrop-blur-xl border border-white/30 dark:border-gray-700/30">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600 dark:text-gray-300">
                      {stat.title}
                    </p>
                    <p className="text-3xl font-bold text-gray-800 dark:text-white">
                      {stat.value}
                    </p>
                  </div>
                  <stat.icon className="h-8 w-8 text-white" />
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* Projects Management */}
      <Card className="bg-white/20 dark:bg-gray-800/20 backdrop-blur-xl border border-white/30 dark:border-gray-700/30">
        <CardHeader>
          <div className="flex flex-wrap justify-between items-center gap-3">
            <div>
              <CardTitle className="text-gray-800 dark:text-white">
                Projects
              </CardTitle>
              <CardDescription className="text-gray-600 dark:text-gray-300">
                Use Up / Down arrows to arrange project positions, then click
                Save Order
              </CardDescription>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              {hasOrderChanges && (
                <>
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={handleResetOrder}
                    disabled={savingOrder}
                  >
                    <RotateCcw className="mr-1.5 h-4 w-4" />
                    Reset
                  </Button>
                  <Button
                    type="button"
                    size="sm"
                    onClick={handleSaveOrder}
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
                  setEditingProject(null);
                  setIsProjectDialogOpen(true);
                }}
                className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white"
              >
                <Plus className="mr-2 h-4 w-4" />
                Add Project
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          {projectsLoading ? (
            <div className="text-center py-8">Loading projects...</div>
          ) : (
            <div className="space-y-4">
              {orderedProjects.map((project, index) => (
                <motion.div
                  key={project._id}
                  layout
                  transition={{ type: "spring", stiffness: 400, damping: 32 }}
                  className="flex flex-col sm:flex-row gap-4 justify-between items-start sm:items-center p-4 rounded-xl bg-white/10 dark:bg-gray-800/40 border border-white/20 dark:border-gray-700/60"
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
                        aria-label={`Move ${project.title} up`}
                        disabled={index === 0 || savingOrder}
                        onClick={() => moveProject(index, "up")}
                        className="h-7 w-7"
                      >
                        <ArrowUp className="h-3.5 w-3.5" />
                      </Button>
                      <Button
                        type="button"
                        variant="outline"
                        size="icon"
                        aria-label={`Move ${project.title} down`}
                        disabled={
                          index === orderedProjects.length - 1 || savingOrder
                        }
                        onClick={() => moveProject(index, "down")}
                        className="h-7 w-7"
                      >
                        <ArrowDown className="h-3.5 w-3.5" />
                      </Button>
                    </div>
                  </div>

                  {/* Thumbnail */}
                  <div className="w-full sm:w-[160px] h-[100px] shrink-0 overflow-hidden rounded-md bg-secondary">
                    <Image
                      src={project?.image || "/placeholder.svg"}
                      width={200}
                      height={130}
                      alt={project.title}
                      className="w-full h-full object-cover"
                    />
                  </div>

                  {/* Content */}
                  <div className="flex-1 min-w-0">
                    <div className="flex flex-wrap items-center gap-2 mb-1.5">
                      <h3 className="font-semibold text-gray-800 dark:text-white">
                        {project.title}
                      </h3>
                      {project.featured && (
                        <Badge className="bg-blue-100 dark:bg-blue-900/30 text-blue-800 dark:text-blue-300">
                          Featured
                        </Badge>
                      )}
                      <Badge
                        variant={project.status ? "default" : "destructive"}
                        className="text-xs"
                      >
                        {project?.status ? "Active" : "Pending"}
                      </Badge>
                    </div>
                    <p className="text-sm text-gray-600 dark:text-gray-300 mb-2 line-clamp-2">
                      {project.description}
                    </p>
                    <div className="flex flex-wrap gap-1">
                      {project.technologies.map((tech) => (
                        <Badge key={tech} variant="outline" className="text-xs">
                          {tech}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex items-center gap-1 shrink-0">
                    <Button
                      variant="ghost"
                      size="sm"
                      aria-label={`Edit ${project.title}`}
                      onClick={() => {
                        setEditingProject(project);
                        setIsProjectDialogOpen(true);
                      }}
                    >
                      <Edit className="h-4 w-4" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      aria-label={`Delete ${project.title}`}
                      onClick={() => handleDeleteProject(project._id)}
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

      <ProjectForm
        project={editingProject}
        onSubmit={editingProject ? handleEditProject : handleAddProject}
        onCancel={() => {
          setEditingProject(null);
          setIsProjectDialogOpen(false);
        }}
        isOpen={isProjectDialogOpen}
      />
    </>
  );
};

export default ProjectSectionAdmin;
