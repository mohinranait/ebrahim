"use client";

import { useEffect } from "react";
import {
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
} from "@/components/ui/command";
import {
  User,
  Briefcase,
  Code2,
  FolderGit2,
  Mail,
  FileText,
  Moon,
  Sun,
  Copy,
  ExternalLink,
  ShieldCheck,
  Home,
} from "lucide-react";
import { useTheme } from "next-themes";
import { toast } from "sonner";
import type { PersonalInfo } from "@/types/personal.type";
import type { TProject } from "@/types/project.type";

interface CommandPaletteProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  personalInfo: PersonalInfo;
  projects: TProject[];
}

export function CommandPalette({
  open,
  onOpenChange,
  personalInfo,
  projects,
}: CommandPaletteProps) {
  const { resolvedTheme, setTheme } = useTheme();

  useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if (e.key === "k" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        onOpenChange(!open);
      }
    };
    document.addEventListener("keydown", down);
    return () => document.removeEventListener("keydown", down);
  }, [open, onOpenChange]);

  const navigateTo = (id: string) => {
    onOpenChange(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  const copyEmail = async () => {
    onOpenChange(false);
    try {
      await navigator.clipboard.writeText(personalInfo.email);
      toast.success("Email copied to clipboard", {
        description: personalInfo.email,
      });
    } catch {
      toast.error("Could not copy email");
    }
  };

  return (
    <CommandDialog open={open} onOpenChange={onOpenChange}>
      <CommandInput placeholder="Type a command or search projects..." />
      <CommandList>
        <CommandEmpty>No matching commands found.</CommandEmpty>

        <CommandGroup heading="Navigation">
          <CommandItem onSelect={() => navigateTo("home")}>
            <Home className="mr-2 h-4 w-4 text-emerald-500" />
            <span>Home</span>
          </CommandItem>
          <CommandItem onSelect={() => navigateTo("about")}>
            <User className="mr-2 h-4 w-4 text-emerald-500" />
            <span>About & Philosophy</span>
          </CommandItem>
          <CommandItem onSelect={() => navigateTo("experience")}>
            <Briefcase className="mr-2 h-4 w-4 text-emerald-500" />
            <span>Experience Timeline</span>
          </CommandItem>
          <CommandItem onSelect={() => navigateTo("skills")}>
            <Code2 className="mr-2 h-4 w-4 text-emerald-500" />
            <span>Skills & Tech Matrix</span>
          </CommandItem>
          <CommandItem onSelect={() => navigateTo("projects")}>
            <FolderGit2 className="mr-2 h-4 w-4 text-emerald-500" />
            <span>Projects Showcase</span>
          </CommandItem>
          <CommandItem onSelect={() => navigateTo("contact")}>
            <Mail className="mr-2 h-4 w-4 text-emerald-500" />
            <span>Contact & Inquiry</span>
          </CommandItem>
        </CommandGroup>

        {projects.length > 0 && (
          <>
            <CommandSeparator />
            <CommandGroup heading="Projects">
              {projects.slice(0, 6).map((project) => (
                <CommandItem
                  key={project._id}
                  onSelect={() => {
                    onOpenChange(false);
                    if (project.liveUrl && project.liveUrl !== "#") {
                      window.open(
                        project.liveUrl,
                        "_blank",
                        "noopener,noreferrer"
                      );
                    } else {
                      navigateTo("projects");
                    }
                  }}
                >
                  <ExternalLink className="mr-2 h-4 w-4 text-cyan-500" />
                  <span>{project.title}</span>
                </CommandItem>
              ))}
            </CommandGroup>
          </>
        )}

        <CommandSeparator />
        <CommandGroup heading="Quick Actions">
          <CommandItem onSelect={copyEmail}>
            <Copy className="mr-2 h-4 w-4" />
            <span>Copy Email ({personalInfo.email})</span>
          </CommandItem>
          <CommandItem
            onSelect={() => {
              onOpenChange(false);
              window.open("/cv", "_blank", "noopener,noreferrer");
            }}
          >
            <FileText className="mr-2 h-4 w-4" />
            <span>Open Interactive CV</span>
          </CommandItem>
          <CommandItem
            onSelect={() => {
              setTheme(resolvedTheme === "dark" ? "light" : "dark");
              onOpenChange(false);
            }}
          >
            {resolvedTheme === "dark" ? (
              <Sun className="mr-2 h-4 w-4 text-amber-400" />
            ) : (
              <Moon className="mr-2 h-4 w-4" />
            )}
            <span>
              Switch to {resolvedTheme === "dark" ? "Light" : "Dark"} Mode
            </span>
          </CommandItem>
          <CommandItem
            onSelect={() => {
              onOpenChange(false);
              window.location.href = "/admin";
            }}
          >
            <ShieldCheck className="mr-2 h-4 w-4 text-muted-foreground" />
            <span>Admin Dashboard</span>
          </CommandItem>
        </CommandGroup>
      </CommandList>
    </CommandDialog>
  );
}
