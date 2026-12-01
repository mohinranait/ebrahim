"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import {
  Moon,
  Sun,
  Menu,
  X,
  Command as CommandIcon,
  FileText,
  Terminal,
} from "lucide-react";
import { useTheme } from "next-themes";
import Link from "next/link";
import { cn } from "@/lib/utils";

interface NavbarProps {
  name?: string;
  onOpenCommandPalette?: () => void;
}

const NAV_ITEMS = [
  { id: "home", name: "Home", href: "#home" },
  { id: "about", name: "About", href: "#about" },
  { id: "experience", name: "Experience", href: "#experience" },
  { id: "skills", name: "Skills", href: "#skills" },
  { id: "projects", name: "Projects", href: "#projects" },
  { id: "contact", name: "Contact", href: "#contact" },
];

export function Navbar({ name = "Ebrahim", onOpenCommandPalette }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState("home");
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);

    const handleScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        }
      },
      { rootMargin: "-35% 0px -55% 0px", threshold: 0.01 }
    );

    for (const item of NAV_ITEMS) {
      const el = document.getElementById(item.id);
      if (el) observer.observe(el);
    }

    return () => {
      window.removeEventListener("scroll", handleScroll);
      observer.disconnect();
    };
  }, []);

  const shortBrand = name.split(" ").pop() || "Ebrahim";

  return (
    <header className="fixed top-0 inset-x-0 z-50 px-3 sm:px-6 pt-3 pointer-events-none">
      <nav
        aria-label="Primary Navigation"
        className={cn(
          "pointer-events-auto max-w-6xl mx-auto rounded-2xl transition-all duration-300 border",
          scrolled
            ? "bg-background/80 backdrop-blur-xl border-border/80 shadow-lg shadow-black/5 dark:shadow-black/30"
            : "bg-background/45 backdrop-blur-md border-border/40"
        )}
      >
        <div className="px-4 sm:px-5 h-14 flex items-center justify-between gap-3">
          {/* Brand */}
          <Link
            href="#home"
            className="flex items-center gap-2.5 group shrink-0"
          >
            <span className="w-8 h-8 rounded-lg bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center text-emerald-500 group-hover:bg-emerald-500 group-hover:text-white transition-colors">
              <Terminal className="w-4 h-4" />
            </span>
            <div className="flex items-center gap-2">
              <span className="font-bold tracking-tight text-foreground text-base">
                {shortBrand}
                <span className="text-emerald-500">.dev</span>
              </span>
              <span className="hidden lg:inline-flex items-center gap-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 px-2 py-0.5 text-[11px] font-medium text-emerald-600 dark:text-emerald-400">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
                Available
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-1 rounded-full bg-secondary/60 p-1 border border-border/50">
            {NAV_ITEMS.map((item) => {
              const isActive = activeId === item.id;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  onClick={() => setActiveId(item.id)}
                  className={cn(
                    "px-3 py-1.5 rounded-full text-xs font-medium transition-all duration-200",
                    isActive
                      ? "bg-background text-foreground shadow-sm border border-border/60"
                      : "text-muted-foreground hover:text-foreground"
                  )}
                >
                  {item.name}
                </a>
              );
            })}
          </div>

          {/* Right Actions */}
          <div className="flex items-center gap-2">
            {onOpenCommandPalette && (
              <button
                type="button"
                onClick={onOpenCommandPalette}
                className="hidden sm:inline-flex items-center gap-2 px-2.5 py-1.5 rounded-lg border border-border/70 bg-secondary/50 hover:bg-secondary text-xs text-muted-foreground hover:text-foreground transition-colors"
                title="Open Command Palette (Ctrl+K)"
              >
                <CommandIcon className="w-3.5 h-3.5" />
                <span className="font-mono text-[11px]">K</span>
              </button>
            )}

            <Button
              variant="ghost"
              size="icon"
              aria-label="Toggle color theme"
              onClick={() =>
                setTheme(resolvedTheme === "dark" ? "light" : "dark")
              }
              className="h-8 w-8 rounded-lg border border-border/60 bg-secondary/40 hover:bg-secondary"
            >
              {mounted && resolvedTheme === "dark" ? (
                <Sun className="h-4 w-4 text-amber-400" />
              ) : (
                <Moon className="h-4 w-4 text-slate-700" />
              )}
            </Button>

            <Link href="/cv" target="_blank" className="hidden sm:inline-flex">
              <Button
                size="sm"
                className="h-8 rounded-lg bg-emerald-500 hover:bg-emerald-600 text-white font-medium text-xs px-3 gap-1.5 shadow-sm shadow-emerald-500/20"
              >
                <FileText className="w-3.5 h-3.5" />
                CV
              </Button>
            </Link>

            <Button
              variant="ghost"
              size="icon"
              aria-label="Toggle mobile menu"
              onClick={() => setIsOpen(!isOpen)}
              className="md:hidden h-8 w-8 rounded-lg border border-border/60"
            >
              {isOpen ? (
                <X className="h-4 w-4" />
              ) : (
                <Menu className="h-4 w-4" />
              )}
            </Button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {isOpen && (
          <div className="md:hidden border-t border-border/60 px-3 py-3 space-y-1">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.id}
                href={item.href}
                onClick={() => {
                  setActiveId(item.id);
                  setIsOpen(false);
                }}
                className={cn(
                  "flex items-center justify-between px-3 py-2 rounded-lg text-sm font-medium transition-colors",
                  activeId === item.id
                    ? "bg-emerald-500/10 text-emerald-500"
                    : "text-muted-foreground hover:text-foreground hover:bg-secondary/60"
                )}
              >
                <span>{item.name}</span>
                {activeId === item.id && (
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                )}
              </a>
            ))}
            <div className="pt-2 flex items-center gap-2">
              {onOpenCommandPalette && (
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => {
                    setIsOpen(false);
                    onOpenCommandPalette();
                  }}
                  className="flex-1 text-xs"
                >
                  <CommandIcon className="w-3.5 h-3.5 mr-1.5" />
                  Command Menu
                </Button>
              )}
              <Link href="/cv" target="_blank" className="flex-1">
                <Button
                  size="sm"
                  className="w-full bg-emerald-500 hover:bg-emerald-600 text-white text-xs"
                >
                  <FileText className="w-3.5 h-3.5 mr-1.5" />
                  View CV
                </Button>
              </Link>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
