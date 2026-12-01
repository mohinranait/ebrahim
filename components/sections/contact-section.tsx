"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  Check,
  Copy,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Send,
  CheckCircle2,
} from "lucide-react";
import { toast } from "sonner";
import type { PersonalInfo } from "@/types/personal.type";
import { apiRequest } from "@/hooks/useApi";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

interface ContactSectionProps {
  personalInfo: PersonalInfo;
}

const QUICK_SUBJECTS = [
  "Full-Time Web Developer Role",
  "Freelance Next.js / MERN Project",
  "Technical Collaboration",
];

export default function ContactSection({ personalInfo }: ContactSectionProps) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [copiedField, setCopiedField] = useState<"email" | "phone" | null>(
    null
  );
  const [contactForm, setContactForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleCopy = async (value: string, field: "email" | "phone") => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      toast.success(
        `${field === "email" ? "Email" : "Phone number"} copied to clipboard`
      );
      setTimeout(() => setCopiedField(null), 2000);
    } catch {
      toast.error("Failed to copy");
    }
  };

  const handleContactSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    const result = await apiRequest("/api/contact", {
      method: "POST",
      body: JSON.stringify(contactForm),
    });

    if (result.success) {
      toast.success("Message delivered!", {
        description: "Thanks for reaching out. I will reply soon.",
      });
      setSubmitted(true);
      setContactForm({
        firstName: "",
        lastName: "",
        email: "",
        subject: "",
        message: "",
      });
    } else {
      toast.error(result.error || "Failed to send message. Please try again.");
    }

    setIsSubmitting(false);
  };

  return (
    <section
      id="contact"
      className="py-20 sm:py-24 relative bg-secondary/30 border-t border-border/50"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="mb-12"
        >
          <span className="font-mono text-xs uppercase tracking-widest text-emerald-500">
            05 // Get In Touch
          </span>
          <h2 className="mt-2 text-3xl sm:text-4xl font-bold tracking-tight text-foreground">
            Let&apos;s build something great together.
          </h2>
          <p className="mt-2 text-muted-foreground max-w-2xl">
            Have an exciting role, product idea, or collaboration in mind? Drop
            a message directly or copy my contact info below.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-12 gap-8">
          {/* Left Column */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.45 }}
            viewport={{ once: true }}
            className="lg:col-span-5 space-y-5"
          >
            <div className="rounded-2xl border border-border/80 bg-card/85 p-6 space-y-5">
              <div className="flex items-center justify-between">
                <Badge className="bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 border border-emerald-500/30 font-mono text-xs gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                  Open to Opportunities
                </Badge>
                <span className="font-mono text-xs text-muted-foreground">
                  UTC+6
                </span>
              </div>

              <div className="space-y-3">
                {/* Email */}
                <div className="flex items-center justify-between gap-3 p-3.5 rounded-xl border border-border/70 bg-secondary/40">
                  <a
                    href={`mailto:${personalInfo.email}`}
                    className="flex items-center gap-3 min-w-0"
                  >
                    <span className="w-10 h-10 rounded-lg bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center shrink-0">
                      <Mail className="w-4 h-4 text-emerald-500" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-xs text-muted-foreground">Email</p>
                      <p className="text-sm font-medium text-foreground truncate">
                        {personalInfo.email}
                      </p>
                    </div>
                  </a>
                  <Button
                    type="button"
                    size="icon"
                    variant="ghost"
                    aria-label="Copy email"
                    onClick={() => handleCopy(personalInfo.email, "email")}
                    className="shrink-0 h-8 w-8"
                  >
                    {copiedField === "email" ? (
                      <Check className="w-4 h-4 text-emerald-500" />
                    ) : (
                      <Copy className="w-4 h-4 text-muted-foreground" />
                    )}
                  </Button>
                </div>

                {/* Phone */}
                {personalInfo.phone && (
                  <div className="flex items-center justify-between gap-3 p-3.5 rounded-xl border border-border/70 bg-secondary/40">
                    <a
                      href={`tel:${personalInfo.phone}`}
                      className="flex items-center gap-3 min-w-0"
                    >
                      <span className="w-10 h-10 rounded-lg bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center shrink-0">
                        <Phone className="w-4 h-4 text-emerald-500" />
                      </span>
                      <div className="min-w-0">
                        <p className="text-xs text-muted-foreground">Phone</p>
                        <p className="text-sm font-medium text-foreground truncate">
                          {personalInfo.phone}
                        </p>
                      </div>
                    </a>
                    <Button
                      type="button"
                      size="icon"
                      variant="ghost"
                      aria-label="Copy phone"
                      onClick={() =>
                        handleCopy(personalInfo.phone || "", "phone")
                      }
                      className="shrink-0 h-8 w-8"
                    >
                      {copiedField === "phone" ? (
                        <Check className="w-4 h-4 text-emerald-500" />
                      ) : (
                        <Copy className="w-4 h-4 text-muted-foreground" />
                      )}
                    </Button>
                  </div>
                )}

                {/* Location */}
                <div className="flex items-center gap-3 p-3.5 rounded-xl border border-border/70 bg-secondary/40">
                  <span className="w-10 h-10 rounded-lg bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center shrink-0">
                    <MapPin className="w-4 h-4 text-emerald-500" />
                  </span>
                  <div>
                    <p className="text-xs text-muted-foreground">Location</p>
                    <p className="text-sm font-medium text-foreground">
                      {personalInfo.location || "Dhaka, Bangladesh"}
                    </p>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-border/60 flex items-center justify-between">
                <span className="text-xs font-mono text-muted-foreground">
                  Connect on Socials
                </span>
                <div className="flex items-center gap-2">
                  {personalInfo.socialLinks?.github && (
                    <a
                      href={personalInfo.socialLinks.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="GitHub"
                      className="p-2.5 rounded-xl border border-border/70 bg-secondary/50 hover:border-emerald-500/40 text-muted-foreground hover:text-foreground transition-colors"
                    >
                      <Github className="w-4 h-4" />
                    </a>
                  )}
                  {personalInfo.socialLinks?.linkedin && (
                    <a
                      href={personalInfo.socialLinks.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="LinkedIn"
                      className="p-2.5 rounded-xl border border-border/70 bg-secondary/50 hover:border-emerald-500/40 text-muted-foreground hover:text-foreground transition-colors"
                    >
                      <Linkedin className="w-4 h-4" />
                    </a>
                  )}
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Form Column */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.45 }}
            viewport={{ once: true }}
            className="lg:col-span-7"
          >
            <div className="rounded-2xl border border-border/80 bg-card/85 p-6 sm:p-8">
              {submitted ? (
                <div className="py-12 text-center space-y-4">
                  <div className="w-14 h-14 rounded-2xl bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-7 h-7 text-emerald-500" />
                  </div>
                  <h3 className="text-xl font-bold text-foreground">
                    Message Received!
                  </h3>
                  <p className="text-sm text-muted-foreground max-w-md mx-auto">
                    Thank you for reaching out. Your message has been saved and
                    I&apos;ll get back to you shortly.
                  </p>
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => setSubmitted(false)}
                    className="rounded-xl"
                  >
                    Send Another Message
                  </Button>
                </div>
              ) : (
                <form onSubmit={handleContactSubmit} className="space-y-5">
                  <div>
                    <p className="text-xs font-mono text-muted-foreground mb-2">
                      Quick Topic
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {QUICK_SUBJECTS.map((topic) => (
                        <button
                          key={topic}
                          type="button"
                          onClick={() =>
                            setContactForm((prev) => ({
                              ...prev,
                              subject: topic,
                            }))
                          }
                          className="px-3 py-1 rounded-lg text-xs border border-border/80 bg-secondary/50 hover:border-emerald-500/50 hover:text-emerald-500 text-muted-foreground transition-colors"
                        >
                          {topic}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-medium text-muted-foreground mb-1.5">
                        First Name
                      </label>
                      <Input
                        placeholder="John"
                        value={contactForm.firstName}
                        onChange={(e) =>
                          setContactForm({
                            ...contactForm,
                            firstName: e.target.value,
                          })
                        }
                        className="rounded-xl bg-background/70"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-muted-foreground mb-1.5">
                        Last Name
                      </label>
                      <Input
                        placeholder="Doe"
                        value={contactForm.lastName}
                        onChange={(e) =>
                          setContactForm({
                            ...contactForm,
                            lastName: e.target.value,
                          })
                        }
                        className="rounded-xl bg-background/70"
                        required
                      />
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-medium text-muted-foreground mb-1.5">
                        Email Address
                      </label>
                      <Input
                        type="email"
                        placeholder="you@company.com"
                        value={contactForm.email}
                        onChange={(e) =>
                          setContactForm({
                            ...contactForm,
                            email: e.target.value,
                          })
                        }
                        className="rounded-xl bg-background/70"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-muted-foreground mb-1.5">
                        Subject
                      </label>
                      <Input
                        placeholder="Project inquiry or role"
                        value={contactForm.subject}
                        onChange={(e) =>
                          setContactForm({
                            ...contactForm,
                            subject: e.target.value,
                          })
                        }
                        className="rounded-xl bg-background/70"
                        required
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-muted-foreground mb-1.5">
                      Message
                    </label>
                    <Textarea
                      placeholder="Tell me about your project timeline, stack, or opportunity..."
                      rows={5}
                      value={contactForm.message}
                      onChange={(e) =>
                        setContactForm({
                          ...contactForm,
                          message: e.target.value,
                        })
                      }
                      className="rounded-xl bg-background/70 resize-none"
                      required
                    />
                  </div>

                  <Button
                    type="submit"
                    size="lg"
                    disabled={isSubmitting}
                    className="w-full rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white font-semibold gap-2 shadow-lg shadow-emerald-500/20"
                  >
                    <Send className="w-4 h-4" />
                    {isSubmitting ? "Sending Message..." : "Send Message"}
                  </Button>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
