"use client";

import { Experience } from "@/types/exprience.type";
import { useEffect, useMemo, useState } from "react";
import { Label } from "../ui/label";
import { Input } from "../ui/input";
import { Textarea } from "../ui/textarea";
import { Button } from "../ui/button";
import GlobalModal from "../common/global-modal";
import { computeDurationLabel } from "@/lib/portfolio-utils";
import { toast } from "sonner";

function toDateInputValue(dateStr?: string): string {
  if (!dateStr) return "";
  const parsed = new Date(dateStr);
  if (Number.isNaN(parsed.getTime())) return "";
  return parsed.toISOString().split("T")[0];
}

export default function ExperienceForm({
  experience,
  onSubmit,
  onCancel,
  isOpen,
}: {
  experience: Experience | null;
  onSubmit: (experience: any) => void | Promise<void>;
  onCancel: () => void;
  isOpen: boolean;
}) {
  const [formData, setFormData] = useState({
    company: "",
    position: "",
    type: "full-time",
    startDate: "",
    endDate: "",
    current: false,
    description: "",
    achievements: "",
    technologies: "",
    teamSize: "",
    location: "",
  });

  const resetForm = () => {
    setFormData({
      company: "",
      position: "",
      type: "full-time",
      startDate: "",
      endDate: "",
      current: false,
      description: "",
      achievements: "",
      technologies: "",
      teamSize: "",
      location: "",
    });
  };

  useEffect(() => {
    if (!isOpen) return;
    if (experience) {
      setFormData({
        company: experience.company || "",
        position: experience.position || "",
        type: experience.type || "full-time",
        startDate: toDateInputValue(experience.startDate),
        endDate: toDateInputValue(experience.endDate),
        current: Boolean(experience.current),
        description: experience.description || "",
        achievements: Array.isArray(experience.achievements)
          ? experience.achievements.join("\n")
          : "",
        technologies: Array.isArray(experience.technologies)
          ? experience.technologies.join(", ")
          : "",
        teamSize: experience.teamSize || "",
        location: experience.location || "",
      });
    } else {
      resetForm();
    }
  }, [experience, isOpen]);

  const durationPreview = useMemo(() => {
    if (!formData.startDate) return "";
    return computeDurationLabel(
      formData.startDate,
      formData.endDate || undefined,
      formData.current
    );
  }, [formData.startDate, formData.endDate, formData.current]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.company.trim() || !formData.position.trim()) {
      toast.error("Company and Position are required.");
      return;
    }

    if (!formData.startDate) {
      toast.error("Please select a Start Date.");
      return;
    }

    if (!formData.current && formData.endDate) {
      if (new Date(formData.endDate) < new Date(formData.startDate)) {
        toast.error("End Date cannot be earlier than Start Date.");
        return;
      }
    }

    const experienceData = {
      company: formData.company.trim(),
      position: formData.position.trim(),
      type: formData.type,
      location: formData.location.trim(),
      teamSize: formData.teamSize.trim(),
      description: formData.description.trim(),
      current: formData.current,
      achievements: formData.achievements
        .split("\n")
        .map((a) => a.trim())
        .filter(Boolean),
      technologies: formData.technologies
        .split(",")
        .map((tech) => tech.trim())
        .filter(Boolean),
      startDate: new Date(formData.startDate).toISOString(),
      endDate: formData.current
        ? null
        : formData.endDate
          ? new Date(formData.endDate).toISOString()
          : null,
      ...(experience && { _id: experience._id }),
    };

    await onSubmit(experienceData);
  };

  return (
    <GlobalModal
      open={isOpen}
      setOpen={(open) => {
        if (!open) {
          resetForm();
          onCancel();
        }
      }}
      title={
        <div className="flex text-white items-center gap-2">
          {experience ? "Update Experience" : "Create New Experience"}
        </div>
      }
      subTitle="Manage role details, dates, and calculated duration"
      withFooter={
        <div className="grid grid-cols-2 w-full gap-2 items-center">
          <Button
            type="button"
            onClick={() => {
              resetForm();
              onCancel();
            }}
            variant="outline"
            className="h-10 w-full"
          >
            Cancel
          </Button>
          <Button
            type="submit"
            form="experience-modal-form"
            className="w-full h-10 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white"
          >
            {experience ? "Update" : "Create"} Experience
          </Button>
        </div>
      }
      className="!w-[560px]"
    >
      <form
        id="experience-modal-form"
        onSubmit={handleSubmit}
        className="space-y-4"
      >
        <div className="grid md:grid-cols-2 gap-4">
          <div>
            <Label htmlFor="company">Company</Label>
            <Input
              id="company"
              value={formData.company}
              onChange={(e) =>
                setFormData({ ...formData, company: e.target.value })
              }
              required
            />
          </div>
          <div>
            <Label htmlFor="position">Position</Label>
            <Input
              id="position"
              value={formData.position}
              onChange={(e) =>
                setFormData({ ...formData, position: e.target.value })
              }
              required
            />
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-4">
          <div>
            <Label htmlFor="type">Type</Label>
            <select
              id="type"
              value={formData.type}
              onChange={(e) =>
                setFormData({ ...formData, type: e.target.value })
              }
              className="w-full h-10 px-3 py-2 border border-input bg-background text-foreground rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-ring"
              required
            >
              <option value="internship">Internship</option>
              <option value="full-time">Full Time</option>
              <option value="part-time">Part Time</option>
              <option value="contract">Contract</option>
              <option value="freelance">Freelance</option>
            </select>
          </div>
          <div>
            <Label htmlFor="location">Location</Label>
            <Input
              id="location"
              value={formData.location}
              onChange={(e) =>
                setFormData({ ...formData, location: e.target.value })
              }
            />
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-4">
          <div>
            <Label htmlFor="startDate">Start Date</Label>
            <Input
              id="startDate"
              type="date"
              value={formData.startDate}
              onChange={(e) =>
                setFormData({ ...formData, startDate: e.target.value })
              }
              required
            />
          </div>
          <div>
            <Label htmlFor="endDate">End Date</Label>
            <Input
              id="endDate"
              type="date"
              value={formData.current ? "" : formData.endDate}
              onChange={(e) =>
                setFormData({ ...formData, endDate: e.target.value })
              }
              disabled={formData.current}
            />
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center space-x-2">
            <input
              type="checkbox"
              id="current"
              checked={formData.current}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  current: e.target.checked,
                  endDate: e.target.checked ? "" : formData.endDate,
                })
              }
              className="rounded"
            />
            <Label htmlFor="current">Currently working here</Label>
          </div>

          {durationPreview && (
            <span className="text-xs font-mono px-2.5 py-1 rounded-md bg-emerald-500/15 text-emerald-400 border border-emerald-500/30">
              Duration: {durationPreview}
            </span>
          )}
        </div>

        <div>
          <Label htmlFor="teamSize">Team Size</Label>
          <Input
            id="teamSize"
            value={formData.teamSize}
            onChange={(e) =>
              setFormData({ ...formData, teamSize: e.target.value })
            }
            placeholder="e.g., 10-12 developers"
          />
        </div>

        <div>
          <Label htmlFor="description">Description</Label>
          <Textarea
            id="description"
            value={formData.description}
            onChange={(e) =>
              setFormData({ ...formData, description: e.target.value })
            }
            rows={3}
            placeholder="Summary of your responsibilities and impact..."
          />
        </div>

        <div>
          <Label htmlFor="achievements">Achievements (one per line)</Label>
          <Textarea
            id="achievements"
            value={formData.achievements}
            onChange={(e) =>
              setFormData({ ...formData, achievements: e.target.value })
            }
            rows={3}
            placeholder="Each achievement on a new line"
          />
        </div>

        <div>
          <Label htmlFor="technologies">Technologies (comma-separated)</Label>
          <Input
            id="technologies"
            value={formData.technologies}
            onChange={(e) =>
              setFormData({ ...formData, technologies: e.target.value })
            }
            placeholder="Next.js, TypeScript, Prisma, PostgreSQL"
          />
        </div>
      </form>
    </GlobalModal>
  );
}
